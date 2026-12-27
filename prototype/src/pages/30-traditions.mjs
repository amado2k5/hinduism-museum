// Traditions: five by name, one in full (Bali), one thin page; and Lingayats, whose place is disputed, in a list of their own.
import { html, page, place, ph, told, t, src, figure } from '../chrome.mjs';
import { arrive, finder, tt, part, names, quote, onRecord, wikidata, HOME, LEADS } from '../words.mjs';

export default function (ctx) {
  const by = finder(ctx), up = [HOME, ['/traditions/', 'Traditions']];
  const bali = by('Balinese Hinduism'), gau = by('Gaudiya Vaishnavism'), lin = by('Lingayatism'), sha = by('Shaiva Siddhanta'), tri = by('Hinduism in Trinidad and Tobago'), war = by('Warkari');
  const inside = (who, what, why) => told('held', who, html`<p>${ph(what, why)}</p>`);
  const where = (r) => r.countries.length ? html`Country, as Wikidata gives it: ${r.countries.join(', ')}.` : ph('where it lives', 'Wikidata names no country');
  const own = (title, by, where) => src({ title, by, where, licence: 'told in our own words', checked: false });
  const mysore = () => own('Centre rejects separate religion tag for Lingayats', 'Star of Mysore, 10 December 2018', 'https://starofmysore.com/centre-rejects-separate-religion-tag-for-lingayats/');
  const wari = () => own('The Practice of Pilgrimage: The Pandharpur Wari and Marathi Sant Kavis', 'Sahapedia', 'https://www.sahapedia.org/practice-pilgrimage-pandharpur-wari-and-marathi-sant-kavis');
  const pen = () => own('Selected Poems by Four Saints, notes of the translator', 'Chandrakant Kaluram Mhatre, English PEN', 'https://www.englishpen.org/wp-content/uploads/2026/04/Selected-Poems-by-Four-Saints-tr.-Chandrakant-Mhatre.pdf');
  const LIST = () => [
    ['Bali', '/traditions/bali/', [['ban-Latn', bali.names_own.ban]], where(bali), ''],
    ['Gaudiya Vaishnavism', '/traditions/gaudiya-vaishnavism/', [['bn', gau.names_own.bn]], where(gau), 'A short page so far.'],
    ['Shaiva Siddhanta', '/traditions/shaiva-siddhanta/', [['ta', sha.names_own.ta]], where(sha), ''],
    ['Trinidad and Tobago', '/traditions/trinidad-and-tobago/', [], where(tri), ''],
    ['Warkari', '/traditions/warkari/', [['mr', 'वारकरी']], where(war), ''],
  ];
  // make() runs when the page is written, so that each placeholder is counted on its own page.
  const P = (path, title, desc, make) => () => page({ path, title, desc, crumb: up, body: place(...make()) });

  return { pages: {
    '/traditions/': () => page({ path: '/traditions/', title: 'Traditions', desc: 'Five traditions in alphabetical order, and one whose place is disputed. None is the measure of the others.', crumb: [HOME],
      body: place(html`${arrive({ sort: 'Many centres', name: 'Traditions', lede: 'Five traditions, in the order of the English alphabet. The order says nothing about age, size or weight.' })}
<ul class="list">${LIST().map(([n, u, own, w, x]) => html`<li>${own.length ? html`<span class="own">${own.map(([l, s]) => t(s, l))}</span>` : ''}<h2><a href="${u}">${n}</a></h2><p>${w}${x ? html` ${x}` : ''}</p></li>`)}</ul>
<p>${ph('many more traditions: of villages, of women, of Nepal, Sri Lanka, Mauritius, Fiji, Guyana, Suriname and South Africa', 'a few stand here to show the pattern')}</p>
<h2>Traditions whose place is disputed</h2>
<ul class="list"><li><span class="own">${t(lin.names_own.kn, 'kn')}</span><h3><a href="/traditions/lingayats/">Lingayats</a></h3><p>${where(lin)} Many Lingayats call theirs a religion of its own. Others count it among the Hindu traditions. The museum takes no side.</p></li></ul>
<p>Jainism and Sikhism are religions of their own. They are not in this list.</p>
<p>Many Adivasi people follow religions of their own too, and ask to be counted so. In November 2020 the assembly of the Indian state of Jharkhand asked that the census give one of them, Sarna, a place of its own. People who follow Sarna have asked for this for decades.</p>${own('Jharkhand Assembly passes resolution for separate identity code for tribals', 'Down To Earth, 11 November 2020', 'https://www.downtoearth.org.in/governance/jharkhand-assembly-passes-resolution-for-separate-identity-code-for-tribals-74189')}${own('On the resolution of the Jharkhand Assembly', 'University of Sussex', 'https://www.sussex.ac.uk/broadcast/read/54270')}<p>${ph('Adivasi people on their own religions, in their own words', 'we have no source from inside yet')}</p>${LEADS}`,
        [['By place', '/web/', 'The web of places'], ['By telling', '/tellings/', 'Tellings'], ['By season', '/round/', 'The round of the year'], ['By person', '/lives/', 'Lives'], ['Walk the circuit', '/traditions/warkari/#circuit', 'The walk to Pandharpur']]) }),

    '/traditions/bali/': P('/traditions/bali/', 'Bali', 'The Hindu tradition of Bali: its names, a temple at a lake, and what is still missing.', () => [html`${arrive({ sort: 'A tradition of an island', own: [['ban-Latn', bali.names_own.ban]], name: 'Bali', lede: 'The Hindu tradition of Bali, in Indonesia.' })}
${figure(ctx.pictures.bali, { lazy: false })}
<section class="part"><h2>What Wikipedia says</h2>${onRecord(bali)}
<p class="note">The words about how this tradition arose are the encyclopaedia’s. Balinese Hindus may tell it differently, and their telling belongs beside it.</p></section>
${part('In the words of Balinese Hindus', html`${inside('Balinese Hindus, about themselves', 'what they hold, and how they name it', 'we have no source from inside yet')}
${told('telling', 'A telling from Bali', html`<p>${ph('a story as it is told or performed in Bali, with the teller’s name and village', 'we have no source yet')}</p>`)}`)}
${part('Names', names('The names that the sources give', [['ban', bali.names_own.ban, 'In Latin letters, as Wikidata gives it.'], ['ban', t('ᬳᬶᬦ᭄ᬤᬸᬩᬮᬶ', 'ban'), 'In Balinese script, as Wikipedia’s sentence gives it.'], ['id', bali.names_own.id, 'As Wikidata gives it. Wikipedia’s sentence gives “Hindu Bali or Agama Hindu Dharma”.']], wikidata(bali)))}
${part('A temple on the lake', html`<p>The picture shows Pura Ulun Danu Beratan, as its maker names it.</p><p>${ph('who keeps this temple, who prays there and at what times', 'the picture’s page is the only source on file, and it does not say')}</p>`)}
${part('The year in Bali', html`<p>${ph('the calendars of Bali and their festivals', 'we have no Balinese calendar yet')}</p>`)}
${LEADS}`,
      [['By place', '/web/', 'The web of places, where Bali has no point yet'], ['By season', '/round/', 'The round of the year'], ['By telling', '/things/#cleveland-114251', 'Pages from a Ramayana, Java'], ['By tradition', '/traditions/trinidad-and-tobago/', 'Another island: Trinidad'], ['Another telling', '/shared/angkor/', 'Angkor, told by two museums']]]),

    '/traditions/gaudiya-vaishnavism/': P('/traditions/gaudiya-vaishnavism/', 'Gaudiya Vaishnavism', 'A thin page: a name, one sentence, and what is missing.', () => [html`${arrive({ sort: 'A tradition of Bengal', own: [['bn', gau.names_own.bn]], name: 'Gaudiya Vaishnavism', lede: 'This page is thin. We have one short text so far.' })}
${onRecord(gau, { latin: { 'Gauḍīya Vaiṣṇavasampradāyaḥ': 'sa-Latn', 'Gauḍa': 'sa-Latn' } })}
${inside('Gaudiya Vaishnavas, about themselves', 'what they hold, and how they sing and pray', 'we have no source from inside yet')}
<p>${ph('the name in Sanskrit script', 'Wikidata has none; the sentence gives it in Latin letters only')}</p>${wikidata(gau, 'Name')}${LEADS}`,
      [['By person', '/lives/rassundari-devi/', 'Rassundari Devi, who wrote in Bengali'], ['By tradition', '/traditions/warkari/', 'Warkari, who worship Krishna as Vitthala'], ['By place', '/web/', 'The web of places'], ['By telling', '/tellings/', 'Tellings']]]),

    '/traditions/lingayats/': P('/traditions/lingayats/', 'Lingayats', 'Many Lingayats call theirs a religion of its own. Who says what, with dates. No verdict is given.', () => [html`${arrive({ sort: 'Basava, Akka Mahadevi and poems in Kannada', own: [['kn', lin.names_own.kn]], name: 'Lingayats' })}
<p class="lede">Many Lingayats call theirs a religion of its own. Others count it among the Hindu traditions.</p>
<p>The museum takes no side. So Lingayats do not stand in its list of Hindu traditions, but in <a href="/traditions/">a short list of their own</a>.</p>
<section class="part"><h2>Basava and the vachanas</h2>
${told('finding', 'Varsha Nair, for Sahapedia', html`<p>In the 12th century many people gathered around the poet and saint Basava, also called Basavanna. They were called sharanas. In the city of Kalyana he set up a hall where they met and talked.</p>
<p>Their poems are the vachanas: free poems in Kannada. Akka Mahadevi was one of the women among the poets. Others were a ferryman, a washerman and a basket maker. Many poems speak against the ranking of people.</p>${own('The Vachanas of Akkamahadevi', 'Varsha Nair, Sahapedia', 'https://www.sahapedia.org/the-vachanas-of-akkamahadevi-0')}`)}
<p>${ph('a vachana of Basava and one of Akka Mahadevi, in Kannada, each with its edition and a named translator', 'we have no edition that anyone may use yet')}</p></section>
<section class="part"><h2>A religion of its own?</h2><p>Lingayats and others answer differently. The museum says who gives which answer. It gives no verdict.</p>
${inside('Lingayats, about themselves', 'who they are, in their own words, from more than one Lingayat voice', 'we have no source from inside yet')}
${told('view', 'A national meeting of Lingayats, New Delhi, December 2018', html`<p>Led by the teacher Maate Mahadevi, the meeting said again that theirs is a religion of its own.</p>${mysore()}`)}
${told('record', 'The government of Karnataka, 19 March 2018', html`<p>After the report of a committee of experts, it asked the central government to recognise Lingayats and Veerashaiva-Lingayats as a religious minority.</p>${mysore()}`)}
${told('record', 'The central government of India, November 2018', html`<p>It refused. It said that Lingayats are a part of Hinduism, and that Lingayats from the Scheduled Castes would lose their legal protection.</p>${mysore()}`)}
${told('view', 'English Wikipedia, word for word: one view among others', html`${quote(lin)}<p class="note">This opening takes one side. It stands here as a view and not as the answer.</p>`)}
${told('view', 'Those who count Lingayats among Hindus', html`<p>${ph('their words, with names and dates, whether they are Lingayats or not', 'we have no source yet')}</p>`)}
<p>${ph('what has been decided since 2018, by a court or a census', 'we have no newer source yet')}</p></section>
${part('Practice', html`<p>${ph('the personal linga and its worship, told by people who carry one', 'the only sentence on file is the encyclopaedia’s, quoted above')}</p>`)}
${wikidata(lin, 'Name in Kannada')}${LEADS}`,
      [['By tradition', '/traditions/', 'Traditions, by name'], ['By place', '/web/', 'The web of places'], ['Another telling', '/crossing/', 'Painful histories: where voices differ'], ['By person', '/lives/', 'Lives']]]),

    '/traditions/shaiva-siddhanta/': P('/traditions/shaiva-siddhanta/', 'Shaiva Siddhanta', 'A Shaiva tradition of South India and Sri Lanka that draws on Tamil hymns.', () => [html`${arrive({ sort: 'A tradition of South India and Sri Lanka', own: [['ta', sha.names_own.ta], ['sa', 'शैवसिद्धान्त']], name: 'Shaiva Siddhanta', lede: 'Its name in Tamil, and in Sanskrit.' })}
<section class="part"><h2>What Wikipedia says</h2>${onRecord(sha, { latin: { 'Śaiva-siddhānta': 'sa-Latn', 'Caiva cittāntam': 'ta-Latn' } })}</section>
${part('A hymn to begin with', html`<p>The hymns of Sambandar are in Tamil. <a href="/tellings/tevaram-1-1/">Tevaram 1.1</a> stands in this prototype with its first three verses.</p><p>${ph('which hymns are sung in which temples, and by whom', 'we have no source yet')}</p>`)}
${part('In the words of its teachers and families', html`${inside('Teachers and lay people of the tradition', 'what they hold about the soul, grace and Shiva', 'we have no source from inside yet')}
${inside('Tamil Shaivas of Sri Lanka', 'their temples and their teachers', 'we have no source from inside yet')}`)}
${wikidata(sha, 'Name in Tamil')}<p class="note">The Sanskrit name is taken from Wikipedia’s sentence. Wikidata has none.</p>${LEADS}`,
      [['By telling', '/tellings/tevaram-1-1/', 'Tevaram 1.1, a hymn at Sirkazhi'], ['By season', '/round/pongal/', 'Pongal, a festival of Tamils'], ['By place', '/web/#kanchipuram', 'Kanchipuram on the web of places'], ['By tradition', '/traditions/lingayats/', 'Lingayats']]]),

    '/traditions/trinidad-and-tobago/': P('/traditions/trinidad-and-tobago/', 'Trinidad and Tobago', 'Hindu life in Trinidad and Tobago since 1845: Phagwa, and the voices that are missing.', () => [html`${arrive({ sort: 'A tradition across an ocean', name: 'Trinidad and Tobago', lede: 'In 1845 the first Indian labourers arrived. Most of them were Hindus.' })}
<p>${ph('its name in Bhojpuri', 'we looked for it and found none')}</p>
<section class="part"><h2>What Wikipedia says</h2>${onRecord(tri)}</section>
${part('The word “indentured”', html`<p>The sentence above calls the people who came “indentured laborers”. It does not say what this meant to them.</p>
${told('witness', 'The indentured, in their own words', html`<p>${ph('letters, petitions, songs and testimony of the women and men who came', 'we have no source yet')}</p>`)}
${told('record', 'Ship lists and contracts', html`<p>${ph('names, ages, villages, terms and wages', 'we have no source yet')}</p>`)}`)}
${part('Hindu life there now', html`${told('held', 'Navin Omadath Maharaj, head of the Pundits Parishad of the Sanatan Dharma Maha Sabha, 2025', html`<p>Phagwa is one of the most joyful festivals. People throw coloured powder and water, and sing songs called chowtaal. The mandirs, the temples, keep the festival alive and teach what it means.</p>${own('Phagwa is Color, Vibes and Unity', 'Hindu Press International, 16 March 2025, from Newsday', 'https://www.hinduismtoday.com/hpi/2025/03/16/phagwa-is-color-vibes-and-unity/')}`)}
<ul>${[['Ramleela, the story of Rama played in the open air', 'we have only a short press report'], ['the mandirs, by name, and who built them', 'we have no source yet'], ['the organisations, the Sanatan Dharma Maha Sabha among them, each in its own words', 'we have no source from inside yet'], ['Phagwa, told by the people who sing chowtaal', 'we have no source from inside yet']].map(([w, y]) => html`<li>${ph(w, y)}</li>`)}</ul>`)}
${LEADS}`,
      [['By place', '/web/', 'The web of places, where Trinidad has no point yet'], ['By tradition', '/traditions/bali/', 'Another island: Bali'], ['By season', '/round/', 'The round of the year'], ['By telling', '/tellings/', 'Tellings']]]),

    '/traditions/warkari/': P('/traditions/warkari/', 'Warkari', 'The one who performs the Vari: a tradition of Maharashtra and its walk.', () => [html`${arrive({ sort: 'A tradition of Maharashtra', own: [['mr', 'वारकरी']], name: 'Warkari', lede: 'The one who performs the Vari.' })}
<section class="part"><h2>What Wikipedia says</h2>${onRecord(war, { deva: 'mr' })}<p class="note">The name in Marathi is the one in this sentence. Wikidata’s Marathi label names the pilgrimage and not the tradition, so it is left out.</p></section>
<section class="part" id="circuit"><h2>Walk the circuit</h2><p>The walk to Pandharpur begins here.</p>
<ol class="list">${[['Setting out', 'where the walk begins, and on which day'], ['On the road', 'the stages, their order and their distances'], ['Who walks', 'the groups, the singers and the people who feed them, in their own words'], ['Pandharpur', 'what is done on arrival']].map(([h, w]) => html`<li><h3>${h}</h3><p>${ph(w, 'we have no source for the route yet, and we do not draw one from memory')}</p></li>`)}</ol></section>
${part('Saints of the Warkaris', html`${told('finding', 'Sahapedia', html`<p>Warkaris sing the poems of many saints. Tukaram called himself a Shudra. <a href="/lives/chokhamela/">Chokhamela</a> was a Mahar, from a caste that others called untouchable. Muktabai and Janabai were women.</p>${wari()}`)}
${told('finding', 'Chandrakant Kaluram Mhatre, translator', html`<p>Chokhamela and Soyarabai were never allowed into the temple at Pandharpur. They stood at its outermost door.</p>${pen()}`)}`)}
${part('In the words of Warkaris', inside('Women and men who walk', 'why they walk, and what they sing', 'we have no source from inside yet'))}
${LEADS}`,
      [['By person', '/lives/chokhamela/', 'Chokhamela, a saint of the Warkaris'], ['By place', '/web/#pandharpur', 'Pandharpur in the list of places'], ['By season', '/round/', 'The round of the year'], ['Walk the circuit', '#circuit', 'The walk, stage by stage'], ['By person', '/lives/meera/', 'Meera, devoted to Krishna']]]),
  }, records: [
    { url: '/traditions/bali/', title: 'Bali', kind: 'Tradition', desc: 'The Hindu tradition of Bali, Indonesia', names: ['Balinese Hinduism', bali.names_own.ban, bali.names_own.id, 'ᬳᬶᬦ᭄ᬤᬸᬩᬮᬶ', 'Hindu Bali', 'Agama Hindu Dharma'], own: [['ban-Latn', bali.names_own.ban], ['ban', 'ᬳᬶᬦ᭄ᬤᬸᬩᬮᬶ'], ['id', bali.names_own.id]] },
    { url: '/traditions/gaudiya-vaishnavism/', title: 'Gaudiya Vaishnavism', kind: 'Tradition', desc: 'A thin page', names: ['Chaitanya Vaishnavism', 'Gauḍīya Vaiṣṇavasampradāyaḥ', gau.names_own.bn], own: [['bn', gau.names_own.bn], ['sa-Latn', 'Gauḍīya Vaiṣṇavasampradāyaḥ']] },
    { url: '/traditions/lingayats/', title: 'Lingayats', kind: 'Tradition', desc: 'Many call theirs a religion of its own', names: ['Lingayatism', 'Veerashaiva', 'Basava', 'Basavanna', 'Akka Mahadevi', 'vachana', lin.names_own.kn], own: [['kn', lin.names_own.kn]] },
    { url: '/traditions/shaiva-siddhanta/', title: 'Shaiva Siddhanta', kind: 'Tradition', desc: 'South India and Sri Lanka', names: [sha.names_own.ta, 'शैवसिद्धान्त', 'Śaiva-siddhānta', 'Caiva cittāntam'], own: [['ta', sha.names_own.ta], ['ta-Latn', 'Caiva cittāntam'], ['sa', 'शैवसिद्धान्त'], ['sa-Latn', 'Śaiva-siddhānta']] },
    { url: '/traditions/trinidad-and-tobago/', title: 'Trinidad and Tobago', kind: 'Tradition', desc: 'Since 1845', names: ['Hinduism in Trinidad and Tobago', 'Trinidad', 'Phagwa', 'chowtaal', 'Ramleela', 'mandir', 'Sanatan Dharma Maha Sabha'] },
    { url: '/traditions/warkari/', title: 'Warkari', kind: 'Tradition', desc: 'Maharashtra', names: ['Vārkari', 'Varkari', 'Varkaris', 'वारकरी', 'Vari', 'Wari', 'Tukaram', 'Muktabai', 'Janabai', 'Soyarabai', 'Vitthal'], own: [['mr', 'वारकरी'], ['mr-Latn', 'Vārkari']] },
  ] };
}
const src2 = (title) => html`<cite class="src" data-unchecked>${title}</cite>`;
