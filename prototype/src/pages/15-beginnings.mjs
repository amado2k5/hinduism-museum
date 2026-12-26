// Beginnings: every place of this prototype where a visitor can begin, by kind, and the ones to come.
import { html, page, place, ph, t } from '../chrome.mjs';
import { arrive, finder, tt, part, HOME, LEADS } from '../words.mjs';

export default function (ctx) {
  const by = finder(ctx), rv = ctx.content('rigveda-10-129'), tv = ctx.content('tevaram-1-1');
  const own = (l, x) => html`<span class="own">${tt(x, l)}</span>`;
  const item = (o, href, name, words = '') => html`<li>${o}<h3><a href="${href}">${name}</a></h3>${words ? html`<p>${words}</p>` : ''}</li>`;
  const list = (...li) => html`<ul class="list">${li}</ul>`;
  const people = [['Meera', '/lives/meera/', 'Meera, or Mirabai', 'hi'], ['Rassundari Dasi', '/lives/rassundari-devi/', 'Rassundari Devi', 'bn'], ['Chokhamela', '/lives/chokhamela/', 'Chokhamela', 'mr'], ['Ahilyabai Holkar', '/lives/#ahilyabai-holkar', 'Ahilyabai Holkar', 'mr']];
  return { pages: { '/beginnings/': () => page({ path: '/beginnings/', title: 'Beginnings', desc: 'Every place of this prototype where you can begin, by kind: a festival, a hymn, a tradition, a person, a place, a thing.', crumb: [HOME],
    body: place(html`${arrive({ sort: 'Many places to begin, and no single one', name: 'Beginnings', lede: 'A festival, a hymn, a tradition, a person, a place or a thing. The order says nothing about weight.' })}
${part('With a festival', list(item(own('ta', by('Pongal').names_own.ta), '/round/pongal/', 'Pongal', 'A harvest festival of Tamils.'), item('', '/round/', 'The round of the year', 'The months and the calendars.')))}
${part('With a hymn', list(
    item(own('sa', rv.versions[0].lines[0][1].split(/\s+/)[0]), '/tellings/rigveda-10-129/', 'Rigveda 10.129', 'In Sanskrit. Its first word stands above.'),
    item(own('ta', tv.versions[1].lines[0][1].split(/\s+/).slice(0, 2).join(' ')), '/tellings/tevaram-1-1/', 'Tevaram 1.1', 'In Tamil. Its first words stand above.')))}
${part('With a tradition', list(
    item(own('ban-Latn', by('Balinese Hinduism').names_own.ban), '/traditions/bali/', 'Bali'),
    item(own('bn', by('Gaudiya Vaishnavism').names_own.bn), '/traditions/gaudiya-vaishnavism/', 'Gaudiya Vaishnavism'),
    item(own('kn', by('Lingayatism').names_own.kn), '/traditions/lingayats/', 'Lingayats', 'Is this tradition a part of Hinduism? Lingayats and others answer differently.'),
    item(own('ta', by('Shaiva Siddhanta').names_own.ta), '/traditions/shaiva-siddhanta/', 'Shaiva Siddhanta'),
    item('', '/traditions/trinidad-and-tobago/', 'Trinidad and Tobago', ph('its name in Bhojpuri', 'not found in a source')),
    item(own('mr', 'वारकरी'), '/traditions/warkari/', 'Warkari')))}
${part('With a person', list(...people.map(([n, href, name, l]) => item(own(l, l === 'bn' ? 'রাসসুন্দরী দেবী' : by(n).names_own[l]), href, name))))}
${part('With a place', list(
    item(html`<span class="own">${tt(by('Varanasi').names_own.hi, 'hi')} · ${tt(by('Varanasi').names_own.ur, 'ur')}</span>`, '/web/varanasi/', 'Varanasi'),
    item(own('ta', 'காஞ்சிபுரம்'), '/web/#kanchipuram', 'Kanchipuram'),
    item('', '/web/', 'The web of places', 'Six places on the map, and more in the list.')))}
${part('With a thing', list(
    item('', '/things/nataraja-1930-331/', 'A bronze from Tamil Nadu', 'In words only. It is an image of a deity.'),
    item('', '/things/#cleveland-114251', 'Pages from a Ramayana, Java'),
    item('', '/things/', 'All the things in this prototype')))}
${part('With a hard question, or a neighbour', list(
    item('', '/crossing/caste-and-untouchability/', 'Caste and untouchability', 'A page that opens with a note.'),
    item('', '/crossing/', 'Hard crossings'),
    item('', '/shared/', 'Shared with other museums')))}
${part('To come', list(
    html`<li><h3>With a river</h3><p>${ph('a river, told by people who live, work and pray on its banks', 'no record of a river is harvested yet')}</p></li>`,
    html`<li><h3>With a village goddess</h3><p>${ph('a village goddess, in the words of the people who keep her shrine', 'no such record is harvested yet')}</p></li>`,
    html`<li><h3>With a word</h3><p>${ph('one word, with the languages it is used in and what it means to those who use it', 'no dictionary or source for a word is harvested yet')}</p></li>`))}
${LEADS}`,
      [['By place', '/web/', 'The web of places'], ['By telling', '/tellings/', 'Tellings'], ['By tradition', '/traditions/', 'Six traditions, by name'], ['By season', '/round/', 'The round of the year'], ['By person', '/lives/', 'Lives'], ['Walk the circuit', '/traditions/warkari/#circuit', 'The walk to Pandharpur']]),
  }) }, records: [{ url: '/beginnings/', title: 'Beginnings', kind: 'List', desc: 'Every place to begin, by kind', names: [] }] };
}
