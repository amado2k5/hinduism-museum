// The web of places: a wide window from the Caribbean to Fiji, a closer drawing of the same marks, and the list, which is the whole page without scripts.
import { html, raw, page, place, ph, told, src, t, figure } from '../chrome.mjs';
import { mapper, landPath } from '../../../../religions-engine/prototype-kit/map.mjs';
import { arrive, finder, tt, part, names, onRecord, wikidata, LANG, HOME, LEADS } from '../words.mjs';

const LAND = new URL('../../content/land-110m.json', import.meta.url); // Natural Earth, public domain
const UP = { mathura: -5, ujjain: 3 };
const SIDE = { mathura: 'end', ujjain: 'end', madurai: 'end', taxila: 'start', varanasi: 'start', kanchipuram: 'start' };
const LICENCE = 'CC BY 3.0';

export default function (ctx) {
  const by = finder(ctx), vns = by('Varanasi'), data = ctx.content('places').places;
  const list = [
    ...data.map((p) => ({ id: p.sought.toLowerCase(), name: p.sought, lat: p.latitude, lon: p.longitude, p })),
    { id: 'varanasi', name: 'Varanasi', lat: vns.coordinates.lat, lon: vns.coordinates.lon, link: '/web/varanasi/' },
  ].sort((a, b) => a.name.localeCompare(b.name, 'en'));
  const at = (x) => html`<p class="note">Latitude ${x.lat.toFixed(2)}, longitude ${x.lon.toFixed(2)}.</p>`;

  const draw = (m, tol, cls, { links }) => {
    const marks = list.map((x) => { const [cx, cy] = m.pt(x), end = SIDE[x.id] === 'end';
      return html`<a class="pl" data-place="${x.id}" href="${x.link || '#' + x.id}"${raw(links ? ` aria-label="${x.name}"` : ' tabindex="-1"')}><circle cx="${cx}" cy="${cy}" r="5"/><text x="${cx + (end ? -9 : 9)}" y="${cy + 5 + (links ? UP[x.id] || 0 : 0)}" text-anchor="${end ? 'end' : 'start'}">${x.name}</text></a>`; });
    return html`<div class="frame ${cls}"><svg viewBox="0 0 ${m.width} ${m.height}" ${raw(links ? `role="group" aria-label="Map from the Caribbean Sea to Fiji with ${list.length} marks. The list below holds the same places."` : 'aria-hidden="true" focusable="false"')}><path class="land" d="${raw(landPath(LAND, m, tol))}"/>${marks}</svg></div>`;
  };
  const wide = mapper({ projection: 'plateCarree', lon0: 80, bounds: [-90, -42, 184, 52], width: 1000 });
  const near = mapper({ projection: 'plateCarree', lon0: 80, bounds: [62, 5, 96, 37], width: 480 });

  // What the harvest file says about a place: the title of its record, and the names in it.
  const scripts = (p) => p.names.filter((n) => n.nameAttested && /[^\u0000-\u024f]/.test(n.nameAttested));
  const roman = (p) => [...new Set(p.names.flatMap((n) => n.nameTransliterated.split(', ')))];
  const holds = (p) => roman(p).some((n) => n.normalize('NFD').replace(/[\u0300-\u036f]/g, '') === p.sought);
  // The names of the living cities in their own scripts, from Wikidata (CC0): the gazetteer has only old names for them.
  const CITY = { madurai: ['Q228405', 'ta', 'மதுரை'], mathura: ['Q200311', 'hi', 'मथुरा'], ujjain: ['Q200119', 'hi', 'उज्जैन'] };
  const entry = (x) => {
    if (!x.p) return html`<li id="${x.id}" data-place="${x.id}"><span class="own">${tt(vns.names_own.hi, 'hi')} · ${tt(vns.names_own.ur, 'ur')}</span><h3><a href="${x.link}">Varanasi</a></h3><p>A city on the Ganges, with a page of its own.</p>${at(x)}${wikidata(vns, 'Point')}<p class="note">Wikidata names no source for this point.</p></li>`;
    const { p } = x, city = CITY[x.id], own = [...(city ? [{ nameLanguage: city[1], nameAttested: city[2] }] : []), ...scripts(p).filter((n) => n.nameLanguage !== 'grc')], greek = scripts(p).filter((n) => n.nameLanguage === 'grc'); // Greek is not the city's own script: it stands among the names
    return html`<li id="${x.id}" data-place="${x.id}">${own.length ? html`<span class="own">${own.map((n) => tt(n.nameAttested, n.nameLanguage))}</span>` : ''}<h3>${x.name}</h3>
${own.length ? html`<p class="note">The name above is in ${own.map((n) => LANG[n.nameLanguage]).join(', ')}.</p>` : ''}
${/^An ancient place/.test(p.description) ? html`<p>${ph(`what ${x.name} is to Hindus who live and worship there`, 'our source gives a point and old names only')}</p>` : told('record', 'Pleiades, a gazetteer of ancient places', html`<blockquote><p>${p.description}</p></blockquote>`)}
<p>${p.title === p.sought ? '' : html`A gazetteer of ancient places files it under the old name ${p.title}. ${holds(p) ? '' : `That this is ${p.sought} is our own reading: the gazetteer does not give the name used today.`}`} Names in the gazetteer: ${roman(p).join(', ')}${greek.map((n) => html`, and in Greek ${t(n.nameAttested, 'grc')}`)}.</p>
${at(x)}${src({ title: `Pleiades ${p.pleiades_id}`, where: p.uri, licence: LICENCE, checked: false })}${city ? src({ title: `Wikidata: ${x.name}, ${city[0]}`, where: `https://www.wikidata.org/wiki/${city[0]}`, licence: 'CC0', checked: false }) : ''}</li>`;
  };
  const LANDS = [['Bali', '/traditions/bali/', 'Balinese Hinduism'], ['Gaudiya Vaishnavism', '/traditions/gaudiya-vaishnavism/', 'Gaudiya Vaishnavism'], ['Shaiva Siddhanta', '/traditions/shaiva-siddhanta/', 'Shaiva Siddhanta'], ['Trinidad and Tobago', '/traditions/trinidad-and-tobago/', 'Hinduism in Trinidad and Tobago'], ['Warkari', '/traditions/warkari/', 'Warkari']];

  return { pages: {
    '/web/': () => page({ path: '/web/', title: 'The web of places', desc: 'Six places on a map from the Caribbean to Fiji, and the same places in a list, with those that have no point yet.', crumb: [HOME],
      body: place(html`${arrive({ sort: 'No place is the middle', name: 'The web of places', lede: 'Six places have a point so far. The list below the map holds everything.' })}
<div class="web" data-ui="map">
${draw(wide, 0.5, 'wide', { links: true })}
<div class="tools" data-map-tools hidden><button type="button" data-zoom="in" aria-label="Closer">+</button><button type="button" data-zoom="out" aria-label="Farther">−</button><button type="button" data-zoom="reset">The whole window</button></div>
<p class="note">The window runs from the Caribbean Sea to Fiji, because the traditions in this museum live far apart. All six marks lie close together. That shows what we have so far, and not where Hindus live. No borders of states are drawn.</p>
<h2>The six marks, closer</h2>
${draw(near, 0.4, 'near', { links: false })}
${src({ title: 'Land: Natural Earth, 1:110 million', licence: 'public domain' })}
<section class="part"><h2>Places with a point</h2><p>In alphabetical order.</p><ul class="list">${list.map(entry)}</ul></section>
</div>
${part('Places without a point yet', html`<ul class="list">
<li id="pandharpur"><h3>Pandharpur</h3><p>Named in the text about the <a href="/traditions/warkari/">Warkari</a>. ${ph('its point and its name in Marathi script', 'we have no source yet')}</p></li>
<li id="sirkazhi"><h3>Sirkazhi</h3><p>The place of the hymn <a href="/tellings/tevaram-1-1/">Tevaram 1.1</a>. ${ph('its point and its name in Tamil script', 'we have no source yet')}</p></li>
<li id="thanjavur"><h3>Thanjavur</h3>${figure(ctx.pictures.thanjavur)}<p>${ph('its point, and who prays in this temple', 'the picture’s page is the only source on file')}</p></li></ul>`)}
${part('Traditions with a land but no point', html`<p>They stand in this list and not on the map: a mark would put a whole tradition on one spot.</p>
<ul class="list">${LANDS.map(([n, u, r]) => html`<li><h3><a href="${u}">${n}</a></h3><p>${by(r).countries.join(', ')}, as Wikidata gives it.</p></li>`)}
<li><h3><a href="/traditions/lingayats/">Lingayats</a></h3><p>${ph('where Lingayats live', 'Wikidata names no country')}</p></li></ul>`)}
${LEADS}`,
        [['By place', '/web/varanasi/', 'Varanasi'], ['By tradition', '/traditions/', 'Traditions'], ['By telling', '/tellings/tevaram-1-1/', 'A hymn at Sirkazhi'], ['By season', '/round/', 'The round of the year'], ['Walk the circuit', '/traditions/warkari/#circuit', 'The walk to Pandharpur']]) }),

    '/web/varanasi/': () => page({ path: '/web/varanasi/', title: 'Varanasi', desc: 'Varanasi, also Benares or Kashi: its names in Hindi and Urdu, one sentence, and the voices that are missing.', crumb: [HOME, ['/web/', 'The web of places']],
      body: place(html`${arrive({ sort: 'A city on the Ganges', own: [['hi', vns.names_own.hi], ['ur', vns.names_own.ur]], name: 'Varanasi', lede: 'Its names in Hindi and in Urdu. Also called Benares, Banaras or Kashi.' })}
<section class="part"><h2>What Wikipedia says</h2>${onRecord(vns)}</section>
${part('The ghats', html`${told('held', 'Those who work and pray on the ghats', html`<p>${ph('the ghats, in the words of the people who work and pray there', 'we have no source from inside yet')}</p>`)}
<p>${ph('a picture of the ghats', 'the one on file shows people bathing, so it is not used')}</p>`)}
${part('One city, several faiths', html`<p>The sentence above names an Islamic tradition of craft in the city. Islam is told at <a href="https://islam.museum/">islam.museum</a>. ${ph('the makers of the city, in their own words', 'we have no source yet')}</p>`)}
${part('Names', names('The names in Wikidata', [['hi', vns.names_own.hi], ['ur', vns.names_own.ur]], wikidata(vns)))}
${part('Where', html`${at(list.find((x) => x.id === 'varanasi'))}${wikidata(vns, 'Point')}<p class="note">Wikidata names no source for this point. <a href="/web/#varanasi">In the list of places</a>.</p>`)}
${LEADS}`,
        [['By place', '/web/#mathura', 'Mathura'], ['By person', '/lives/', 'Lives'], ['By telling', '/tellings/', 'Tellings'], ['By tradition', '/traditions/', 'Traditions'], ['Walk the circuit', '', ph('a circuit within the city', 'we have no route yet')]]) }),
  }, records: [
    ...list.map((x) => (x.p
      ? { url: `/web/#${x.id}`, title: x.name, kind: 'Place', desc: 'An entry in the web of places', names: [...new Set([...(CITY[x.id] ? [CITY[x.id][2]] : []), x.p.title, ...x.p.names.flatMap((n) => [n.nameAttested, ...n.nameTransliterated.split(', ')])])].filter(Boolean), own: [...(CITY[x.id] ? [[CITY[x.id][1], CITY[x.id][2]]] : []), ...scripts(x.p).filter((n) => n.nameLanguage !== 'grc').map((n) => [n.nameLanguage, n.nameAttested]), ...(x.id === 'mathura' ? [['hi-Latn', 'Mathurā']] : [])] }
      : { url: x.link, title: 'Varanasi', kind: 'Place', desc: 'A city on the Ganges', names: ['Benares', 'Banaras', 'Kashi', vns.names_own.hi, vns.names_own.ur], own: [['hi', vns.names_own.hi], ['ur', vns.names_own.ur]] })),
    { url: '/web/#pandharpur', title: 'Pandharpur', kind: 'Place', desc: 'Without a point yet', names: [] },
    { url: '/web/#sirkazhi', title: 'Sirkazhi', kind: 'Place', desc: 'Without a point yet', names: [] },
    { url: '/web/#thanjavur', title: 'Thanjavur', kind: 'Place', desc: 'Without a point yet', names: ['Brihadisvara temple', 'Tanjavur'] },
  ] };
}
