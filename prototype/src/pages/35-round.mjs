// The round of the year: the frame of the lunar month, the calendars, and one festival in full (Pongal).
import { html, page, place, ph, told, src, t, figure } from '../chrome.mjs';
import { arrive, finder, part, names, onRecord, wikidata, HOME, LEADS } from '../words.mjs';

export default function (ctx) {
  const pon = finder(ctx)('Pongal'), snd = ctx.content('sounds').find((s) => s.id === 'kerala-temple-music');
  const row = (label, cls) => html`<div class="${cls}"><p id="half-${cls}" class="sort">${label}</p><ol aria-labelledby="half-${cls}">${[...Array(15)].map((_, i) => html`<li>${i + 1}</li>`)}</ol></div>`;
  const cals = JSON.stringify({ gregorian: 'Gregorian calendar', indian: 'Indian national calendar' });
  return { pages: {
    '/round/': () => page({ path: '/round/', title: 'The round of the year', desc: 'The frame of a lunar month, one day in two civil calendars, a festival, and a sound.', crumb: [HOME],
      body: place(html`${arrive({ sort: 'Season by season', name: 'The round of the year', lede: 'There are many regional calendars, and no single one for all Hindus.' })}
${part('Festivals', html`<ul class="list"><li><span class="own">${t(pon.names_own.ta, 'ta')}</span><h3><a href="/round/pongal/">Pongal</a></h3><p>A harvest festival of Tamils.</p></li>
<li><h3>The rest of the round</h3><p>${ph('the festivals of each region, month by month, told by those who keep them', 'one festival is harvested so far')}</p></li></ul>`)}
${part('A month, in two halves', html`<div class="halves">${row('The bright half', 'bright')}${row('The dark half', 'dark')}</div>
<p>The bright half runs from the new moon to the full moon, and the dark half from the full moon to the new moon. The days are counted within each half. This drawing begins with the bright half, as most calendars of southern India do. In northern India the month mostly begins with the dark half.</p><p>${src({ title: '“Tithi”, Koyomi Wiki (in Japanese)', by: 'National Astronomical Observatory of Japan', where: 'https://eco.mtk.nao.ac.jp/koyomi/wiki/A5A4A5F3A5C9CEF12FTithi.html', licence: 'told in our own words', checked: false })}</p><p>${ph('the names of the days and months in each region, and which day it is today', 'no regional calendar is harvested yet')}</p>`)}
${part('Your day in two civil calendars', html`<div class="cals-frame" data-ui="calendars" data-locale="en-GB" data-as="dl" data-cals="gregorian,indian" data-names="${cals}" data-say-none="this browser cannot compute it"><p>With scripts, this place shows the day on your own device in two calendars.</p></div>
<p>The Indian national calendar is the reformed civil calendar. Your browser holds its rules and computes the date. <b>It is not a festival calendar.</b> It does not say when a festival falls, and nobody has compared the result with a printed calendar.</p>
<p>${ph('the calendars by which festivals are fixed: Tamil, Bengali, Malayalam, Nepali, Balinese and others', 'none is harvested, and no festival date is computed here')}</p>`)}
${part('A light', figure(ctx.pictures.lamp))}
${part('Sound', html`<figure class="sound" data-ui="sound"><audio controls preload="none" src="/pictures/${snd.file}"></audio><p data-sound-away hidden>The sound is away just now. What we know about it stands below.</p>
<figcaption><b>${snd.title.replace(/\.ogg$/, '')}</b> · Recording: ${snd.by}, ${snd.licence} · ${snd.seconds} seconds · The title is the maker’s. Our file describes it as ${snd.about}.</figcaption></figure>
<p><b>Nobody has listened to this recording for the museum yet.</b> The players are not named on its page. ${ph('the names of the players, the temple and the words of people who hear this music there', 'the recording’s page does not give them')}</p>${src({ title: 'Wikimedia Commons', by: snd.by, where: snd.source, licence: snd.licence, checked: false })}`)}`,
        [['By season', '/round/pongal/', 'Pongal'], ['By tradition', '/traditions/', 'Traditions'], ['By place', '/web/', 'The web of places'], ['By telling', '/tellings/', 'Tellings'], ['Walk the circuit', '/traditions/warkari/#circuit', 'The walk to Pandharpur']]) }),

    '/round/pongal/': () => page({ path: '/round/pongal/', title: 'Pongal', desc: 'A harvest festival of Tamils: its names in five languages, its four days by name, and a kolam.', crumb: [HOME, ['/round/', 'The round of the year']],
      body: place(html`${arrive({ sort: 'A festival', own: [['ta', pon.names_own.ta]], name: 'Pongal', lede: 'A harvest festival of Tamils.' })}
${figure(ctx.pictures.kolam, { lazy: false })}
<section class="part"><h2>What the record says</h2>${onRecord(pon)}<p>Countries that the record names: ${pon.countries.join(', ')}.</p>${wikidata(pon, 'Countries')}</section>
${part('The days, by name', html`<ol>${['Bhogi', 'Thai Pongal', 'Mattu Pongal', 'Kaanum Pongal'].map((d) => html`<li>${d}</li>`)}</ol><p>The names are those in the sentence above.</p>
${told('held', 'Families who keep the festival', html`<p>${ph('what is done on each day, and why, in their own words', 'no source from inside is harvested yet')}</p>`)}
<p>${ph('the dates of the coming festival', 'no Tamil calendar is harvested, and no date is computed here')}</p>`)}
${part('Names', names('The names that Wikidata gives', [['ta', pon.names_own.ta], ['ml', pon.names_own.ml], ['si', pon.names_own.si], ['kn', pon.names_own.kn, 'The word in brackets belongs to the label.'], ['te', pon.names_own.te, 'This label names Sankranti, a related festival, and not Pongal itself.']], wikidata(pon)))}
${LEADS}`,
        [['By tradition', '/traditions/shaiva-siddhanta/', 'Shaiva Siddhanta, which draws on Tamil hymns'], ['By telling', '/tellings/tevaram-1-1/', 'A Tamil hymn: Tevaram 1.1'], ['By place', '/web/#madurai', 'Madurai on the web of places'], ['By season', '/round/', 'The round of the year'], ['Another telling', '', ph('Sankranti, the related festival', 'not harvested yet')]]) }),
  }, records: [
    { url: '/round/pongal/', title: 'Pongal', kind: 'Festival', desc: 'A harvest festival of Tamils', names: [pon.names_own.ta, pon.names_own.kn, pon.names_own.ml, pon.names_own.si, 'Bhogi', 'Thai Pongal', 'Mattu Pongal', 'Kaanum Pongal'], own: ['ta', 'ml', 'si', 'kn'].map((l) => [l, pon.names_own[l]]) },
    { url: '/round/', title: 'The round of the year', kind: 'Season', desc: 'Months, calendars and a sound', names: [] },
  ] };
}
