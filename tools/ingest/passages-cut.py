#!/usr/bin/env python3
"""Cuts the passages of the museum out of the harvested editions, letter for letter.

usage: python3 tools/ingest/passages-cut.py <root of the harvest> <root of the shared harvest> <folder for the files>

It writes one file for a passage, texts/passages/<slug>.json, in the form of texts/samples/*.json of
the harvest, and prints the lines for ingest/own-manifest.jsonl. No letter is typed here: a
passage is named by its file and its number, or by the words that stand at its edge.

What the script leaves out, and nothing else: white space at the end of a line and line breaks
inside a paragraph of prose; the marks of a wiki (<br>, :, {{…}}); the number of a verse where it
stands at the end of the verse, because the page prints it beside the verse; the notes on words that
the page of the Tiruppavai has in square brackets; the commentary that an English edition prints
between the verses; the numbers of the notes of an editor, such as [9].
"""
import bz2, hashlib, html, json, os, re, subprocess, sys, zipfile

RAW, SHARED, OUT = sys.argv[1:4]
BOOKS = zipfile.ZipFile(os.path.join(RAW, 'texts/gutenberg/gutenberg-books.zip'))
PG = 'Public domain in the USA (statement of Project Gutenberg)'
WS = 'CC BY-SA 4.0 (Wikisource); the work itself is in the public domain'
WANT = {
    'sa': ['भगवद्गीता/भक्तियोगः', 'ईशोपनिषत्', 'योगसूत्रम्/पादः १'],
    'ta': ['திருப்பாவை'],
    'kn': ['ದಯವಿಲ್ಲದ ಧರ್ಮವಾವುದಯ್ಯಾ', 'ಉಳ್ಳವರು ಶಿವಾಲಯ ಮಾಡಿಹರು', 'ಕಳಬೇಡ, ಕೊಲಬೇಡ, ಹುಸಿಯ'],
    'mr': ['तुकाराम गाथा/गाथा १ ते ३००'],
    'ml': ['ദൈവദശകം'],
    'hi': ['पृष्ठ:कविता-कौमुदी 1.pdf/१०८', 'पृष्ठ:कविता-कौमुदी 1.pdf/१८०'],
}

def stop(why): raise SystemExit(why)

def pages():
    out = {}
    for lang, titles in WANT.items():
        left, buf = set(titles), None
        with bz2.open(os.path.join(SHARED, f'datasets/wikisource-dumps/{lang}wikisource-20261201-pages-articles.xml.bz2'), 'rt', encoding='utf-8') as f:
            for line in f:
                if '<page>' in line: buf = []
                if buf is not None: buf.append(line)
                if '</page>' in line and buf:
                    p, buf = ''.join(buf), None
                    t = html.unescape(re.search('<title>(.*?)</title>', p).group(1))
                    if t not in left: continue
                    left.discard(t)
                    out[t] = (lang, re.search(r'<revision>\s*<id>(\d+)', p).group(1), html.unescape(re.search('<text[^>]*>(.*?)</text>', p, re.S).group(1)))
                    if not left: break
        if left: stop(f'{lang}: not in the dump: {left}')
    return out

PAGES = pages()

def ws(title, edition, lines, lang=None):
    code, rev, _ = PAGES[title]
    if not lines or not all(w for _, w in lines): stop(f'{title}: an empty line')
    if any(re.search(r'[\[\]{}<>|]|http', w) for _, w in lines): stop(f'{title}: a mark of the wiki stayed in {lines}')
    names = {'sa': 'Sanskrit', 'ta': 'Tamil', 'kn': 'Kannada', 'mr': 'Marathi', 'ml': 'Malayalam', 'hi': 'Hindi'}
    return {'lang': lang or code, 'dir': 'ltr', 'edition': f'{edition}, {names[code]} Wikisource, revision {rev}', 'translator': None, 'licence': WS,
            'source_url': f'https://{code}.wikisource.org/w/index.php?oldid={rev}', 'lines': lines}

def rows(t): return '\n'.join(x.strip() for x in t.split('\n') if x.strip())
def join(t): return ' '.join(x.strip() for x in t.split('\n') if x.strip())

def book(n):
    t = BOOKS.read(f'pg{n}.txt').decode('utf-8').replace('\r\n', '\n')
    return t[t.index('*** START OF'):t.index('*** END OF')]

