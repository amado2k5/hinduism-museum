// The page shell of "Crossings". Every page is a place to arrive at, with ways on beside it.
import { html, raw, esc, str, t, ph, src, head } from '../../../religions-engine/prototype-kit/kit.mjs';
export { html, raw, esc, str, t, ph, src };

export const SITE = 'Crossings: a museum of Hindu traditions';
export const NAV = [
  ['/beginnings/', 'Beginnings'], ['/web/', 'The web of places'], ['/traditions/', 'Traditions'],
  ['/tellings/', 'Tellings'], ['/round/', 'The round of the year'], ['/lives/', 'Lives'],
];

/** A sentence with its kind. telling: what a story or a hymn tells; held: what a tradition holds or teaches;
 *  finding: what research finds; view: one side's view; record: what a record or a law states. */
const KIND = { telling: 'Told', held: 'Held', finding: 'Found', view: 'One view', record: 'On record' };
export const told = (kind, who, body) => html`<div class="told" data-kind="${kind}"><p class="who"><b>${KIND[kind]}</b> ${who}</p>${body}</div>`;

/** The ways on. Each way says what kind of way it is: by place, by telling, by tradition, by season. */
export const ways = (list) => html`<aside class="ways" aria-labelledby="ways"><h2 id="ways">Ways on</h2><ul>${list.map(([by, href, words]) => html`<li><span class="by">${by}</span> ${href ? html`<a href="${href}">${words}</a>` : words}</li>`)}</ul></aside>`;

/** The name of a place, a person or a tradition, first in its own script. own: [[lang, text], …] */
export const arrive = ({ sort, own = [], name, lede = '' }) => html`<div class="arrive"><p class="sort">${sort}</p>${own.length ? html`<p class="own">${own.map(([l, x], i) => html`${i ? ' · ' : ''}${t(x, l)}`)}</p>` : ''}<h1>${name}</h1>${lede ? html`<p class="lede">${lede}</p>` : ''}</div>`;
export const place = (body, list) => html`<div class="place"><div>${body}</div>${ways(list)}</div>`;

export function figure(p, { lazy = true } = {}) {
  return html`<figure><img src="/pictures/${p.file}" width="${p.w}" height="${p.h}" alt="${p.alt}"${raw(lazy ? ' loading="lazy" decoding="async"' : '')}>
<figcaption><b>${p.title}</b> ${p.kept ? html` · Present location: ${p.kept}` : ''} · Picture: ${p.by}, ${p.licence}${p.note ? html` · ${p.note}` : ''}</figcaption></figure>`;
}

/** A lattice of dots and the line that passes around every dot, computed: a ray that goes from edge to edge at 45
 *  degrees and is turned back there. With rows and columns that share no divisor it is one single closed line. */
export function kolam(cols = 34, rows = 3, u = 20, cls = '') {
  const g = (a, b) => (b ? g(b, a % b) : a); if (g(cols, rows) !== 1) throw new Error('more than one line');
  const W = 2 * cols, H = 2 * rows; const pts = []; let x = 1, y = 0, dx = 1, dy = 1; const n = 2 * W * H / 2;
  for (let i = 0; i < n; i++) {
    pts.push([x, y]); x += dx; y += dy;
    if (x === W || x === 0) { dx = -dx; } if (y === H || y === 0) { dy = -dy; }
    if (x === 1 && y === 0 && dx === 1 && dy === 1) break;
  }
  const P = ([a, b]) => [a * u / 2 + 4, b * u / 2 + 4]; const mid = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; const f = (v) => Math.round(v * 10) / 10;
  const q = pts.map(P); let d = ''; const m0 = mid(q[q.length - 1], q[0]); d = `M${f(m0[0])} ${f(m0[1])}`;
  q.forEach((p, i) => { const m = mid(p, q[(i + 1) % q.length]); d += `Q${f(p[0])} ${f(p[1])} ${f(m[0])} ${f(m[1])}`; });
  const dots = []; for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) dots.push(`<circle cx="${i * u + u / 2 + 4}" cy="${j * u + u / 2 + 4}" r="1.9"/>`);
  return raw(`<div class="kolam ${cls}" aria-hidden="true"><svg viewBox="0 0 ${cols * u + 8} ${rows * u + 8}" focusable="false"><path d="${d}Z"/>${dots.join('')}</svg></div>`);
}

export function page({ path, title, desc, body, crumb = [], threshold = false }) {
  const cur = NAV.find(([u]) => path.startsWith(u));
  return html`${head({ title, site: SITE, desc, css: ['/assets/fonts/fonts.css', '/assets/site.css'], path })}<body>
<a class="skip" href="#main">Skip to the page</a>
<header class="head">
<a class="name" href="/"${raw(path === '/' ? ' aria-current="page"' : '')}><b>Crossings</b> <span>a museum of Hindu traditions</span></a>
<form class="find" role="search" action="/search/" data-ui="search" data-index="/search-index.json"><label class="vh" for="q">Begin with a name or a place</label> <input id="q" name="q" type="search" placeholder="Begin with a name or a place" autocomplete="off"><button type="submit">Go there</button></form>
<button class="theme" type="button" data-ui="theme" hidden>Theme</button>
<nav aria-label="Parts of the museum"><ul>${NAV.map(([u, w]) => html`<li><a href="${u}"${raw(cur && cur[0] === u ? ' aria-current="true"' : '')}>${w}</a></li>`)}</ul></nav>
</header>
${threshold ? html`${kolam()}${kolam(13, 3, 20, 'small')}` : ''}
<main id="main">
${crumb.length ? html`<p class="crumb">${crumb.map(([u, w], i) => html`${i ? ' › ' : ''}<a href="${u}">${w}</a>`)}</p>` : ''}
${body}
</main>
<footer class="foot">
<p><b>Built by AI agents.</b> No person has yet checked the texts, the names or the pictures of this prototype. <a href="/about/method/">How it was made, and what is not checked</a>.</p>
<p><a href="/things/">Things</a> · <a href="/shared/">Shared with sister museums</a> · <a href="/crossing/">Hard crossings</a> · <a href="/directory/">Every page by name</a> · <a href="/search/">Search</a></p>
<p>Jainism and Sikhism are religions of their own. They are not told here as parts of Hinduism.</p>
<p>One of five sister museums. Islam is told at <a href="https://islam.museum/">islam.museum</a>, in its own words.</p>
</footer>
<script type="module" src="/ui/boot.js"></script>
</body></html>`;
}
