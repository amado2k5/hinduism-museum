// The first screen: where do you begin? Seven beginnings of different kinds and regions.
import { html, page, ph, src, t, figure } from '../chrome.mjs';

export default function (ctx) {
  const recs = ctx.content('records').records; const by = (n) => { const r = recs.find((x) => x.name_en === n); if (!r) throw new Error('no record ' + n); return r; };
  const rv = ctx.content('rigveda-10-129'), first = rv.versions[0].lines[0][1].split(/\s+/)[0];
  const pongal = by('Pongal'), meera = by('Meera'), war = by('Warkari'), tri = by('Hinduism in Trinidad and Tobago'), bali = by('Balinese Hinduism');
  const varkari = (war.statement.text.match(/[\u0900-\u097F]+/) || [])[0]; if (!varkari) throw new Error('no Marathi name in the sentence');
  return { pages: { '/': () => page({ path: '/', threshold: true, title: 'Where do you begin?', desc: 'A museum of Hindu traditions with many places to begin and no single one: a hymn, a festival, a poet, a walk, two islands, a village.',
    body: html`<div class="ask"><h1>Where do you begin?</h1>
<p class="lede">Hindu traditions have many centres and no single one. Choose a beginning, or write a name or a place in the field above.</p></div>
<ol class="begin">
<li><p class="sort">With a festival</p><a href="/round/pongal/"><span class="own">${t(pongal.names_own.ta, 'ta')}</span> <span class="en">Pongal, a harvest festival of Tamils</span></a> ${figure(ctx.pictures.kolam, { lazy: false })}</li>
<li><p class="sort">With a hymn</p><a href="/tellings/rigveda-10-129/"><span class="own">${t(first, 'sa')}</span> <span class="en">Rigveda 10.129, the hymn on creation</span></a><p>In three written forms. It was passed on by recitation.</p></li>
<li><p class="sort">With a walk</p><a href="/traditions/warkari/"><span class="own">${t(varkari, 'mr')}</span> <span class="en">Warkari: the one who performs the Vari</span></a><p>A tradition of Maharashtra.</p></li>
<li><p class="sort">On an island</p><a href="/traditions/bali/"><span class="own">${t(bali.names_own.ban, 'ban-Latn')}</span> <span class="en">The Hindu tradition of Bali</span></a> ${figure(ctx.pictures.bali, { lazy: false })}</li>
<li><p class="sort">With a poet</p><a href="/lives/meera/"><span class="own">${t(meera.names_own.hi, 'hi')}</span> <span class="en">Meera, or Mirabai</span></a><p>A poet of the 16th century, devoted to Krishna.</p></li>
<li><p class="sort">Across an ocean</p><a href="/traditions/trinidad-and-tobago/"><span class="own">1845</span> <span class="en">Trinidad and Tobago</span></a><p>The year that its record gives for the first arrival. ${ph('its name in Bhojpuri', 'not found in a source')}</p></li>
<li><p class="sort">With a village</p><span class="own">${ph('a village goddess, in the words of the people who keep her shrine', 'we have not found one yet')}</span></li>
</ol>`,
  }) }, records: [] };
}