def pg(n, edition, translator, lines):
    if not lines or not all(w for _, w in lines): stop(f'pg{n}: an empty line')
    return {'lang': 'en', 'dir': 'ltr', 'edition': edition + f'; Project Gutenberg {n}', 'translator': translator, 'licence': PG,
            'source_url': f'https://www.gutenberg.org/ebooks/{n}', 'lines': lines}

def between(t, a, b, last=False):
    """from the words a to the words b; with last, b belongs to it"""
    if t.count(a) != 1: stop(f'"{a}" stands {t.count(a)} times')
    i = t.index(a); j = t.index(b, i + len(a))
    return t[i:j + (len(b) if last else 0)]

DEVA = str.maketrans('०१२३४५६७८९', '0123456789')
ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII', 'XIII', 'XIV', 'XV', 'XVI', 'XVII', 'XVIII']

def tevaram():
    d = json.load(open(os.path.join(RAW, 'texts/samples/tevaram-1-1.json'), encoding='utf-8'))
    return [{k: v[k] for k in ('lang', 'dir', 'edition', 'translator', 'licence', 'source_url')} | {'lines': [x for x in v['lines'] if x[0] in ('1.1.1', '1.1.2', '1.1.3')]} for v in d['versions']]

def tiruppavai(first, last):
    t = PAGES['திருப்பாவை'][2]; out = []
    for k in range(first, last + 1):
        m = re.search(rf'\n{k}\. (.*?)(?=\n\s*{k + 1}\. )', t, re.S)
        out.append([str(k), rows(re.sub(r'\[[^\]]*\]', '', m.group(1)))])
    if any(len(w.split('\n')) != 8 for _, w in out): stop('tiruppavai: a verse has not eight lines')
    return [ws('திருப்பாவை', 'Tiruppavai', out)]

def gita():
    t = PAGES['भगवद्गीता/भक्तियोगः'][2]; out = []
    for v in re.findall(r'<poem>\n(.*?)</poem>', t, re.S):
        m = re.search(r'\s*॥१२- ?([०-९]+)॥\s*$', v)
        if m and 13 <= int(m.group(1).translate(DEVA)) <= 20: out.append([f'12.{m.group(1).translate(DEVA)}', rows(v[:m.start()])])
    if [r for r, _ in out] != [f'12.{k}' for k in range(13, 21)]: stop('gita: the verses are not 13 to 20')
    a = between(book(2388), 'Who hateth nought\n', 'the blessed Amrit of my Being!', True)
    g = between(book(15475), 'He who hath no hatred for any creature', '(of their acquisition) are the dearest to me.', True)
    return [ws('भगवद्गीता/भक्तियोगः', 'Bhagavad Gita, chapter 12', out),
            pg(15475, 'The Mahabharata, Bhishma Parva, section XXXVI', 'Kisari Mohan Ganguli', [['12.13 to 12.20', re.sub(r'\[\d+\]', '', join(g))]]),
            pg(2388, 'The Song Celestial, chapter XII', 'Edwin Arnold', [['12.13 to 12.20', re.sub(r'\[FN#\d+\]', '', rows(a))]])]

def isha():
    t = PAGES['ईशोपनिषत्'][2]; t = t[t.index('॥ अथ ईशोपनिषत् ॥') + len('॥ अथ ईशोपनिषत् ॥'):t.index('॥ इति ईशोपनिषत् ॥')]
    sa = [[m.group(2).translate(DEVA), rows(m.group(1))] for m in re.finditer(r'\s*(.*?)\s*॥ ([०-९]+) ॥', t, re.S)]
    e = book(3283); i = [m.start() for m in re.finditer('Isa-Upanishad\n\n\n\nPeace Chant', e)]
    if len(i) != 1: stop('isha: the beginning is not clear')
    e = e[i[0]:e.index('Katha-Upanishad\n', i[0])]; en = []
    for k in range(18):
        m = re.search(rf'\n{ROMAN[k]}\n+(.*?)\n\n', e, re.S); en.append([str(k + 1), join(m.group(1))]); e = e[m.end():]
    if [r for r, _ in sa] != [r for r, _ in en]: stop('isha: the two do not count alike')
    return [ws('ईशोपनिषत्', 'Isha Upanishad', sa), pg(3283, 'The Upanishads', 'Swami Paramananda', en)]

