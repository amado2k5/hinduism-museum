// Lives: four people. Three have a page; every date stands with who states it.
import { html, page, place, ph, told, t, src } from '../chrome.mjs';
import { arrive, finder, part, onRecord, dates, wikidata, HOME, LEADS } from '../words.mjs';

export default function (ctx) {
  const by = finder(ctx), up = [HOME, ['/lives/', 'Lives']];
  const mee = by('Meera'), ras = by('Rassundari Dasi'), cho = by('Chokhamela'), ahi = by('Ahilyabai Holkar');
  const inside = (kind, who, what, why) => told(kind, who, html`<p>${ph(what, why)}</p>`);
  return { pages: {
    '/lives/': () => page({ path: '/lives/', title: 'Lives', desc: 'Four people: a queen, a saint, a poet and a woman who wrote her own life.', crumb: [HOME],
      body: place(html`${arrive({ sort: 'Person by person', name: 'Lives', lede: 'Four people, in alphabetical order.' })}
<ul class="list">
<li id="ahilyabai-holkar"><span class="own">${t(ahi.names_own.mr, 'mr')}</span><h2>Ahilyabai Holkar</h2>${onRecord(ahi)}${dates(ahi)}<p>${ph('a page of her own', 'this prototype gives a full page to three people; all that we have on her stands here')}</p></li>
<li><span class="own">${t(cho.names_own.mr, 'mr')}</span><h2><a href="/lives/chokhamela/">Chokhamela</a></h2><p>A poet and saint of the Warkaris. He was kept out of the temple of the god he sang to.</p></li>
<li><span class="own">${t(mee.names_own.hi, 'hi')}</span><h2><a href="/lives/meera/">Meera, or Mirabai</a></h2><p>A poet of the 16th century, devoted to Krishna.</p></li>
<li><span class="own">${t('রাসসুন্দরী দেবী', 'bn')}</span><h2><a href="/lives/rassundari-devi/">Rassundari Devi</a></h2><p>A Bengali woman who wrote her own life.</p></li></ul>
<p>${ph('more lives: of potters, priests, singers, reformers and children, also from outside India', 'we have no source yet')}</p>${LEADS}`,
        [['By telling', '/tellings/', 'Tellings'], ['By tradition', '/traditions/', 'Traditions'], ['By place', '/web/', 'The web of places'], ['By season', '/round/', 'The round of the year']]) }),

    '/lives/meera/': () => page({ path: '/lives/meera/', title: 'Meera, or Mirabai', desc: 'A poet of the 16th century, devoted to Krishna. The sources give different years for her birth and death.', crumb: up,
      body: place(html`${arrive({ sort: 'A poet', own: [['hi', mee.names_own.hi]], name: 'Meera, or Mirabai', lede: 'A poet of the 16th century, devoted to Krishna.' })}
<section class="part"><h2>What Wikipedia says</h2>${onRecord(mee)}</section>
${part('Her songs', html`${inside('telling', 'Songs in her name', 'one song in its own language, with its edition, a translation and the singer', 'we have no edition that anyone may use yet')}
${inside('finding', 'Scholars', 'which songs they hold to be hers, and on what grounds', 'we have no source yet')}`)}
${part('Her life, as it is told', inside('telling', 'Tellings of her life', 'the stories told about her, each with who tells it', 'we have no source yet'))}
${part('Dates and places', html`<p>The sources do not agree on her years. The museum does not choose.</p>${dates(mee)}`)}${LEADS}`,
        [['By tradition', '/traditions/warkari/', 'Warkari, who worship Krishna as Vitthala'], ['By telling', '/tellings/', 'Tellings'], ['By person', '/lives/rassundari-devi/', 'Rassundari Devi, who wrote her own life'], ['By place', '/web/', 'The web of places']]) }),

    '/lives/rassundari-devi/': () => page({ path: '/lives/rassundari-devi/', title: 'Rassundari Devi', desc: 'A Bengali woman of the 19th century who wrote her own life. Her words are still to come.', crumb: up,
      body: place(html`${arrive({ sort: 'A writer', own: [['bn', 'রাসসুন্দরী দেবী']], name: 'Rassundari Devi', lede: 'She wrote her own life, in Bengali.' })}
<section class="part"><h2>In her own words</h2>${told('telling', 'Rassundari Devi, about herself', html`<p>${ph('a page of her book in Bengali, from a named edition, with a translation and its translator', 'we do not have the book yet, and nobody else writes her words for her')}</p>`)}</section>
<section class="part"><h2>What Wikipedia says</h2>${onRecord(ras)}</section>
${part('Dates and places', html`<p>The two sources differ by a year. Wikipedia’s sentence gives about 1809 and 1899. Wikidata holds the years below.</p>${dates(ras)}`)}
${part('Her name', html`<p>Wikipedia’s sentence calls her Rashsundari Devi: ${t('রাসসুন্দরী দেবী', 'bn')}. Wikidata calls her ${ras.name_en}: ${t(ras.names_own.bn, 'bn')}. ${ph('which name she used herself', 'we do not have her book yet')}</p>${wikidata(ras, 'Name')}`)}${LEADS}`,
        [['By tradition', '/traditions/gaudiya-vaishnavism/', 'Gaudiya Vaishnavism, also of Bengal'], ['By person', '/lives/meera/', 'Meera, a poet'], ['By telling', '/tellings/', 'Tellings'], ['By place', '/web/', 'The web of places']]) }),

    '/lives/chokhamela/': () => page({ path: '/lives/chokhamela/', title: 'Chokhamela', desc: 'A poet and saint of the Warkaris, kept out of the temple at Pandharpur because of his caste.', crumb: up,
      body: place(html`${arrive({ sort: 'A saint', own: [['mr', cho.names_own.mr]], name: 'Chokhamela', lede: 'A poet and saint of the Warkaris. He was kept out of the temple of the god he sang to.' })}
<div class="warn" role="note"><b>This page speaks of caste</b>It names the caste he belonged to, and says how others ranked it. The page on <a href="/crossing/caste-and-untouchability/">caste and untouchability</a> gives the law.</div>
<section class="part"><h2>At the door</h2>
${told('finding', 'Chandrakant Kaluram Mhatre, translator of these poets', html`<p>Chokhamela was never allowed into the temple of Vitthal at Pandharpur. He and other Dalit saints stood at its outermost door, the great door, with their hands joined. Their poems speak of it.</p>
<p>Soyarabai was one of them, in the 14th century. She signs her poems with his name and with the name of their caste. Others used that word as an insult. She carried it with pride.</p>${src({ title: 'Selected Poems by Four Saints, notes of the translator', by: 'Chandrakant Kaluram Mhatre, English PEN', where: 'https://www.englishpen.org/wp-content/uploads/2026/04/Selected-Poems-by-Four-Saints-tr.-Chandrakant-Mhatre.pdf', licence: 'told in our own words', checked: false })}`)}
${told('finding', 'Sahapedia', html`<p>He is one of the poet saints of the <a href="/traditions/warkari/">Warkaris</a>, who walk to Pandharpur.</p>${src({ title: 'The Practice of Pilgrimage: The Pandharpur Wari and Marathi Sant Kavis', by: 'Sahapedia', where: 'https://www.sahapedia.org/practice-pilgrimage-pandharpur-wari-and-marathi-sant-kavis', licence: 'told in our own words', checked: false })}`)}</section>
<section class="part"><h2>In the words of his own community</h2>${inside('witness', 'Mahar and other Dalit voices', 'who Chokhamela is to them, in their own words', 'we have no source from his community yet')}
<p>${ph('a page for Soyarabai', 'this prototype gives a full page to three people')}</p></section>
<section class="part"><h2>What Wikipedia says</h2>${onRecord(cho)}</section>
${part('His poems', inside('telling', 'Poems in his name', 'one poem in Marathi, with its edition and a named translation', 'we have no edition that anyone may use yet'))}
${part('Places and work', html`${dates(cho)}<p>${ph('the years of his birth and death', 'Wikidata has none; the sentence says 13th to 14th century')}</p>`)}${LEADS}`,
        [['By tradition', '/traditions/warkari/', 'Warkari, the tradition he belongs to'], ['Another telling', '/crossing/caste-and-untouchability/', 'Caste and untouchability: the law, and what is still done'], ['By person', '/lives/', 'Lives'], ['By place', '/web/#pandharpur', 'Pandharpur in the list of places']]) }),
  }, records: [
    { url: '/lives/#ahilyabai-holkar', title: 'Ahilyabai Holkar', kind: 'Person', desc: 'A queen', names: ['Ahalya Bai', 'Rajmata Ahilyabai Holkar', ahi.names_own.mr], own: [['mr', ahi.names_own.mr]] },
    { url: '/lives/chokhamela/', title: 'Chokhamela', kind: 'Person', desc: 'A poet and saint of the Warkaris', names: ['Chokha Mela', 'Chokha', 'Soyarabai', cho.names_own.mr], own: [['mr', cho.names_own.mr]] },
    { url: '/lives/meera/', title: 'Meera, or Mirabai', kind: 'Person', desc: 'A poet, 16th century', names: ['Meera', 'Meera bai', 'Mirabai', 'Sant Meerabai', mee.names_own.hi], own: [['hi', mee.names_own.hi]] },
    { url: '/lives/rassundari-devi/', title: 'Rassundari Devi', kind: 'Person', desc: 'She wrote her own life', names: ['Rassundari Dasi', 'Rashsundari Devi', ras.names_own.bn, 'রাসসুন্দরী দেবী'], own: [['bn', 'রাসসুন্দরী দেবী'], ['bn', ras.names_own.bn]] },
  ] };
}
