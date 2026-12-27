// Shared with other museums: who tells what, copied from the table of shared subjects, and one frame (Angkor).
import { html, page, place, ph, told, src } from '../chrome.mjs';
import { arrive, part, HOME } from '../words.mjs';
import { idOf, titleOf } from './50-things.mjs';

const ISLAM = html`<a href="https://islam.museum/">islam.museum</a>`;
export default function (ctx) {
  const rows = ctx.content('shared-subjects').rows, get = (s) => { const r = rows.find((x) => x.subject === s); if (!r) throw new Error('no shared subject ' + s); return r; };
  const objs = ctx.content('objects').objects.filter((o) => /Angkor/.test(JSON.stringify([o.date_text, o.culture_place])));
  // [subject in the table, where it is told in full, who also tells it, a note]. The first part is checked against the table.
  const table = () => [
    ['Angkor', 'This museum tells the founding. The museum of Buddhism tells the later life.', 'Both', html`<a href="/shared/angkor/">A frame for the page</a>`],
    ['Ashoka', 'The museum of Buddhism', 'This museum', ''],
    ['Ayodhya', 'This museum', '–', html`Labelled perspectives, with a link to ${ISLAM}. ${ph('the page', 'not built yet')}`],
    ['Bodh Gaya', 'The museum of Buddhism', 'This museum', html`<p>The Mahabodhi temple is run under an Act of 1949, by a committee of four Buddhists and four Hindus, led by the magistrate of the district.</p><p>Since February 2025 Buddhist groups have protested. They ask that Buddhists alone run it. ${ph('the answer of the Hindu members of the committee', 'we have no source from them yet')}</p>${src({ title: 'Why Buddhists protest about Bodh Gaya', by: 'Scroll.in, 2025', where: 'https://scroll.in/article/1080380/scroll_in', licence: 'told in our own words', checked: false })}${src({ title: 'Bodhgaya Temple', by: 'Drishti IAS, 5 April 2025', where: 'https://www.drishtiias.com/state-pcs-current-affairs/bodhgaya-temple', licence: 'told in our own words', checked: false })}`],
    ['Borobudur, Prambanan', 'Borobudur: the museum of Buddhism. Prambanan: this museum', 'Each other', 'The land is told by a museum of Indonesia.'],
    ['Buddha as an avatar of Vishnu', 'This museum', 'The museum of Buddhism', html`<p>Each faith speaks in its own words. The Buddhist teacher Narada Thera writes that the Buddha is not an incarnation of Vishnu.</p>${src({ title: 'Buddhism in a Nutshell', by: 'Narada Thera', where: 'https://accesstoinsight.org/lib/authors/narada/nutshell.html', licence: 'told in our own words', checked: false })}<p>${ph('the teaching in the words of those who hold it', 'we have no source from inside yet')}</p>`],
    ['Gandhara', 'The museum of Buddhism', 'This museum', 'The land is told by a museum of Pakistan.'],
    ['The Jews and the Christians of Kerala', 'Each in its own museum', 'This museum, for the land around them', ''],
    ['Nalanda, Ellora, Kathmandu valley', 'Nalanda: the museum of Buddhism. Ellora and the Kathmandu valley: no single home', 'Both', ''],
  ].map((r) => (get(r[0]), r));
  get('Jainism, Sikhism, Zoroastrianism');
  return { pages: {
    '/shared/': () => page({ path: '/shared/', title: 'Shared with other museums', desc: 'Places, people and ideas that Hindu traditions share with others, and which museum tells what.', crumb: [HOME],
      body: place(html`${arrive({ sort: 'One subject, several tellings', name: 'Shared with other museums', lede: 'A subject that two faiths hold sacred is never told by one for the other.' })}
<div class="scroll" role="region" aria-label="Shared subjects" tabindex="0"><table class="wide"><caption>Who tells what, in alphabetical order. This is a first version, of 26 December 2026.</caption><thead><tr><th scope="col">Subject</th><th scope="col">Told in full by</th><th scope="col">Also told by</th><th scope="col">Note</th></tr></thead>
<tbody>${table().map(([s, h, a, n]) => html`<tr><th scope="row">${s}</th><td>${h}</td><td>${a}</td><td>${n || '–'}</td></tr>`)}</tbody></table></div>
${part('Neighbours', html`<p>Jainism, Sikhism and Zoroastrianism are religions of their own. They are named here as neighbours and never filed under another.</p><p>Islam tells its own side at ${ISLAM}. This museum links to it and does not retell it.</p><p>The sister museums of Buddhism, Christianity and Judaism are in the making. ${ph('links to their pages', 'the addresses do not open yet')}</p>`)}`,
        [['By place', '/shared/angkor/', 'Angkor'], ['By tradition', '/traditions/', 'Traditions'], ['Another telling', '/crossing/', 'Painful histories'], ['By telling', '/tellings/', 'Tellings']]) }),

    '/shared/angkor/': () => page({ path: '/shared/angkor/', title: 'Angkor', desc: 'A frame for a page that two museums share. The founding is told here, the later life in the museum of Buddhism.', crumb: [HOME, ['/shared/', 'Shared with other museums']],
      body: place(html`${arrive({ sort: 'A place told by two museums', name: 'Angkor', lede: 'This page is a frame. We have no account of Angkor yet.' })}
<p>${ph('its name in Khmer script', 'we have no source for it yet')}</p>
${part('Who tells what', html`<p>This museum tells the Hindu founding. The sister museum of Buddhism tells the later life. Each page will link to the other.</p>
${told('finding', 'Historians, on the founding', html`<p>${ph('who built the first temples, when, and for which worship', 'we have no source yet')}</p>`)}
${told('record', 'The builders’ inscriptions', html`<p>${ph('an inscription in its own language, with its edition and translator', 'we have no source yet')}</p>`)}
${told('held', 'The sister museum of Buddhism, on the later life', html`<p>${ph('a link to the page there', 'it does not exist yet')}</p>`)}`)}
${part('Two things whose records name Angkor', html`<ul class="list">${objs.map((o) => html`<li><h3><a href="/things/#${idOf(o)}">${titleOf(o)}</a></h3><p>${[typeof o.culture_place === 'string' ? o.culture_place : o.culture_place.join('; '), o.date_text].join(' · ')} · Present location: ${o.museum}, accession ${o.accession}.</p></li>`)}</ul><p class="note">Place and date in the museums’ words. Both are sacred to Hindus and are shown in words only.</p>`)}
${part('The people who live there', html`<p>${ph('what the temples are to the people who live and pray there', 'we have no source from inside yet')}</p>`)}`,
        [['By place', '/web/', 'The web of places, where Angkor has no point yet'], ['By tradition', '/traditions/bali/', 'Bali, a living Hindu tradition in Indonesia'], ['By telling', '/things/#cleveland-114251', 'Pages from a Ramayana, Java'], ['Another telling', '', ph('the later life of Angkor, in the museum of Buddhism', 'the page does not exist yet')]]) }),
  }, records: [
    { url: '/shared/', title: 'Shared with other museums', kind: 'List', desc: 'Which museum tells what', names: rows.flatMap((r) => (/Kerala|Jainism/.test(r.subject) ? [] : r.subject.split(', '))) },
    { url: '/shared/angkor/', title: 'Angkor', kind: 'Place', desc: 'A frame, shared with the museum of Buddhism', names: [] },
  ] };
}
