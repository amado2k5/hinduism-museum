// The first screen: a question, and beginnings of different kinds, set loosely and without boxes.
import type { Ctx } from '#engine/site/kit/museum.ts';
import { figure } from '#engine/site/kit/parts.ts';
import { recordView } from '#engine/site/kit/views.ts';
import { hasPage } from '#engine/site/lib/floor.ts';
import { h, type Raw } from '#engine/site/lib/html.ts';
import { byImportance, type R } from '#engine/site/lib/store.ts';
import { own } from './record.ts';
import { notHere } from './shell.ts';

export function home(ctx: Ctx): { title: string; main: Raw } {
  const { store } = ctx;
  const used = new Set<string>();
  const best = (cls: string, want: (r: R) => boolean = () => true): R | undefined => {
    const list = (store.byClass.get(cls) ?? []).filter((r) => hasPage(store, r) && !used.has(r.id)).sort(byImportance);
    const r = list.find(want) ?? list[0];
    if (r) used.add(r.id);
    return r;
  };
  const named = (r: R) => Boolean(r.names?.length);
  const begin = (k: string, r: R | undefined): Raw | '' => {
    if (!r) return '';
    const x = recordView(store, r);
    const big = own(x);
    return h`<li><p class="sort">${k}</p><h2 class="en"><a href="${r.url}">${big ? h`<span class="own">${big}</span> ` : ''}<span>${r.label}</span></a></h2>${x.pictures.lead ? figure(store, x.pictures.lead, { of: r, sizes: '30rem' }) : ''}${x.desc || x.kept ? h`<p>${x.desc || x.kept}</p>` : ''}</li>`;
  };
  const main = h`<div class="ask"><h1>Where do you begin?</h1><p class="lede">Hindu traditions have many centres and no single one. Choose a beginning, or write a name or a place in the field above.</p></div>
<ul class="begin">${begin('With a festival', best('feast', named))}${begin('With a hymn', best('passage'))}${begin('With a tradition', best('tradition', (r) => r.kind !== 'family' && named(r)))}${begin('In a city', best('place'))}${begin('With a poet', best('person', named))}${begin('With a thing', best('object', (r) => Boolean(r.img)))}${begin('On another shore', best('tradition', (r) => r.kind !== 'family'))}<li><p class="sort">With a village</p>${notHere('a village goddess, in the words of the people who keep her shrine', 'We have not found one yet')}</li></ul>`;
  return { title: 'Crossings', main };
}