def yoga(last):
    t = PAGES['योगसूत्रम्/पादः १'][2]
    # the page numbers sutra 15 without the number of the book
    sa = [['1.' + m.group(2).translate(DEVA), m.group(1).strip()] for m in re.finditer(r"([^\n]*?)\s*॥ (?:१\.)?([०-९]+) ॥", t)]
    e = book(2526); e = e[e.index('\nBOOK I\n', e.index('1. OM: Here follows') - 200):]; e = e[:e.index('BOOK II', 400)]
    en = [[f'1.{m.group(1)}', join(m.group(2))] for m in re.finditer(r'\n(\d+)\. (.*?)(?=\n\s*\n)', e, re.S)]
    if [r for r, _ in sa] != [r for r, _ in en]: stop(f'yoga: the two do not count alike: {len(sa)} and {len(en)}')
    return [ws('योगसूत्रम्/पादः १', 'Yoga Sutra, book 1', sa[:last]), pg(2526, 'The Yoga Sutras of Patanjali: The Book of the Spiritual Man', 'Charles Johnston', en[:last])]

def durga():
    t = between(book(15475), "'Salutations to thee, O\ngiver of boons.", 'grant me protection!', True)[1:]
    a = t.index('It is for this, O thou that hast slain'); b = t.index('Thou art Fame, thou art Prosperity')
    return [pg(15475, 'The Mahabharata, Virata Parva, section VI', 'Kisari Mohan Ganguli', [[f'part {i + 1}', re.sub(r'\s?\[\d+\]', '', join(x))] for i, x in enumerate([t[:a], t[a:b], t[b:]])])]

def vachana(title):
    t = PAGES[title][2]; t = between(t, '|Pages=', '}}')[len('|Pages='):]
    return rows(re.sub(r'\s*\d+\s*$', '', re.sub(r'<br>\s*', '\n', t).strip()))

def basava():
    # each vachana has a page of its own; the three stand in one version, and the edition names the three pages
    v = ws(WANT['kn'][0], 'Three vachanas of Basava', [[str(i + 1), vachana(k)] for i, k in enumerate(WANT['kn'])])
    v['edition'] = 'Three vachanas of Basava, Kannada Wikisource, revisions ' + ', '.join(PAGES[k][1] for k in WANT['kn'])
    return [v]

def mahadevi():
    p = os.path.join(RAW, 'docs/leads-2026-12-27/ben-herut-early-traces-2024.pdf')
    t = subprocess.run(['pdftotext', '-layout', p, '-'], capture_output=True, text=True, check=True).stdout
    kn = between(t, 'aśanad’ āseyaṁ', 'añjen añjen', True); en = between(t, 'I have overcome hunger and thirst,', 'no fear at all.', True)
    base = {'dir': 'ltr', 'licence': 'CC BY 4.0', 'source_url': S_BH}
    ed = 'Mahadeviyakkana Ragale 6, as printed by Gil Ben-Herut, Early Traces of Vacanas in Kannada Literature, New Explorations in South Asia Research 1, 2024, pages 99 and 100'
    return [{'lang': 'kn-Latn', 'edition': ed, 'translator': None, **base, 'lines': [['saying', rows(kn)]]},
            {'lang': 'en', 'edition': ed, 'translator': 'Gil Ben-Herut', **base, 'lines': [['saying', rows(en)]]}]

def tukaram():
    t = PAGES['तुकाराम गाथा/गाथा १ ते ३००'][2]; t = between(t, '\n२\n', '\n३\n')[3:]
    out = []
    for m in re.finditer(r'\s*(.*?)\s*॥([०-९]+|ध्रु\.)॥', t, re.S):
        out.append(['2, refrain' if m.group(2) == 'ध्रु.' else '2.' + m.group(2).translate(DEVA), rows(m.group(1))])
    if len(out) != 4: stop('tukaram: not four lines')
    return [ws('तुकाराम गाथा/गाथा १ ते ३००', 'Gatha of Tukaram, abhanga 2', out)]

def dasakam():
    t = between(PAGES['ദൈവദശകം'][2], '<poem>', '</poem>')[len('<poem>'):]
    v = [rows(re.sub(r'\{\{[^}]*\}\}', '', re.sub(r'(?m)^:+', '', x))) for x in re.split(r'\n\s*\n', t) if x.strip()]
    if len(v) != 10: stop('dasakam: not ten verses')
    return [ws('ദൈവദശകം', 'Daiva Dasakam, 1914', [[str(i + 1), x] for i, x in enumerate(v)])]

