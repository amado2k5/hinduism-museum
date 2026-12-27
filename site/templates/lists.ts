// The lists: large names in their own scripts; the web of places on dotted land; every page by name.
import { landCredit, placeMap } from '#engine/site/design/map.ts';
import { rows, type ListSheet, type NamesSheet } from '#engine/site/design/layout.ts';
import { name } from '#engine/site/kit/parts.ts';
import type { Row } from '#engine/site/kit/views.ts';
import { langName } from '#engine/site/lib/labels.ts';
import { h, type Raw } from '#engine/site/lib/html.ts';
import { arrive, part } from './shell.ts';

const entry = (x: Row, map: boolean): Raw => h`<li${map ? h` data-place="${x.r.slug}"` : ''}>${x.names.map((n) => h`<span class="own">${name(n.text, n.lang)} <small>${langName(n.lang)}</small></span>`)}<h3>${x.url ? h`<a href="${x.url}">${x.label}</a>` : x.label}</h3><p class="sort">${[x.kind, x.when].filter(Boolean).join(' · ')}</p>${x.desc ? h`<p>${x.desc}</p>` : ''}</li>`;

export function list(p: ListSheet): Raw {
  const { store, cls, page } = p;
  const first = arrive({ sort: p.count, name: p.list.title, lede: p.list.lede });
  const map = cls === 'place' && page.n === 1 ? placeMap(store, p.items, { projection: 'plateCarree', lon0: 80, bounds: [-90, -42, 184, 52], tol: 0.8, label: 'Map with the places of the museum. The list below holds the same places.', words: { closer: '+', farther: '−', whole: 'Whole map' } }) : '';
  const groups = p.kinds.length > 1 ? p.kinds.map((k) => ({ label: k.label, rows: k.rows })) : [{ label: 'A to Z', rows: page.rows }];
  const body = h`${groups.map((g) => part(g.label, h`<ul class="list">${g.rows.map((x) => entry(x, cls === 'place'))}</ul>`, `h-${g.rows[0]!.r.kind}`))}${p.pager}`;
  return h`${p.crumbs}${first}${map ? h`<div data-ui="map">${part('The map', h`<figure class="web map">${map}</figure><p class="note">Choose a mark to open its page. With scripts you can come closer, and drag the map. ${landCredit}</p>`, 'h-map')}${body}</div>` : body}`;
}

export const names = (p: NamesSheet): Raw => h`${p.crumbs}${arrive({ sort: p.count, name: p.title, lede: p.lede })}${p.letters}
${p.parts.map((x) => part(x.letter, rows(p.store, x.rows), `h-l-${x.letter.toLowerCase()}`))}${p.pager}`;
