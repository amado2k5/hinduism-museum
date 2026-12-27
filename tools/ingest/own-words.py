#!/usr/bin/env python3
"""Cuts the quotations of the communities out of the books, letter for letter.

  python3 tools/ingest/own-words.py <folder with the text files pg<number>.txt of Project Gutenberg>

`own-words.json` names, for each quotation, the record, the place in its list `said`, the number of the book and the first
and the last words. This program finds the passage in the book and writes it into the record between quotation marks. It
changes no letter: it only joins the lines and leaves out the marks of the plain text file, which are the underscores for
italics and the numbers of footnotes in brackets. It stops when a passage is not found, or is found twice.
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
LIST = ROOT / 'ingest/selected/communities.json'


def passage(text, first, last):
    words = lambda s: r'\s+'.join(re.escape(w) for w in s.split())
    found = list(re.finditer(words(first) + r'(?:.{0,900}?' + words(last) + ')' if last not in first else words(first), text, re.S))
    if len(found) != 1:
        sys.exit(f'{len(found)} passages begin with "{first}" and end with "{last}"')
    return re.sub(r'\s+', ' ', re.sub(r'\[\d+\]', '', found[0].group(0)).replace('_', '')).strip()


def main(books):
    todo = json.loads((Path(__file__).with_suffix('.json')).read_text())
    data = json.loads(LIST.read_text())
    records = {r['id']: r for r in data['records']}
    for w in todo:
        text = (Path(books) / f"pg{w['gutenberg']}.txt").read_text(errors='replace')
        records[w['record']]['said'][w['said']]['t'] = f"{w['before']}“{passage(text, w['first'], w['last'])}”{w['after']}"
    if any(s['t'] == 'CUT' for r in data['records'] for s in r.get('said', [])):
        sys.exit('a quotation is still missing')
    LIST.write_text(json.dumps(data, ensure_ascii=False, indent=1) + '\n')
    print(f'{len(todo)} quotations cut')


if __name__ == '__main__':
    main(sys.argv[1])
