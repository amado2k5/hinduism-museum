// The shell of "Crossings": one broad band with the name, the field and the parts. Every page is a place to arrive at, with ways on beside it.
import { crumbs, findForm, navItems, themeButton, type Link, type ShellPage } from '#engine/site/design/layout.ts';
import { h, raw, type Raw } from '#engine/site/lib/html.ts';
export { crumbs };

export const part = (label: Raw | string, body: Raw | string, id?: string): Raw => h`<section class="part"${id ? h` aria-labelledby="${id}"` : ''}>${id ? h`<h2 id="${id}">${label}</h2>` : ''}${body}</section>`;
/** Something that the museum does not have yet, said where it is missing. */
export const notHere = (what: string, why: string): Raw => h`<p class="ph"><span class="ph-w">Not here yet:</span> ${what}. ${why}.</p>`;

export type Way = { by: string; href: string; words: Raw | string };
/** The ways on. Each says what kind of way it is: by person, by place, by tradition. */
export const ways = (list: readonly Way[]): Raw | '' => (list.length ? h`<aside class="ways" aria-labelledby="h-ways"><h2 id="h-ways">Ways on</h2><ul>${list.map((w) => h`<li><span class="by">${w.by}</span> <a href="${w.href}">${w.words}</a></li>`)}</ul></aside>` : '');
export const place = (body: Raw, list: readonly Way[]): Raw => h`<div class="place"><div>${body}</div>${ways(list)}</div>`;
/** Where the visitor arrives: the kind, the name in its own script and large, the name in English, one sentence. */
export const arrive = (o: { sort: Raw | string; own?: Raw | ''; name: Raw | string; lede?: Raw | string }): Raw => h`<div class="arrive"><p class="sort">${o.sort}</p>${o.own ? h`<p class="own">${o.own}</p>` : ''}<h1>${o.name}</h1>${o.lede ? h`<p class="lede">${o.lede}</p>` : ''}</div>`;

// The land of the map is drawn as dots; the pattern stands once on a page that has a map.
const DOTS = raw('<svg class="vh" width="0" height="0" aria-hidden="true" focusable="false"><defs><pattern id="dots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.7"/></pattern></defs></svg>');
const links = (list: readonly Link[]): Raw => h`${list.map(([href, words], i) => h`${i ? ' · ' : ''}<a href="${href}">${words}</a>`)}`;

export function shell(p: ShellPage): Raw {
  const f = p.foot;
  return h`<header class="site-head">
<a class="name" href="/"${p.url === '/' ? raw(' aria-current="page"') : ''}><b>Crossings</b> <span>a museum of Hindu traditions</span></a>
${findForm({ label: 'Begin with a name or a place', placeholder: 'Begin with a name or a place', button: 'Go there' })}
<nav aria-label="Parts of the museum"><ul>${navItems(p.nav)}</ul></nav>
</header>
<main id="main" tabindex="-1">
${p.main.s.includes('class="land"') ? DOTS : ''}${p.own ? p.main : h`<div class="plain-page">${p.main}</div>`}
</main>
<footer class="site-foot">
<p class="far">${[...f.lists, f.names, ...(f.sounds ? [f.sounds] : []), ...(f.support ? [f.support] : []), ...(f.shop ? [f.shop] : [])].map(([href, words]) => h`<a href="${href}">${words}</a> `)}</p>
<p>${f.unchecked} ${links(f.about)}</p>
<p>Jainism and Sikhism are religions of their own, and so are the religions of many Adivasi peoples. They are not told here as parts of Hinduism.</p>
<p>${f.email ? h`<a href="mailto:${f.email}">${f.email}</a> · ` : ''}<a href="${f.code[0]}" rel="external">${f.code[1]}</a></p>
<p>Sister museums: <a href="${f.parent.url}" rel="external">${f.parent.name}</a>${f.sisters.map((s) => h` · ${s.url ? h`<a href="${s.url}" rel="external">${s.name}</a>` : s.name}`)}</p>
<p>${f.terms}</p>
${themeButton()}
</footer>`;
}
