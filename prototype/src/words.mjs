// Small helpers for the pages: names in their scripts, quotations as they stand in the file, dates with who states them.
import { html, raw, esc, str, t, ph, src, told, arrive as arrive0 } from './chrome.mjs';

export const LANG = { ta: 'Tamil', te: 'Telugu', kn: 'Kannada', ml: 'Malayalam', si: 'Sinhala', hi: 'Hindi', ur: 'Urdu', bn: 'Bengali', mr: 'Marathi', id: 'Indonesian', ban: 'Balinese', sa: 'Sanskrit', hif: 'Fiji Hindi', bho: 'Bhojpuri', grc: 'Ancient Greek', la: 'Latin' };

/** t() of the kit does not know Urdu, so its direction is set here. */
export const tt = (x, l) => (l === 'ur' ? raw(`<bdi class="t" lang="ur" dir="rtl">${esc(x)}</bdi>`) : t(x, l));
export const arrive = (o) => raw(str(arrive0(o)).replace(/lang="ur" dir="ltr"/g, 'lang="ur" dir="rtl"'));

/** Marks every run of another script inside an English sentence. The words themselves are not changed.
 *  deva: the language of a Devanagari run in this sentence. latin: { text: lang } for runs in Latin letters. */
const RUNS = [['deva', '\u0900-\u097f'], ['bn', '\u0980-\u09ff'], ['ta', '\u0b80-\u0bff'], ['te', '\u0c00-\u0c7f'], ['kn', '\u0c80-\u0cff'], ['ml', '\u0d00-\u0d7f'], ['si', '\u0d80-\u0dff'], ['ban', '\u1b00-\u1b7f'], ['ur', '\u0600-\u06ff'], ['zh', '\u4e00-\u9fff']];
const RE = new RegExp(RUNS.map(([, r]) => `([${r}](?:[${r}\u200c\u200d ]*[${r}])?)`).join('|'), 'g');
export function mark(text, { deva = 'sa', latin = {} } = {}) {
  let s = '', last = 0; const plain = (x) => { let y = esc(x); for (const [w, l] of Object.entries(latin)) y = y.split(esc(w)).join(str(t(w, l))); return y; };
  for (const m of String(text).matchAll(RE)) { const i = m.slice(1).findIndex((g) => g !== undefined); const l = RUNS[i][0]; s += plain(text.slice(last, m.index)) + str(tt(m[0], l === 'deva' ? deva : l)); last = m.index + m[0].length; }
  return raw(s + plain(text.slice(last)));
}

export const wikipedia = (r) => src({ title: r.statement.source, where: r.statement.url, licence: r.statement.licence, checked: false });
export const wikidata = (r, what = 'Names') => src({ title: `${what}: Wikidata ${r.wikidata}, revision ${r.wikidata_revision}`, licence: 'CC0', checked: false });
export const LEADS = html`<p class="note">Sentences from Wikipedia and labels from Wikidata are leads for a prototype. The museum’s own records will rest on better sources.</p>`;
/** Wikipedia's sentence, word for word, with article, revision, address and licence. */
export const quote = (r, opts = {}) => html`<blockquote><p>${mark(r.statement.text, opts)}</p></blockquote>${wikipedia(r)}`;
export const onRecord = (r, opts) => told('record', 'English Wikipedia, word for word', quote(r, opts));
export const finder = (ctx) => { const recs = ctx.content('records').records; return (n) => { const r = recs.find((x) => x.name_en === n); if (!r) throw new Error('no record ' + n); return r; }; };

/** Names by language, one row each. rows: [[lang, name, note], …] */
export const names = (caption, rows, source) => html`<div class="scroll" role="region" aria-label="${caption}" tabindex="0"><table><caption>${caption}</caption><thead><tr><th scope="col">Language</th><th scope="col">Name</th><th scope="col">Note</th></tr></thead>
<tbody>${rows.map(([l, x, note]) => html`<tr><th scope="row">${LANG[l] || l}</th><td>${typeof x === 'string' ? tt(x, l === 'ban' ? 'ban-Latn' : l) : x}</td><td>${note || '–'}</td></tr>`)}</tbody></table></div>${source}`;

const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
export const day = ({ time, precision }) => { const [y, m, d] = time.replace('+', '').slice(0, 10).split('-').map(Number); return precision === 'day' ? `${d} ${MONTHS[m - 1]} ${y}` : String(y); };
/** Dates and places of a life: every value that the record holds, and who states it. */
export function dates(r) {
  const rows = [['Born', r.born, 'date'], ['Died', r.died, 'date'], ['Place of birth', r.place_of_birth, 'place'], ['Place of death', r.place_of_death, 'place'], ['Work', r.occupation, 'word']];
  return html`<div class="scroll" role="region" aria-label="Dates and places of ${r.name_en}" tabindex="0"><table><caption>Every date and place that the record holds. Where they differ, all stand here.</caption><thead><tr><th scope="col">What</th><th scope="col">As recorded</th><th scope="col">Who states it</th></tr></thead>
<tbody>${rows.flatMap(([w, list, kind]) => (list || []).map((x) => html`<tr><th scope="row">${w}</th><td>${kind === 'date' ? day(x.value) : x.value}</td><td>${x.stated_in.length ? x.stated_in.join('; ') : `the record names no source for this ${kind}`}</td></tr>`))}</tbody></table></div>${wikidata(r, 'Dates and places')}`;
}
export const part = (title, body, id) => html`<section class="part"${raw(id ? ` id="${id}"` : '')}><h2>${title}</h2>${body}</section>`;
export const HOME = ['/', 'Where do you begin?'];
