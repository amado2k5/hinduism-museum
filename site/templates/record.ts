// The page of one record: a place to arrive at, large and in its own script, with the ways on beside it. A verse stands in the script that the visitor chooses, and below it who translated it.
import { at, citeOf, editions, facing, link, readerNotes, tongue, versionLine, type Block, type Version } from '#engine/site/design/blocks.ts';
import type { RecordPage } from '#engine/site/design/layout.ts';
import { cites, name } from '#engine/site/kit/parts.ts';
import type { RecordView } from '#engine/site/kit/views.ts';
import { config } from '#engine/tools/lib/config.mjs';
import { h, join, raw, type Raw } from '#engine/site/lib/html.ts';
import { langName } from '#engine/site/lib/labels.ts';
import { hasPage } from '#engine/site/lib/floor.ts';
import type { Store } from '#engine/site/lib/store.ts';
import { arrive, notHere, part, place, type Way } from './shell.ts';

export const block = (b: Block | undefined): Raw | '' => (b ? part(b.label, b.body, at(b)) : '');
/** The name in its own scripts, for the large line of the arrival. */
export const own = (v: Pick<RecordView, 'forms'>): Raw | '' => (v.forms.length ? h`${join(v.forms.map((n) => name(n.text, n.lang)), ' · ')}` : '');
const spoken = (v: Pick<RecordView, 'forms'>): Raw | '' => (v.forms.length ? h`<p class="forms">${join(v.forms.map((n) => h`${langName(n.lang)}${n.latin ? h`: ${name(n.latin, n.latinLang)}` : ''}${cites(n.note)}`), ' · ')}</p>` : '');

const anchor = (ref: string): string => `v-${ref.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
/** The forms of one text in its own language are scripts to choose from; a version in the language of the page is a translation and always stands below. */
const isOwn = (e: Version): boolean => e.lang.split('-')[0] !== String(config().lang).split('-')[0];
const called = (e: Version, all: readonly Version[]): string => {
  const same = all.filter((x) => tongue(x) === tongue(e));
  const more = e.id.split('-').slice(1).join(' ');
  return same.length > 1 && more ? `${tongue(e)}, with ${more}` : tongue(e);
};

export function verses(x: NonNullable<RecordView['reader']>): Raw {
  const f = facing(x);
  const scripts = f.alike.map((e, i) => ({ e, i })).filter((o) => isOwn(o.e));
  const told = f.alike.map((e, i) => ({ e, i })).filter((o) => !isOwn(o.e));
  const choose = scripts.length > 1 ? h`<fieldset class="scripts" data-ui="choose" data-group="script" data-min="1" data-say="{n} shown" hidden><legend>Choose a script</legend>${scripts.map((o, i) => h`<label><input type="checkbox" value="${o.e.id}"${i === 0 ? raw(' checked') : ''}> ${called(o.e, f.alike)}</label>`)}<p class="live" data-live></p></fieldset>` : '';
  const heads = f.alike.map((e) => h`<li data-version="${e.id}" data-align="ref" data-cite="${citeOf(e)}"><b>${called(e, f.alike)}</b></li>`);
  return h`${choose}<div data-ui="reader" data-title="${x.title}" data-say-at="At {ref}" data-say-copied="Reference copied"><p class="vh" data-live aria-live="polite"></p>
${f.rows.map((r) => h`<div class="verse" data-seg="${r.ref}" id="${anchor(r.ref)}"><p class="no"><a href="#${anchor(r.ref)}" data-ref><span class="vh">Verse </span>${r.ref}</a></p>${
    scripts.map((o) => h`<p class="line" data-in="script:${o.e.id}" dir="${o.e.dir}"><span lang="${o.e.lang}">${r.cells[o.i] ?? ''}</span></p>`)}${
    told.map((o) => h`<p class="tr" dir="${o.e.dir}"><span class="tag">${tongue(o.e)}${o.e.translator ? ` by ${o.e.translator}` : ''}</span> <span lang="${o.e.lang}">${r.cells[o.i] ?? ''}</span></p>`)}</div>`)}
