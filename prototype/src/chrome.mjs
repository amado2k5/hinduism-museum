// The page shell of "Crossings". Every page is a place to arrive at, with ways on beside it.
import { html, raw, esc, str, t, ph, src, head, setGapWord, gapReasons } from '../../../religions-engine/prototype-kit/kit.mjs';
export { html, raw, esc, str, t, ph, src };
setGapWord('Not here yet:');

export const SITE = 'Crossings: a museum of Hindu traditions';
export const NAV = [
  ['/beginnings/', 'Beginnings'], ['/web/', 'The web of places'], ['/traditions/', 'Traditions'],
  ['/tellings/', 'Tellings'], ['/round/', 'The round of the year'], ['/lives/', 'Lives'],
];

/** A sentence with its kind. telling: what a story or a hymn tells; held: what a tradition holds or teaches;
 *  finding: what research finds; view: one side's view; record: what a record or a law states. */
const KIND = { telling: 'Told', held: 'Held', finding: 'Found', view: 'One view', record: 'On record', witness: 'Witness' };
export const told = (kind, who, body) => html`<div class="told" data-kind="${kind}"><p class="who"><b>${KIND[kind]}</b> ${who}</p>${body}</div>`;

/** The ways on. Each way says what kind of way it is: by place, by telling, by tradition, by season. */
/** Ways that only repeat the head of the page are left out where others exist. */
const own = (list) => { const roots = new Set(NAV.map(([u]) => u)); const far = list.filter(([, u]) => !roots.has(u)); return far.length > 1 ? far : list; };
export const ways = (all, list = own(all)) => html`<aside class="ways" aria-labelledby="ways"><h2 id="ways">Ways on</h2><ul>${list.map(([by, href, words]) => html`<li><span class="by">${by}</span> ${href ? html`<a href="${href}">${words}</a>` : words}</li>`)}</ul></aside>`;

/** The name of a place, a person or a tradition, first in its own script. own: [[lang, text], …] */
export const arrive = ({ sort, own = [], name, lede = '' }) => html`<div class="arrive"><p class="sort">${sort}</p>${own.length ? html`<p class="own">${own.map(([l, x], i) => html`${i ? ' · ' : ''}${t(x, l)}`)}</p>` : ''}<h1>${name}</h1>${lede ? html`<p class="lede">${lede}</p>` : ''}</div>`;
export const place = (body, list) => html`<div class="place"><div>${body}</div>${ways(list)}</div>`;

export function figure(p, { lazy = true } = {}) {
  return html`<figure><img src="/pictures/${p.file}" width="${p.w}" height="${p.h}" alt="${p.alt}"${raw(lazy ? ' loading="lazy" decoding="async"' : '')}>
<figcaption><b>${p.title}</b> ${p.kept ? html` · Present location: ${p.kept}` : ''} · Picture: ${p.by}, ${p.licence}${p.note ? html` · ${p.note}` : ''}</figcaption></figure>`;
}

// The land of the map is drawn as dots; the pattern stands once on a page that has a map.
const DOTS = '<svg class="vh" width="0" height="0" aria-hidden="true" focusable="false"><defs><pattern id="dots" width="6" height="6" patternUnits="userSpaceOnUse"><circle cx="3" cy="3" r="1.7"/></pattern></defs></svg>';

export function page({ path, title, desc, body, crumb = [], threshold = false }) {
  const cur = NAV.find(([u]) => path.startsWith(u)); const main = html`${body}`, gaps = gapReasons(main);
  return html`${head({ title, site: SITE, desc, css: ['/assets/fonts/fonts.css', '/assets/site.css'], path })}<body${raw(threshold ? ' class="first"' : '')}>
<a class="skip" href="#main">Skip to the page</a>${raw(str(main).includes('class="land"') ? DOTS : '')}
<header class="head">
<a class="name" href="/"${raw(path === '/' ? ' aria-current="page"' : '')}><b>Crossings</b> <span>a museum of Hindu traditions</span></a>
<form class="find" role="search" action="/search/" data-ui="search" data-index="/search-index.json"><label class="vh" for="q">Begin with a name or a place</label> <input id="q" name="q" type="search" placeholder="Begin with a name or a place" autocomplete="off"><button type="submit">Go there</button></form>
<nav aria-label="Parts of the museum"><ul>${NAV.map(([u, w]) => html`<li><a href="${u}"${raw(cur && cur[0] === u ? ' aria-current="true"' : '')}>${w}</a></li>`)}</ul></nav>
</header>
<main id="main">
${crumb.length ? html`<p class="crumb">${crumb.map(([u, w], i) => html`${i ? ' › ' : ''}<a href="${u}">${w}</a>`)}</p>` : ''}
${main}
${gaps.all ? html`<section class="gaps" aria-labelledby="gaps"><h2 id="gaps">Why things are not here yet</h2><ul>${gaps.reasons}</ul></section>` : ''}
</main>
<footer class="foot">
<p class="far"><a href="/things/">Things</a> <a href="/shared/">Shared with sister museums</a> <a href="/crossing/">Painful histories</a> <a href="/directory/">Names from A to Z</a> <a href="/about/method/">How this was made</a></p>
<p>This prototype was written and built by AI agents. No person has checked its words, names or pictures.</p>
<p>Jainism and Sikhism are religions of their own, and so are the religions of many Adivasi peoples. They are not told here as parts of Hinduism.</p>
<p><a href="/sounds/">Sounds library</a> · <a href="/about/support/">Support the museum</a> · <a href="mailto:hinduism@islam.museum">hinduism@islam.museum</a></p>
<p>Sister museums tell of Buddhism, Christianity, <a href="https://islam.museum/">Islam</a> and Judaism.</p>
<button class="theme" type="button" data-ui="theme" hidden>Theme</button>
</footer>
<script type="module" src="/ui/boot.js"></script>
</body></html>`;
}
