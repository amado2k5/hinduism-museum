// Things in museums, in words: a table, and one object in full. Most are images of deities, so no picture stands here.
import { html, page, place, ph, told, src } from '../chrome.mjs';
import { arrive, mark, part, HOME } from '../words.mjs';

const SHORT = { 'Cleveland Museum of Art': 'cleveland', 'Art Institute of Chicago': 'artic', 'The Metropolitan Museum of Art': 'met' };
export const idOf = (o) => `${SHORT[o.museum]}-${o.catalogue_id}`;
export const titleOf = (o) => (o.title || o.object_name).replace(/<\/?em>/g, '');
const placeOf = (o) => { const c = o.culture_place; return typeof c === 'string' ? c : Array.isArray(c) ? c.join('; ') : Object.values(c).join('; '); };
const licenceOf = (o) => (o.public_domain === 'CC0' ? 'record marked CC0' : 'record marked public domain');
const sourceOf = (o) => src({ title: `${o.museum}, record ${o.catalogue_id}`, where: o.object_url, licence: licenceOf(o), checked: false });
const steps = (o) => (typeof o.provenance === 'string' ? html`<p>${o.provenance}</p>` : html`<ol>${o.provenance.map((s) => html`<li>${mark(s.description)}${s.date ? html`, ${s.date}` : ''}</li>`)}</ol>`);
const CARE = html`<div class="warn" role="note"><b>Images of deities</b>Most of these things are images of deities, or sacred emblems. Hindus honour such images. In this museum a picture of one stands only on an inside page, with a note like this. It is never cropped, and never used as a preview or an ornament. This page needs no picture, so it has none.</div>`;

