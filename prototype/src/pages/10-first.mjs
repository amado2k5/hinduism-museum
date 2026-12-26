// The first screen: where do you begin? Seven beginnings of different kinds and regions.
import { html, page, ph, src, t, figure } from '../chrome.mjs';

export default function (ctx) {
  const recs = ctx.content('records').records; const by = (n) => { const r = recs.find((x) => x.name_en === n); if (!r) throw new Error('no record ' + n); return r; };
  const rv = ctx.content('rigveda-10-129'), first = rv.versions[0].lines[0][1].split(/\s+/)[0];
  const pongal = by('Pongal'), meera = by('Meera'), war = by('Warkari'), tri = by('Hinduism in Trinidad and Tobago'), bali = by('Balinese Hinduism');
  const varkari = (war.statement.text.match(/[\u0900-\u097F]+/) || [])[0]; if (!varkari) throw new Error('no Marathi name in the sentence');
  return { pages: { '/': () => page({ path: '/', threshold: true, title: 'Where do you begin?', desc: 'A museum of Hindu traditions with many places to begin and no single one: a hymn, a festival, a lake, a poet, a walk, an island, a village.',
    body: html`<div class="ask"><h1>Where do you begin?</h1>
<p class="lede">Hindu traditions have many centres and no single one. Choose a beginning, or write a name or a place in the field above. Every page shows ways on.</p></div>
<ol class="begin">
<li><p class="sort">With a festival</p><span class="own">${t(pongal.names_own.ta, 'ta')}</span> <a href="/round/pongal/">Pongal, a harvest festival of Tamils</a> ${figure(ctx.pictures.kolam, { lazy: false })}</li>
<li><p class="sort">With a hymn</p><span class="own">${t(first, 'sa')}</span> <a href="/tellings/rigveda-10-129/">Rigveda 10.129, the hymn on creation</a><p>In three written forms. It was passed on by recitation.</p></li>
<li><p class="sort">With a walk</p><span class="own">${t(varkari, 'mr')}</span> <a href="/traditions/warkari/">Warkari: the one who performs the Vari</a><p>A tradition of Maharashtra.</p></li>
<li><p class="sort">With a lake</p><span class="own">${t(bali.names_own.ban, 'ban-Latn')}</span> <a href="/traditions/bali/">The Hindu tradition of Bali</a> ${figure(ctx.pictures.bali, { lazy: false })}</li>
<li><p class="sort">With a poet</p><span class="own">${t(meera.names_own.hi, 'hi')}</span> <a href="/lives/meera/">Meera, or Mirabai</a><p>A poet of the 16th century, devoted to Krishna.</p></li>
<li><p class="sort">Across an ocean</p><span class="own">1845</span> <a href="/traditions/trinidad-and-tobago/">Trinidad and Tobago</a><p>The year that its record gives for the first arrival. ${ph('its name in Bhojpuri', 'not found in a source')}</p></li>
<li><p class="sort">With a village</p><span class="own">${ph('a village goddess, in the words of the people who keep her shrine', 'no such record is harvested yet')}</span></li>
</ol>
<p class="line-note"><b>The line around the dots</b> follows the kolam. Tamil Hindu women draw it at the threshold before dawn, and most who were asked say they draw it to welcome deities. This one was drawn by a program. It is not a kolam that anyone offered. ${src({ title: 'Significance of Kolam in Tamil Culture', by: 'Anni Kumari, Sahapedia', where: 'https://www.sahapedia.org/significance-of-kolam-tamil-culture', licence: 'told in our own words', checked: false })}</p>`,
  }) }, records: [] };
}
