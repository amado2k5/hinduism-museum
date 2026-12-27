// Pages about the museum itself: search (three states), every page by name, how it was made, not found.
import { html, page, place, ph, told } from '../chrome.mjs';
import { arrive, tt, mark, part, HOME } from '../words.mjs';

export default function (ctx) {
  const words = { idle: 'Write a name in the field at the top: a place, a person, a festival, a tradition or a thing.', loading: 'Looking through the names…',
    none: 'Nothing here is called “{q}”.', hint: 'Try another spelling or another script. The list below holds every name in this prototype.',
    one: '1 found', many: '{n} found', away: 'The search is away just now. Nothing is lost: the list below holds every name in this prototype.' };
  const az = () => [...ctx.records].sort((a, b) => a.title.localeCompare(b.title, 'en'));
  // Names in other scripts: a record says in which language, else the script tells (Devanagari on the hymn page is Sanskrit).
  const own = (r) => (r.own || []).length ? r.own.map(([l, x], i) => html`${i ? ' · ' : ''}${tt(x, l)}`) : r.names.filter((n) => /[\u0900-\u0dff]/.test(n)).map((n, i) => html`${i ? ' · ' : ''}${mark(n)}`);
  const also = (r) => { const o = new Set((r.own || []).map(([, x]) => x)); return [...new Set(r.names)].filter((n) => !r.title.startsWith(n) && !o.has(n) && !/[\u0900-\u0dff\u1b00-\u1b7f\u0600-\u06ff]/.test(n)); };
  const list = (rows) => html`<ul class="results">${rows.map((r) => html`<li><span class="k">${r.kind}</span> <a href="${r.url}">${r.title}</a> ${r.desc ? html` · ${r.desc}` : ''}</li>`)}</ul>`;
  const files = [
    ['Six traditions, four people, one festival, one city', 'English Wikipedia and Wikidata, each with its revision', 'CC BY-SA 4.0; CC0'],
    ['Five places with points', 'Pleiades, a gazetteer of ancient places', 'CC BY 3.0'],
    ['Things in museums', 'Cleveland Museum of Art; Art Institute of Chicago; The Metropolitan Museum of Art', 'CC0 or public domain, as each record states'],
    ['Two hymns', 'The editions are named on each page', 'named on each page'],
    ['Two laws of India', 'English Wikisource', ctx.content('india-constitution-article-17').licence],
    ['Pictures', 'Wikimedia Commons; the maker stands beside each', 'named beside each'],
    ['Land on the maps', 'Natural Earth', 'public domain'],
  ];

  return { pages: {
    '/search/': () => page({ path: '/search/', title: 'Search', desc: 'Find a place, a person, a festival, a tradition or a thing by any of its names.', crumb: [HOME],
      body: place(html`${arrive({ sort: 'By any of its names', name: 'Search', lede: 'Write a name in the field at the top. Any spelling or script that a record holds will do.' })}
<div class="answer" data-search-out aria-live="polite" data-words="${JSON.stringify(words)}"><p>Without scripts the search cannot run. The list below holds every name in this prototype.</p></div>
<p class="note">The search runs on your own device. What you write is not sent anywhere.</p>
${part(html`By name: ${ctx.records.length} records`, list(az()))}`,
        [['By place', '/web/', 'The web of places'], ['By tradition', '/traditions/', 'Traditions'], ['By person', '/lives/', 'Lives'], ['By season', '/round/', 'The round of the year'], ['By telling', '/tellings/', 'Tellings']]) }),

    '/directory/': () => page({ path: '/directory/', title: 'Every page by name', desc: 'Every record of this prototype, with every name and spelling in every script that the files give.', crumb: [HOME],
      body: place(html`${arrive({ sort: 'A list, in the order of the English alphabet', name: 'Every page by name', lede: `${ctx.records.length} records, each with every name that our files give.` })}
<div class="scroll" role="region" aria-label="Every record by name" tabindex="0"><table class="wide"><caption>A dash means that no file gives such a name. It does not mean that there is none.</caption><thead><tr><th scope="col">Name</th><th scope="col">Kind</th><th scope="col">In its own languages</th><th scope="col">Other spellings and names</th></tr></thead>
<tbody>${az().map((r) => { const o = own(r), a = also(r); return html`<tr><th scope="row"><a href="${r.url}">${r.title}</a></th><td>${r.kind}</td><td>${o.length ? o : '–'}</td><td>${a.length ? a.map((n, i) => html`${i ? ', ' : ''}${/[\u0370-\u03ff]/.test(n) ? tt(n, 'grc') : n}`) : '–'}</td></tr>`; })}</tbody></table></div>`,
        [['By place', '/web/', 'The web of places'], ['By tradition', '/traditions/', 'Traditions'], ['By person', '/lives/', 'Lives'], ['By season', '/round/', 'The round of the year'], ['By telling', '/tellings/', 'Tellings']]) }),

    '/about/method/': () => page({ path: '/about/method/', title: 'How it was made, and what is not checked', desc: 'AI agents built this museum. Where every word comes from, and what no person has checked.', crumb: [HOME],
      body: place(html`${arrive({ sort: 'About this museum', name: 'How it was made, and what is not checked', lede: 'AI agents built this museum. No person has checked it.' })}
${part('Who built it', html`<p>AI agents designed these pages, chose the records and wrote every word that is not a quotation. A founder commissioned the work and decides what is published.</p>
<p><b>No person has checked</b> the words, the names, the dates, the texts in their languages, or the pictures. No member of any tradition shown here has read its page. Where a member of a tradition or a reader of a language finds a fault, the museum is wrong.</p>
<p>Nothing that you do here calls an AI model.</p>`)}
${part('Real or marked', html`<p>Every sentence, date, name, number and picture comes from a file with a named source, or it is missing. What is missing is marked like this: ${ph('a text in the words of those who recite it', 'this one is only an example')}. Nothing stands between the two.</p><p>This prototype shows a few records of each kind. A subject that is absent is not thought unimportant.</p>`)}
${part('Five kinds of sentence', html`<p>A word, a name and the shape of a line say what kind of sentence you are reading, and whose it is.</p>
${told('telling', 'a story, a song or a hymn', html`<p>What is told. It is given as its tellers tell it.</p>`)}
${told('held', 'a tradition, a teacher or a family', html`<p>What people of a tradition hold or teach, in their own words.</p>`)}
${told('finding', 'named scholars', html`<p>What research finds, with the names of those who found it.</p>`)}
${told('view', 'one side', html`<p>What one side says where sides differ. The other sides stand beside it.</p>`)}
${told('witness', 'a person who was there', html`<p>What a person who lived through something says about it. It is never set down as one view among others.</p>`)}
${told('record', 'a law, a museum, a list or an encyclopaedia', html`<p>What a record states, in its own words.</p>`)}`)}
${part('Sacred texts', html`<p>No verse was typed, completed or corrected by an AI model. A program copied each from a file, and the page names the edition and the translator. No verse was converted from one script to another.</p>`)}
${part('Images of deities', html`<p>An image of a deity may stand on an inside page, whole and never cropped, with a note before it. It never stands on the first screen, on a list page or in a link preview, and it is never an ornament. In this prototype all things in museums are shown in words only. An AI agent looked at every picture before it was used.</p>`)}
${part('Calendars', html`<p>There are many regional calendars. We have none yet, and no festival date is computed. The Indian national calendar on the page of <a href="/round/">the round of the year</a> is the reformed civil calendar in your browser’s data.</p>`)}
${part('Names', html`<p>The names in other scripts come from Wikidata, Wikipedia and Pleiades. No person has checked them. Where no file gives a name, the page says so.</p>`)}
${part('Write to us', html`<p><a href="mailto:hinduism@islam.museum">hinduism@islam.museum</a></p>`)}
${part('Sources', html`<div class="scroll" role="region" aria-label="Sources" tabindex="0"><table class="wide"><caption>What stands in this prototype, and where it comes from</caption><thead><tr><th scope="col">What</th><th scope="col">Source</th><th scope="col">Licence</th></tr></thead><tbody>${files.map(([a, b, c]) => html`<tr><th scope="row">${a}</th><td>${b}</td><td>${c}</td></tr>`)}</tbody></table></div>
<p>Wikipedia and Wikidata can be edited by anyone. Their sentences and labels are a first step.</p>`)}`,
        [['By tradition', '/traditions/lingayats/', 'Lingayats: how a disputed question is shown'], ['Another telling', '/crossing/caste-and-untouchability/', 'Caste and untouchability: how a law is shown'], ['By place', '/things/', 'Things: how an image of a deity is shown'], ['By telling', '/tellings/rigveda-10-129/', 'Rigveda 10.129: how a text is shown']]) }),

    '/404.html': () => page({ path: '/404.html', title: 'Not here', desc: 'No path leads to this address yet.',
      body: place(html`${arrive({ sort: 'No page at this address', name: 'No path leads here yet', lede: 'Take one of the ways on, or write a name in the field above.' })}
<p><a class="btn" href="/directory/">Every page by name</a></p>`,
        [['By place', '/web/', 'The web of places'], ['By season', '/round/pongal/', 'Pongal'], ['By person', '/lives/', 'Lives'], ['By telling', '/tellings/', 'Tellings']]) }),
  }, records: [{ url: '/about/method/', title: 'How it was made, and what is not checked', kind: 'About', desc: 'Built by AI agents', names: ['Method', 'Sources', 'About'] }] };
}