export default function (ctx) {
  const all = ctx.content('objects').objects;
  const shown = all.filter((o) => o.catalogue_id !== '810836').sort((a, b) => titleOf(a).localeCompare(titleOf(b), 'en') || placeOf(a).localeCompare(placeOf(b), 'en'));
  const N = all.find((o) => o.accession === '1930.331'), PATH = '/things/nataraja-1930-331/';
  if (shown.length !== 15) throw new Error('the page says fifteen');
  if (all.some((o) => o.flags.includes('disputed-object'))) throw new Error('an object is marked as disputed: the page must say so');
  const note = (o) => (o.object_name === 'Linga' || /Linga/.test(titleOf(o)) ? 'A linga. It is a sacred emblem of Shiva, and is given the respect given to an image.'
    : o.accession === '1989.1033' ? '“Juggernaut” is a word of the colonial period. It stands here only as the museum’s title.' : '');
  const theirs = (o) => /Jammu and Kashmir/.test(placeOf(o)); // the place is told only as the museum's words
  const row = (o) => html`<tr id="${idOf(o)}"><th scope="row">${o === N ? html`<a href="${PATH}">${titleOf(o)}</a>` : titleOf(o)}${note(o) ? html`<span class="note">${note(o)}</span>` : ''}</th>
<td>${placeOf(o) || ph('its place', 'the museum’s record gives none')}<br>${o.date_text}${theirs(o) ? html`<span class="note">The place is written as this museum writes it.</span>` : ''}</td><td>${o.medium}</td><td>Present location: ${o.museum}<br>Accession ${o.accession}${sourceOf(o)}</td>
<td>${o.provenance ? html`<details><summary>Recorded</summary>${steps(o)}</details>` : ph('its earlier owners', 'the museum’s record gives none')}</td></tr>`;

  return { pages: {
    '/things/': () => page({ path: '/things/', title: 'Things', desc: 'Fifteen things in three museums of the United States, in words, with what is recorded of their earlier owners.', crumb: [HOME],
      body: place(html`${arrive({ sort: 'Thing by thing', name: 'Things', lede: `Fifteen things that stand far from where they were made. The words are those of the museums that hold them.` })}
${CARE}
<div class="scroll" role="region" aria-label="Things in museums" tabindex="0"><table class="wide"><caption>Titles, dates and places as the museums state them, in alphabetical order. […] stands where the name of a private person who may be living is left out. The table can be moved sideways.</caption><thead><tr><th scope="col">Thing</th><th scope="col">Made where and when</th><th scope="col">Of what</th><th scope="col">Where it is now</th><th scope="col">Before that</th></tr></thead><tbody>${shown.map(row)}</tbody></table></div>
${part('What this table does not say', html`<p>None of the museums’ records calls its object disputed. That says nothing about how the things left the places where they were made. ${ph('how each thing left its place, and whether anyone asks for it back', 'each museum must be asked; its records do not say')}</p>
<p>One more thing was found, a temple hanging from Rajasthan. Its record does not say that it is Hindu, so it is left out.</p>
<p>${ph('lamps, bells, vessels, things of village shrines and things from homes outside India', 'the first search looked for names of deities and did not find them')}</p>`)}`,
        [['By place', '/shared/angkor/', 'Angkor, named by two of these records'], ['By tradition', '/traditions/shaiva-siddhanta/', 'Shaiva Siddhanta'], ['By telling', '/tellings/', 'Tellings'], ['By person', '/lives/', 'Lives'], ['By season', '/round/', 'The round of the year']]) }),

    [PATH]: () => page({ path: PATH, title: titleOf(N), desc: 'A bronze from Tamil Nadu, now in Cleveland, in words: what the museum records, and what it does not.', crumb: [HOME, ['/things/', 'Things']],
      body: place(html`${arrive({ sort: 'A bronze image', name: titleOf(N), lede: 'The title is the museum’s.' })}
<p>${ph('its name in Tamil, and the place it was made for', 'the museum’s record gives neither')}</p>
<div class="warn" role="note"><b>This is an image of a deity</b>Images of deities are shown in this museum only on inside pages, with a note like this one, never cropped, and never as a preview. No picture stands here: this page is in words.</div>
${part('What the museum records', html`<dl class="facts"><dt>Present location</dt><dd>${N.museum}</dd><dt>Accession</dt><dd>${N.accession}</dd><dt>Date, as the museum states it</dt><dd>${N.date_text}</dd><dt>Made in</dt><dd>${placeOf(N)}</dd><dt>Material</dt><dd>${N.medium}</dd><dt>Size</dt><dd>${N.dimensions}</dd><dt>Credit line</dt><dd>${N.credit_line}</dd></dl>${sourceOf(N)}`)}
${part('Who held it before', html`${told('record', N.museum, steps(N))}
<p>The first name in this record is that of the seller. The record does not say when or where the seller got it. ${ph('how it left India, from which place, when, and with whose consent', 'the record does not say; the museum must be asked')}</p>`)}
${part('What it is to those who worship', told('held', 'Worshippers and priests', html`<p>${ph('what this form of Shiva is to them, and how such an image is honoured in a temple', 'we have no source from inside yet')}</p>`))}`,
        [['By tradition', '/traditions/shaiva-siddhanta/', 'Shaiva Siddhanta, also of South India'], ['By telling', '/tellings/tevaram-1-1/', 'A Tamil hymn: Tevaram 1.1'], ['By place', '/web/#kanchipuram', 'Kanchipuram on the web of places'], ['By place', '/things/', 'All the things in this prototype']]) }),
  }, records: shown.map((o) => ({ url: o === N ? PATH : `/things/#${idOf(o)}`, title: `${titleOf(o)} (${SHORT[o.museum] === 'met' ? 'New York' : SHORT[o.museum] === 'artic' ? 'Chicago' : 'Cleveland'}, ${o.accession})`, kind: 'Thing', desc: [placeOf(o) + (theirs(o) ? ', as the holding museum writes it' : ''), o.date_text].filter(Boolean).join(', '), names: [titleOf(o), o.accession] })) };
}
