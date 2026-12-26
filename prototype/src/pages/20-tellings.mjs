// Tellings: hymns, songs and stories. Sound first.
import { html, page, ph, told, t, arrive, place } from '../chrome.mjs';
import { verses, editions } from '../reader.mjs';

export default function (ctx) {
  const rv = ctx.content('rigveda-10-129'), tv = ctx.content('tevaram-1-1');
  const R = [{ id: 'deva', label: 'Devanagari', lang: 'sa', v: rv.versions[0] }, { id: 'accents', label: 'Devanagari with accent marks', lang: 'sa', v: rv.versions[1] }, { id: 'latin', label: 'Latin letters', lang: 'sa-Latn', v: rv.versions[2] }];
  const T = [{ id: 'words', label: 'Tamil, words separated', lang: 'ta', v: tv.versions[1] }, { id: 'metre', label: 'Tamil, as the metre joins it', lang: 'ta', v: tv.versions[0] }];
  const sounding = (what, why) => html`<div class="sounding"><h2>Hear it first</h2><p>${ph(what, why)}</p></div>`;
  return { pages: {
    '/tellings/': () => page({ path: '/tellings/', title: 'Tellings', desc: 'Hymns, songs and stories, each with its other tellings.', crumb: [['/', 'Where do you begin?']],
      body: place(html`${arrive({ sort: 'Words that were heard before they were read', name: 'Tellings', lede: 'One story often has many tellings, and no telling is the only one.' })}
<ul class="list">
<li><span class="own">${t(rv.versions[0].lines[0][1].split(/\s+/)[0], 'sa')}</span><h2><a href="/tellings/rigveda-10-129/">Rigveda 10.129, the hymn on creation</a></h2><p>${rv.versions[0].lines.length} verses in Sanskrit, in three written forms, with one English translation.</p></li>
<li><span class="own">${t(tv.versions[1].lines[0][1].split(/\s+/).slice(0, 2).join(' '), 'ta')}</span><h2><a href="/tellings/tevaram-1-1/">Tevaram 1.1, a hymn at Sirkazhi</a></h2><p>In Tamil, by Sambandar.</p></li>
<li><h2>Several tellings of one story</h2><p>${ph('the Ramayana as it is told in different languages, regions and communities, by women and men', 'not harvested yet')}</p></li></ul>`,
        [['By tradition', '/traditions/shaiva-siddhanta/', 'Shaiva Siddhanta, which draws on the Tamil hymns'], ['By place', '/web/', 'The web of places'], ['By season', '/round/', 'The round of the year']]) }),
    '/tellings/rigveda-10-129/': () => page({ path: '/tellings/rigveda-10-129/', title: 'Rigveda 10.129, the hymn on creation', desc: 'Seven Sanskrit verses in three written forms, with a named English translation.', crumb: [['/', 'Where do you begin?'], ['/tellings/', 'Tellings']],
      body: place(html`${arrive({ sort: 'A hymn', own: [['sa', rv.versions[0].lines[0][1].split(/\s+/)[0]]], name: 'Rigveda 10.129', lede: 'The hymn on creation. Its first word stands above.' })}
${sounding('the hymn recited, with the reciter’s name, school and place', 'no open recording of a Vedic recitation is found yet')}
${verses({ title: 'Rigveda', forms: R, tr: [rv.versions[3]] })}
<section class="part"><h2>How to read this page</h2>
${told('record', 'The file of the harvest', html`<p>${rv.warnings[1]}</p><p>${rv.warnings[0]}</p>`)}
<p>Sanskrit has no single script. ${ph('the same verses in Grantha, Bengali, Telugu, Malayalam and other scripts in which Sanskrit is written', 'no edition in these scripts is harvested yet, and the museum does not convert a sacred text by itself')}</p>
${told('held', ph('what a teacher of a Vedic school says about this hymn', 'no source from inside is harvested yet'), html`<p>${ph('the words of the teacher', 'no source from inside is harvested yet')}</p>`)}
${editions(rv, [...R, { label: 'English', v: rv.versions[3] }])}</section>`,
        [['Another telling', '', ph('a second translation, by an Indian scholar', 'not harvested yet')], ['By tradition', '/traditions/', 'Traditions'], ['By telling', '/tellings/tevaram-1-1/', 'A Tamil hymn: Tevaram 1.1'], ['By person', '/lives/', 'Lives']]) }),
    '/tellings/tevaram-1-1/': () => page({ path: '/tellings/tevaram-1-1/', title: 'Tevaram 1.1, a hymn at Sirkazhi', desc: 'The first three verses of a Tamil hymn by Sambandar, in two spellings.', crumb: [['/', 'Where do you begin?'], ['/tellings/', 'Tellings']],
      body: place(html`${arrive({ sort: 'A hymn', own: [['ta', tv.versions[1].lines[0][1].split(/\s+/).slice(0, 2).join(' ')]], name: 'Tevaram 1.1', lede: 'Sambandar’s first hymn, at Sirkazhi. Its first words stand above.' })}
${sounding('the hymn sung in its mode, Nattapadai, with the singer’s name and temple', 'no open recording is found yet')}
${verses({ title: 'Tevaram', forms: T, only: 3, trMissing: ph('an English translation with its translator', tv.warnings[0].split(':')[0].toLowerCase()) })}
<section class="part"><h2>What is left out here</h2><p>The hymn has ${tv.versions[0].lines.length} verses. This prototype shows the first three. A later verse speaks against Buddhists and Jains; it will be shown with its context, not hidden.</p>${editions(tv, T)}</section>`,
        [['By tradition', '/traditions/shaiva-siddhanta/', 'Shaiva Siddhanta'], ['By season', '/round/pongal/', 'Pongal, also of the Tamil year'], ['By telling', '/tellings/rigveda-10-129/', 'A Sanskrit hymn: Rigveda 10.129'], ['By place', '', ph('Sirkazhi on the web of places', 'its coordinates are not harvested yet')]]) }),
  }, records: [
    { url: '/tellings/rigveda-10-129/', title: 'Rigveda 10.129, the hymn on creation', kind: 'Telling', desc: 'Sanskrit in three written forms, English by Griffith', names: ['Rigveda', 'Rig Veda', rv.versions[0].lines[0][1].split(/\s+/)[0]] },
    { url: '/tellings/tevaram-1-1/', title: 'Tevaram 1.1, a hymn at Sirkazhi', kind: 'Telling', desc: 'Tamil, by Sambandar', names: ['Tevaram', 'Sambandar', 'Sirkazhi', tv.versions[1].lines[0][1].split(/\s+/).slice(0, 2).join(' ')] },
  ] };
}