def kabir():
    t = book(6519); out = []
    for k, nxt in (('I', 'II'), ('II', 'III')):
        m = re.search(rf'\n  {k}\n\n\n  [^\n]*_\n\n(.*?)\n\n\n\n  {nxt}\n', t, re.S); body = []
        for x in m.group(1).split('\n'):
            if x.startswith('    '): body[-1] += ' ' + x.strip()
            elif x.strip(): body.append(x.strip())
        out.append([k, '\n'.join(body)])
    return [pg(6519, 'Songs of Kabir', 'Rabindranath Tagore', out)]

def kaumudi(page, a, b, ref):
    t = PAGES[page][2]
    if not re.search(r'pagequality level="[34]"', t): stop(f'{page}: nobody has read this page against the print')
    t = between(t, a, b)
    t = re.sub(r'\{\{block center\|<poem>|</poem>\}\}|\{\{c\||\}\}', '', t)
    t = re.sub(r'॥[०-९]+॥', '॥', re.sub(r'(?m)^:+', '', t))
    return [ws(page, 'Kavita Kaumudi, part 1, page read against the print', [[ref, rows(t)]])]

S_BH = 'https://nesarjournal.org/articles/ben-herut-early-traces/ben-herut-early-traces.pdf'
P = [
    ('tevaram-1-1', 'Tevaram 1.1, verses 1 to 3', 'book.hymn.verse', tevaram),
    ('tiruppavai-1-3', 'Tiruppavai, verses 1 to 3', 'The verses, counted as on the page of the edition', lambda: tiruppavai(1, 3)),
    ('bhagavad-gita-12-13', 'Bhagavad Gita 12.13 to 12.20', 'chapter.verse', gita),
    ('isha-upanishad', 'Isha Upanishad', 'The eighteen verses', isha),
    ('yoga-sutra-1-1', 'Yoga Sutra 1.1 to 1.7', 'book.sutra', lambda: yoga(7)),
    ('hymn-to-durga', 'Hymn to Durga in the Mahabharata', 'Three parts, made by the museum for reading', durga),
    ('three-vachanas-of-basava', 'Three vachanas of Basava', 'The three vachanas, in the order of the museum', basava),
    ('mahadevi-without-fear', 'A saying of Akka Mahadevi', 'One saying', mahadevi),
    ('tukaram-2', 'Tukaram, abhanga 2', 'abhanga.verse; the refrain has no number', tukaram),
    ('daiva-dasakam', 'Daiva Dasakam', 'The ten verses', dasakam),
    ('kabir-songs-1-2', 'Kabir, songs I and II', 'The numbers of the English edition', kabir),
    ('ravidas-what-shall-i-offer', 'Ravidas, a song on worship', 'The number of the song in the edition', lambda: kaumudi('पृष्ठ:कविता-कौमुदी 1.pdf/१०८', 'राम मैं पूजा कहा चढ़ाऊँ', '{{c|६}}', '5')),
    ('mirabai-dwell-in-my-eyes', 'Mirabai, a song to Krishna', 'The number of the song in the edition', lambda: kaumudi('पृष्ठ:कविता-कौमुदी 1.pdf/१८०', 'बसो मेरे नैनन में', '{{c|करम गत', '6')),
]

def main():
    os.makedirs(os.path.join(OUT, 'texts/passages'), exist_ok=True)
    for slug, title, system, make in P:
        versions = make()
        body = (json.dumps({'title': title, 'reference_system': system, 'versions': versions}, ensure_ascii=False, indent=1) + '\n').encode()
        path = f'texts/passages/{slug}.json'
        with open(os.path.join(OUT, path), 'wb') as f: f.write(body)
        note = '; '.join(f"{i} {v['lang']}: {v['licence']}" for i, v in enumerate(versions))
        print(json.dumps({'source': 'museum-passage', 'source_id': slug, 'local_path': path, 'source_url': versions[0]['source_url'],
                          'license': 'Each version has its own licence: see the note', 'license_class': 'mixed',
                          'license_note': f'{note}. Cut by tools/ingest/passages-cut.py.', 'sha256': hashlib.sha256(body).hexdigest(),
                          'file_size_bytes': len(body), 'timestamp_utc': '2026-12-27T18:00:00Z', 'kind': 'scripture-sample', 'title': title}, ensure_ascii=False))

if __name__ == '__main__':
    main()