${f.apart.map((e) => h`<article data-version="${e.id}" data-align="none" data-cite="${citeOf(e)}"><h3>${tongue(e)}</h3><p class="note">${versionLine(e)} A parallel text: nothing is matched verse by verse.</p>${e.lines.map(([ref, words]) => h`<p><span class="meta">${ref}</span> <span lang="${e.lang}" dir="${e.dir}">${words}</span></p>`)}</article>`)}
${heads.length ? h`<ul class="heads">${heads}</ul>` : ''}</div>
${f.alike.length ? h`<details class="care"><summary>The editions, and what each says of its rights</summary>${editions(f.alike)}</details>` : ''}${readerNotes(x)}`;
}

/** A sentence that belongs to someone: a word, a name, and a line over the words whose shape is its kind. */
const KIND: Record<string, string> = { told: 'telling', taught: 'held', found: 'finding', record: 'record', view: 'view', witness: 'witness' };
export const told = (store: Store, list: RecordView['said']): Raw => h`${list.map((x) => h`<div class="told" data-kind="${KIND[x.key] ?? 'record'}"><p class="who"><b>${x.kind}</b> ${x.by ? link(store, x.by) : ''}</p><p>${x.text}${cites(x.note)}</p></div>`)}`;

function missing(cls: string, v: RecordView, by: RecordPage['parts']['by']): Raw[] {
  const out: Raw[] = [];
  const need = (gone: boolean, what: string, why: string) => { if (gone) out.push(notHere(what, why)); };
  need(!v.forms.length && ['tradition', 'place', 'feast', 'person'].includes(cls), 'its name in its own script', 'Not found in a source on file');
  if (cls === 'tradition') need(!v.said.length && !by.account, 'the words of the people who keep it', 'We have no text from inside on file yet');
  if (cls === 'feast') need(!v.feastDays.length, 'its days in the regions that keep it', 'The tables of days are not ready yet');
  if (cls === 'passage') need(!v.said.length, 'who recites or sings it today', 'We have no source on file yet');
  if (cls === 'place') need(!v.groups.length, 'the traditions that come here', 'No record of the museum says it yet');
  if (cls === 'object') need(!by.pictures, 'a picture of it', 'None has been chosen yet');
  if (cls === 'person') need(!v.said.length && !by.account, 'their own words', 'We have no text on file yet');
  return out;
}

const BY: Record<string, string> = { person: 'By person', place: 'By place', tradition: 'By tradition', passage: 'By telling', work: 'By telling', feast: 'By season', object: 'By thing' };
function waysOf(p: RecordPage): Way[] {
  const { store, v } = p;
  const out: Way[] = [];
  const add = (r: { id: string; cls: string; url: string; label: string } | undefined) => { if (r && BY[r.cls] && r.id !== p.r.id && !out.some((w) => w.href === r.url)) out.push({ by: BY[r.cls]!, href: r.url, words: r.label }); };
  // One of each kind of way first, then the others, eight at most.
  const all = v.groups.flatMap((g) => g.shown.map((x) => (typeof x === 'string' ? store.recs.get(x) : x))).filter((r) => r !== undefined && hasPage(store, r));
  for (const cls of Object.keys(BY)) add(all.find((r) => r!.cls === cls) as never);
  for (const r of all) add(r as never);
  for (const n of v.near) if (hasPage(store, n.rec)) add(n.rec as never);
  if (p.list) out.push({ by: 'Back to', href: p.list.base, words: p.list.title });
  return out.slice(0, 8);
}

export function record(p: RecordPage): Raw {
  const { store, r, v, parts, crumbs } = p;
  const { by } = parts;
  const gaps = missing(r.cls, v, by);
  return h`${crumbs}${arrive({ sort: [v.kind, v.area?.label, v.when].filter(Boolean).join(' · '), own: own(v), name: v.title, ...(v.desc ? { lede: v.desc } : {}) })}
${place(h`${spoken(v)}${v.kept ? h`<p>${v.kept}</p>` : ''}${v.tie ? h`<p>${v.tie}</p>` : ''}${parts.notices}
${v.reader ? part('The verses', verses(v.reader), 'h-reader') : ''}
${block(by.pictures)}${block(by.core)}${block(by.account)}${block(by.views)}${block(by.stone)}
${v.said.length ? part('Who says it', told(store, v.said), 'h-said') : ''}
${block(by.days)}${block(by.facts)}${block(by.names)}${block(by.stops)}${block(by.lines)}
${parts.groups.map((g) => block(g))}
${block(by.near)}${block(by.library)}
${gaps.length ? part('Why things are not here yet', h`${gaps}`, 'h-blanks') : ''}
${by.ways ? part('In time', by.ways.body, 'h-steps') : ''}
${block(by.ids)}${block(by.remarks)}${block(by.sources)}${parts.end}`, waysOf(p))}`;
}
