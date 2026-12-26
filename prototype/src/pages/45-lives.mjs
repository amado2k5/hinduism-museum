// Lives: four people. Three have a page; every date stands with who states it.
import { html, page, place, ph, told, t } from '../chrome.mjs';
import { arrive, finder, part, onRecord, dates, wikidata, HOME, LEADS } from '../words.mjs';

export default function (ctx) {
  const by = finder(ctx), up = [HOME, ['/lives/', 'Lives']];
  const mee = by('Meera'), ras = by('Rassundari Dasi'), cho = by('Chokhamela'), ahi = by('Ahilyabai Holkar');
  const inside = (kind, who, what, why) => told(kind, who, html`<p>${ph(what, why)}</p>`);
  return { pages: {
    '/lives/': () => page({ path: '/lives/', title: 'Lives', desc: 'Four people: a queen, a saint, a poet and a woman who wrote her own life.', crumb: [HOME],
      body: place(html`${arrive({ sort: 'Person by person', name: 'Lives', lede: 'Four people, in alphabetical order.' })}
<ul class="list">
<li id="ahilyabai-holkar"><span class="own">${t(ahi.names_own.mr, 'mr')}</span><h2>Ahilyabai Holkar</h2>${onRecord(ahi)}${dates(ahi)}<p>${ph('a page of her own', 'this prototype gives a full page to three people; her record stands here whole')}</p></li>
<li><span class="own">${t(cho.names_own.mr, 'mr')}</span><h2><a href="/lives/chokhamela/">Chokhamela</a></h2><p>A saint from Maharashtra.</p></li>
<li><span class="own">${t(mee.names_own.hi, 'hi')}</span><h2><a href="/lives/meera/">Meera, or Mirabai</a></h2><p>A poet of the 16th century, devoted to Krishna.</p></li>
<li><span class="own">${t('রাসসুন্দরী দেবী', 'bn')}</span><h2><a href="/lives/rassundari-devi/">Rassundari Devi</a></h2><p>A Bengali woman who wrote her own life.</p></li></ul>
<p>${ph('more lives: of potters, priests, singers, reformers and children, also from outside India', 'not harvested yet')}</p>${LEADS}`,
        [['By telling', '/tellings/', 'Tellings'], ['By tradition', '/traditions/', 'Traditions'], ['By place', '/web/', 'The web of places'], ['By season', '/round/', 'The round of the year']]) }),

    '/lives/meera/': () => page({ path: '/lives/meera/', title: 'Meera, or Mirabai', desc: 'A poet of the 16th century, devoted to Krishna. The sources give different years for her birth and death.', crumb: up,
      body: place(html`${arrive({ sort: 'A poet', own: [['hi', mee.names_own.hi]], name: 'Meera, or Mirabai', lede: 'A poet of the 16th century, devoted to Krishna.' })}
<section class="part"><h2>What the record says</h2>${onRecord(mee)}</section>
${part('Her songs', html`${inside('telling', 'Songs in her name', 'one song in its own language, with its edition, a translation and the singer', 'no edition with an open licence is harvested yet')}
${inside('finding', 'Scholars', 'which songs they hold to be hers, and on what grounds', 'not harvested yet')}`)}
${part('Her life, as it is told', inside('telling', 'Tellings of her life', 'the stories told about her, each with who tells it', 'not harvested yet'))}
${part('Dates and places', html`<p>The sources do not agree on her years. The museum does not choose.</p>${dates(mee)}`)}${LEADS}`,
        [['By tradition', '/traditions/warkari/', 'Warkari, who worship Krishna as Vitthala'], ['By telling', '/tellings/', 'Tellings'], ['By person', '/lives/rassundari-devi/', 'Rassundari Devi, who wrote her own life'], ['By place', '/web/', 'The web of places']]) }),

    '/lives/rassundari-devi/': () => page({ path: '/lives/rassundari-devi/', title: 'Rassundari Devi', desc: 'A Bengali woman of the 19th century who wrote her own life. Her words are still to come.', crumb: up,
      body: place(html`${arrive({ sort: 'A writer', own: [['bn', 'রাসসুন্দরী দেবী']], name: 'Rassundari Devi', lede: 'She wrote her own life, in Bengali.' })}
<section class="part"><h2>In her own words</h2>${told('telling', 'Rassundari Devi, about herself', html`<p>${ph('a page of her book in Bengali, from a named edition, with a translation and its translator', 'the book is not harvested yet, and her words are never written for her')}</p>`)}</section>
<section class="part"><h2>What the record says</h2>${onRecord(ras)}</section>
${part('Dates and places', html`<p>The two sources differ by a year. Wikipedia’s sentence gives about 1809 and 1899. Wikidata holds the years below.</p>${dates(ras)}`)}
${part('Her name', html`<p>Wikipedia’s sentence calls her Rashsundari Devi: ${t('রাসসুন্দরী দেবী', 'bn')}. Wikidata calls her ${ras.name_en}: ${t(ras.names_own.bn, 'bn')}. ${ph('which name she used herself', 'her book is not harvested yet')}</p>${wikidata(ras, 'Name')}`)}${LEADS}`,
        [['By tradition', '/traditions/gaudiya-vaishnavism/', 'Gaudiya Vaishnavism, also of Bengal'], ['By person', '/lives/meera/', 'Meera, a poet'], ['By telling', '/tellings/', 'Tellings'], ['By place', '/web/', 'The web of places']]) }),

    '/lives/chokhamela/': () => page({ path: '/lives/chokhamela/', title: 'Chokhamela', desc: 'A saint from Maharashtra. The page speaks of caste, and waits for a source from his own community.', crumb: up,
      body: place(html`${arrive({ sort: 'A saint', own: [['mr', cho.names_own.mr]], name: 'Chokhamela', lede: 'A saint from Maharashtra.' })}
<div class="warn" role="note"><b>This page speaks of caste</b>The record names the caste he belonged to and says how it was ranked in his time. Those are the record’s words. The page on <a href="/crossing/caste-and-untouchability/">caste and untouchability</a> gives the law.</div>
<section class="part"><h2>In the words of his own community</h2>${inside('held', 'Mahar and other Dalit voices', 'who Chokhamela is to them, in their own words', 'no source from his community is harvested yet')}</section>
<section class="part"><h2>What the record says</h2>${onRecord(cho)}</section>
${part('His poems', inside('telling', 'Poems in his name', 'one poem in Marathi, with its edition and a named translation', 'no edition with an open licence is harvested yet'))}
${part('Places and work', html`${dates(cho)}<p>${ph('the years of his birth and death', 'the record holds none; the sentence says 13th to 14th century')}</p>`)}${LEADS}`,
        [['By tradition', '/traditions/warkari/', 'Warkari, also of Maharashtra'], ['Another telling', '/crossing/caste-and-untouchability/', 'Caste and untouchability: the law, and the voices to come'], ['By person', '/lives/', 'Lives'], ['By place', '/web/#pandharpur', 'Pandharpur in the list of places']]) }),
  }, records: [
    { url: '/lives/#ahilyabai-holkar', title: 'Ahilyabai Holkar', kind: 'Person', desc: 'A queen', names: ['Ahalya Bai', 'Rajmata Ahilyabai Holkar', ahi.names_own.mr], own: [['mr', ahi.names_own.mr]] },
    { url: '/lives/chokhamela/', title: 'Chokhamela', kind: 'Person', desc: 'A saint from Maharashtra', names: [cho.names_own.mr], own: [['mr', cho.names_own.mr]] },
    { url: '/lives/meera/', title: 'Meera, or Mirabai', kind: 'Person', desc: 'A poet, 16th century', names: ['Meera', 'Meera bai', 'Mirabai', 'Sant Meerabai', mee.names_own.hi], own: [['hi', mee.names_own.hi]] },
    { url: '/lives/rassundari-devi/', title: 'Rassundari Devi', kind: 'Person', desc: 'She wrote her own life', names: ['Rassundari Dasi', 'Rashsundari Devi', ras.names_own.bn, 'রাসসুন্দরী দেবী'], own: [['bn', 'রাসসুন্দরী দেবী'], ['bn', ras.names_own.bn]] },
  ] };
}
