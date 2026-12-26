// Traditions: six of them by name, one in full (Bali), one whose membership is disputed (Lingayats), one thin page.
import { html, page, place, ph, told, t, figure } from '../chrome.mjs';
import { arrive, finder, tt, part, names, quote, onRecord, wikidata, HOME, LEADS } from '../words.mjs';

export default function (ctx) {
  const by = finder(ctx), up = [HOME, ['/traditions/', 'Traditions']];
  const bali = by('Balinese Hinduism'), gau = by('Gaudiya Vaishnavism'), lin = by('Lingayatism'), sha = by('Shaiva Siddhanta'), tri = by('Hinduism in Trinidad and Tobago'), war = by('Warkari');
  const inside = (who, what, why) => told('held', who, html`<p>${ph(what, why)}</p>`);
  const where = (r) => r.countries.length ? html`Country, as the record gives it: ${r.countries.join(', ')}.` : ph('where it lives', 'the record names no country');
  const LIST = () => [
    ['Bali', '/traditions/bali/', [['ban-Latn', bali.names_own.ban]], where(bali), ''],
    ['Gaudiya Vaishnavism', '/traditions/gaudiya-vaishnavism/', [['bn', gau.names_own.bn]], where(gau), 'A thin page: little is harvested.'],
    ['Lingayats', '/traditions/lingayats/', [['kn', lin.names_own.kn]], where(lin), 'Is this tradition a part of Hinduism? Lingayats and others answer differently.'],
    ['Shaiva Siddhanta', '/traditions/shaiva-siddhanta/', [['ta', sha.names_own.ta]], where(sha), ''],
    ['Trinidad and Tobago', '/traditions/trinidad-and-tobago/', [], where(tri), ''],
    ['Warkari', '/traditions/warkari/', [['mr', 'वारकरी']], where(war), ''],
  ];
  // make() runs when the page is written, so that each placeholder is counted on its own page.
  const P = (path, title, desc, make) => () => page({ path, title, desc, crumb: up, body: place(...make()) });

  return { pages: {
    '/traditions/': () => page({ path: '/traditions/', title: 'Traditions', desc: 'Six traditions in alphabetical order. None is the measure of the others.', crumb: [HOME],
      body: place(html`${arrive({ sort: 'Many centres', name: 'Traditions', lede: 'Six traditions, in the order of the English alphabet. The order says nothing about age, size or weight.' })}
<ul class="list">${LIST().map(([n, u, own, w, x]) => html`<li>${own.length ? html`<span class="own">${own.map(([l, s]) => t(s, l))}</span>` : ''}<h2><a href="${u}">${n}</a></h2><p>${w}${x ? html` ${x}` : ''}</p></li>`)}</ul>
<p>${ph('many more traditions: of villages, of Adivasi peoples, of women, of Nepal, Sri Lanka, Mauritius, Fiji, Guyana, Suriname and South Africa', 'not harvested yet; six stand here to show the pattern')}</p>
<p>Jainism and Sikhism are religions of their own. They are not in this list.</p>${LEADS}`,
        [['By place', '/web/', 'The web of places'], ['By telling', '/tellings/', 'Tellings'], ['By season', '/round/', 'The round of the year'], ['By person', '/lives/', 'Lives'], ['Walk the circuit', '/traditions/warkari/#circuit', 'The walk to Pandharpur']]) }),

    '/traditions/bali/': P('/traditions/bali/', 'Bali', 'The Hindu tradition of Bali: its names, a temple at a lake, and what is still missing.', () => [html`${arrive({ sort: 'A tradition of an island', own: [['ban-Latn', bali.names_own.ban]], name: 'Bali', lede: 'The Hindu tradition of Bali, in Indonesia.' })}
${figure(ctx.pictures.bali, { lazy: false })}
<section class="part"><h2>What the record says</h2>${onRecord(bali)}
<p class="note">The words about how this tradition arose are the encyclopaedia’s. Balinese Hindus may tell it differently, and their telling belongs beside it.</p></section>
${part('In the words of Balinese Hindus', html`${inside('Balinese Hindus, about themselves', 'what they hold, and how they name it', 'no source from inside is harvested yet')}
${told('telling', 'A telling from Bali', html`<p>${ph('a story as it is told or performed in Bali, with the teller’s name and village', 'not harvested yet')}</p>`)}`)}
${part('Names', names('The names that the sources give', [['ban', bali.names_own.ban, 'In Latin letters, as Wikidata gives it.'], ['ban', t('ᬳᬶᬦ᭄ᬤᬸᬩᬮᬶ', 'ban'), 'In Balinese script, as Wikipedia’s sentence gives it.'], ['id', bali.names_own.id, 'As Wikidata gives it. Wikipedia’s sentence gives “Hindu Bali or Agama Hindu Dharma”.']], wikidata(bali)))}
${part('A temple on the lake', html`<p>The picture shows Pura Ulun Danu Beratan, as its maker names it.</p><p>${ph('who keeps this temple, who prays there and at what times', 'the picture’s page is the only source on file, and it does not say')}</p>`)}
${part('The year in Bali', html`<p>${ph('the calendars of Bali and their festivals', 'no Balinese calendar is harvested yet')}</p>`)}
${LEADS}`,
      [['By place', '/web/', 'The web of places, where Bali has no point yet'], ['By season', '/round/', 'The round of the year'], ['By telling', '/things/#cleveland-114251', 'Pages from a Ramayana, Java'], ['By tradition', '/traditions/trinidad-and-tobago/', 'Another island: Trinidad'], ['Another telling', '/shared/angkor/', 'Angkor, told by two museums']]]),

    '/traditions/gaudiya-vaishnavism/': P('/traditions/gaudiya-vaishnavism/', 'Gaudiya Vaishnavism', 'A thin page: a name, one sentence, and what is missing.', () => [html`${arrive({ sort: 'A tradition of Bengal', own: [['bn', gau.names_own.bn]], name: 'Gaudiya Vaishnavism', lede: 'This page is thin. One record is harvested, and nothing more is made up.' })}
${onRecord(gau, { latin: { 'Gauḍīya Vaiṣṇavasampradāyaḥ': 'sa-Latn', 'Gauḍa': 'sa-Latn' } })}
${inside('Gaudiya Vaishnavas, about themselves', 'what they hold, and how they sing and pray', 'no source from inside is harvested yet')}
<p>${ph('the name in Sanskrit script', 'the record has none; the sentence gives it in Latin letters only')}</p>${wikidata(gau, 'Name')}${LEADS}`,
      [['By person', '/lives/rassundari-devi/', 'Rassundari Devi, who wrote in Bengali'], ['By tradition', '/traditions/warkari/', 'Warkari, who worship Krishna as Vitthala'], ['By place', '/web/', 'The web of places'], ['By telling', '/tellings/', 'Tellings']]]),

    '/traditions/lingayats/': P('/traditions/lingayats/', 'Lingayats', 'Is this tradition a part of Hinduism? Lingayats and others answer differently. No verdict is given.', () => [html`${arrive({ sort: 'A tradition whose membership is disputed', own: [['kn', lin.names_own.kn]], name: 'Lingayats' })}
<section class="part"><h2>Is this tradition a part of Hinduism?</h2><p class="lede">Lingayats and others answer differently. The museum gives the answers and names who gives them. It gives no verdict.</p>
${inside('Lingayats, about themselves', 'who they are, in their own words, from more than one Lingayat voice', 'no source from inside is harvested yet')}
${told('view', 'Many Lingayats', html`<p>They call their tradition a religion of its own, and not a part of Hinduism.</p>${ph('a statement by Lingayats, with its author and date', 'our file only notes that this view is held')}${src2('The note in this museum’s own harvest file')}`)}
${told('view', 'English Wikipedia, word for word: one view among others', html`${quote(lin)}<p class="note">This opening takes one side of the question above. It stands here as a view and not as the answer.</p>`)}
${told('view', 'Those who count Lingayats among Hindus', html`<p>${ph('their words, with names and dates, whether they are Lingayats or not', 'not harvested yet')}</p>`)}
${told('record', 'Courts, commissions and censuses', html`<p>${ph('what the state has decided or declined to decide, with dates', 'no such document is harvested yet')}</p>`)}</section>
${part('Practice', html`<p>${ph('the personal linga and its worship, told by people who carry one', 'the only sentence on file is the encyclopaedia’s, quoted above')}</p>`)}
${wikidata(lin, 'Name in Kannada')}${LEADS}`,
      [['By tradition', '/traditions/', 'Six traditions, by name'], ['By place', '/web/', 'The web of places'], ['Another telling', '/crossing/', 'Hard crossings: where voices differ'], ['By person', '/lives/', 'Lives']]]),

    '/traditions/shaiva-siddhanta/': P('/traditions/shaiva-siddhanta/', 'Shaiva Siddhanta', 'A Shaiva tradition of South India and Sri Lanka that draws on Tamil hymns.', () => [html`${arrive({ sort: 'A tradition of South India and Sri Lanka', own: [['ta', sha.names_own.ta], ['sa', 'शैवसिद्धान्त']], name: 'Shaiva Siddhanta', lede: 'Its name in Tamil, and in Sanskrit.' })}
<section class="part"><h2>What the record says</h2>${onRecord(sha, { latin: { 'Śaiva-siddhānta': 'sa-Latn', 'Caiva cittāntam': 'ta-Latn' } })}</section>
${part('A hymn to begin with', html`<p>The hymns of Sambandar are in Tamil. <a href="/tellings/tevaram-1-1/">Tevaram 1.1</a> stands in this prototype with its first three verses.</p><p>${ph('which hymns are sung in which temples, and by whom', 'not harvested yet')}</p>`)}
${part('In the words of its teachers and families', html`${inside('Teachers and lay people of the tradition', 'what they hold about the soul, grace and Shiva', 'no source from inside is harvested yet')}
${inside('Tamil Shaivas of Sri Lanka', 'their temples and their teachers', 'no source from inside is harvested yet')}`)}
${wikidata(sha, 'Name in Tamil')}<p class="note">The Sanskrit name is taken from Wikipedia’s sentence. Wikidata has none.</p>${LEADS}`,
      [['By telling', '/tellings/tevaram-1-1/', 'Tevaram 1.1, a hymn at Sirkazhi'], ['By season', '/round/pongal/', 'Pongal, a festival of Tamils'], ['By place', '/web/#kanchipuram', 'Kanchipuram on the web of places'], ['By tradition', '/traditions/lingayats/', 'Lingayats']]]),

    '/traditions/trinidad-and-tobago/': P('/traditions/trinidad-and-tobago/', 'Trinidad and Tobago', 'Hindu life in Trinidad and Tobago since 1845, as the record gives it, and the voices that are missing.', () => [html`${arrive({ sort: 'A tradition across an ocean', name: 'Trinidad and Tobago', lede: '1845 is the year that the record gives for the first arrival.' })}
<p>${ph('its names in Bhojpuri and in Fiji Hindi', 'the harvest looked for them and found none')}</p>
<section class="part"><h2>What the record says</h2>${onRecord(tri)}</section>
${part('The word “indentured”', html`<p>The record calls the people who came “indentured laborers”. It does not say what this meant to them.</p>
${told('view', 'The indentured, in their own words', html`<p>${ph('letters, petitions, songs and testimony of the women and men who came', 'not harvested yet')}</p>`)}
${told('record', 'Ship lists and contracts', html`<p>${ph('names, ages, villages, terms and wages', 'not harvested yet')}</p>`)}`)}
${part('Hindu life there now', inside('Hindus of Trinidad and Tobago', 'their temples, songs and festivals, in their own words', 'no source from inside is harvested yet'))}
${LEADS}`,
      [['By place', '/web/', 'The web of places, where Trinidad has no point yet'], ['By tradition', '/traditions/bali/', 'Another island: Bali'], ['By season', '/round/', 'The round of the year'], ['By telling', '/tellings/', 'Tellings']]]),

    '/traditions/warkari/': P('/traditions/warkari/', 'Warkari', 'The one who performs the Vari: a tradition of Maharashtra and its walk.', () => [html`${arrive({ sort: 'A tradition of Maharashtra', own: [['mr', 'वारकरी']], name: 'Warkari', lede: 'The one who performs the Vari.' })}
<section class="part"><h2>What the record says</h2>${onRecord(war, { deva: 'mr' })}<p class="note">The name in Marathi is the one in this sentence. Wikidata’s Marathi label names the pilgrimage and not the tradition, so it is left out.</p></section>
<section class="part" id="circuit"><h2>Walk the circuit</h2><p>The walk to Pandharpur begins here.</p>
<ol class="list">${[['Setting out', 'where the walk begins, and on which day'], ['On the road', 'the stages, their order and their distances'], ['Who walks', 'the groups, the singers and the people who feed them, in their own words'], ['Pandharpur', 'what is done on arrival']].map(([h, w]) => html`<li><h3>${h}</h3><p>${ph(w, 'no source for the route is harvested yet, and a route is never drawn from memory')}</p></li>`)}</ol></section>
${part('In the words of Warkaris', inside('Women and men who walk', 'why they walk, and what they sing', 'no source from inside is harvested yet'))}
${LEADS}`,
      [['By person', '/lives/chokhamela/', 'Chokhamela, also from Maharashtra'], ['By place', '/web/#pandharpur', 'Pandharpur in the list of places'], ['By season', '/round/', 'The round of the year'], ['Walk the circuit', '#circuit', 'The walk, stage by stage'], ['By person', '/lives/meera/', 'Meera, devoted to Krishna']]]),
  }, records: [
    { url: '/traditions/bali/', title: 'Bali', kind: 'Tradition', desc: 'The Hindu tradition of Bali, Indonesia', names: ['Balinese Hinduism', bali.names_own.ban, bali.names_own.id, 'ᬳᬶᬦ᭄ᬤᬸᬩᬮᬶ', 'Hindu Bali', 'Agama Hindu Dharma'], own: [['ban-Latn', bali.names_own.ban], ['ban', 'ᬳᬶᬦ᭄ᬤᬸᬩᬮᬶ'], ['id', bali.names_own.id]] },
    { url: '/traditions/gaudiya-vaishnavism/', title: 'Gaudiya Vaishnavism', kind: 'Tradition', desc: 'A thin page', names: ['Chaitanya Vaishnavism', 'Gauḍīya Vaiṣṇavasampradāyaḥ', gau.names_own.bn], own: [['bn', gau.names_own.bn], ['sa-Latn', 'Gauḍīya Vaiṣṇavasampradāyaḥ']] },
    { url: '/traditions/lingayats/', title: 'Lingayats', kind: 'Tradition', desc: 'Is it a part of Hinduism? Lingayats and others answer differently', names: ['Lingayatism', lin.names_own.kn], own: [['kn', lin.names_own.kn]] },
    { url: '/traditions/shaiva-siddhanta/', title: 'Shaiva Siddhanta', kind: 'Tradition', desc: 'South India and Sri Lanka', names: [sha.names_own.ta, 'शैवसिद्धान्त', 'Śaiva-siddhānta', 'Caiva cittāntam'], own: [['ta', sha.names_own.ta], ['ta-Latn', 'Caiva cittāntam'], ['sa', 'शैवसिद्धान्त'], ['sa-Latn', 'Śaiva-siddhānta']] },
    { url: '/traditions/trinidad-and-tobago/', title: 'Trinidad and Tobago', kind: 'Tradition', desc: 'Since 1845, as the record gives it', names: ['Hinduism in Trinidad and Tobago', 'Trinidad'] },
    { url: '/traditions/warkari/', title: 'Warkari', kind: 'Tradition', desc: 'Maharashtra', names: ['Vārkari', 'Varkari', 'Varkaris', 'वारकरी'], own: [['mr', 'वारकरी'], ['mr-Latn', 'Vārkari']] },
  ] };
}
const src2 = (title) => html`<cite class="src" data-unchecked>${title}</cite>`;
