// Painful histories (the address stays /crossing/): the law as fact, in its exact words, and frames for the voices. No verdict beyond the law.
import { html, page, place, ph, told, src } from '../chrome.mjs';
import { arrive, part, HOME } from '../words.mjs';

export default function (ctx) {
  const art = ctx.content('india-constitution-article-17'), act = ctx.content('india-atrocities-act-1989');
  /** Exact words from a numbered paragraph of the file. The build stops if the words are not there. */
  const cut = (n, words) => { const p = act.paragraphs.find(([i]) => i === n)[1]; if (!p.includes(words)) throw new Error('not in the Act, paragraph ' + n); return words; };
  const Q = [
    ['Section 2 (1) (a)', cut(10, '"atrocity" means an offence punishable under section 3;'), 'What the Act means by the word.'],
    ['Section 3 (1) (x)', cut(30, 'intentionally insults or intimidates with intent to humiliate a member of a Scheduled Caste or a Scheduled Tribe in any place within public view;'), 'One of the acts that it punishes.'],
    ['Section 3 (1) (xiv)', cut(34, 'denies a member of a Scheduled Caste or a Scheduled Tribe any customary right of passage to a place of public resort'), 'The beginning of another.'],
    ['Section 3 (1), its closing words', cut(36, 'shall be punishable with imprisonment for a term which shall not be less than six months but which may extend to five years and with fine.'), 'The punishment for these acts.'],
  ];
  const voice = (kind, who, what, why = 'we have no source yet') => told(kind, who, html`<p>${ph(what, why)}</p>`);
  return { pages: {
    '/crossing/': () => page({ path: '/crossing/', title: 'Painful histories', desc: 'Subjects where people were hurt, or where voices differ. Each side is named, and no verdict is given beyond the law and established facts.', crumb: [HOME],
      body: place(html`${arrive({ sort: 'Where voices differ, and where people were hurt', name: 'Painful histories', lede: 'Each page opens with a note. Each voice is named. What courts and laws have established is stated as fact.' })}
<ul class="list"><li><h2><a href="/crossing/caste-and-untouchability/">Caste and untouchability</a></h2><p>The law of India, what is still done against it, and places for the voices.</p></li>
${[['Leaving and returning', 'people who left a Hindu community or came back to one, in their own words'], ['Partition', 'what families of every side lived through'], ['Ayodhya', 'labelled perspectives, with the decisions of the courts'], ['Widows', 'widowhood, told first by widows'], ['Images taken from temples', 'how images left their temples, and which came back']].map(([h, w]) => html`<li><h2>${h}</h2><p>${ph(w, 'we have no source yet')}</p></li>`)}</ul>`,
        [['By person', '/lives/chokhamela/', 'Chokhamela'], ['By tradition', '/traditions/lingayats/', 'Lingayats: a religion of its own?'], ['By place', '/things/', 'Things in museums, and how they came there'], ['Another telling', '/shared/', 'Shared with other museums']]) }),

    '/crossing/caste-and-untouchability/': () => page({ path: '/crossing/caste-and-untouchability/', title: 'Caste and untouchability', desc: 'The law of India in its own words, and what is still done against it, and the voices of those who were harmed.', crumb: [HOME, ['/crossing/', 'Painful histories']],
      body: place(html`${arrive({ sort: 'A painful history', name: 'Caste and untouchability' })}
<div class="warn" role="note"><b>Before you read</b>This page speaks of caste and untouchability. It quotes a law that names acts of violence and humiliation. You can <a href="#today">go past the law</a>.</div>
<section class="part"><h2>The law</h2><p>The Constitution of India abolishes untouchability and forbids its practice. This is its article 17, word for word.</p>
${told('record', 'Constitution of India, article 17', html`<blockquote><p>${art.paragraphs[0][1]}</p></blockquote>${src({ title: art.title, by: art.issued_by, where: art.source_url, licence: art.licence, checked: false })}<p class="note">The text was proofread by volunteers of Wikisource. It is not yet compared with the official edition.</p>`)}
<p>In 1989 the Parliament of India passed an Act against atrocities. Four short passages stand here, <b>as enacted in 1989; later amendments are not shown</b>.</p>
${told('record', act.title, html`<dl class="facts law">${Q.map(([n, w, why]) => html`<dt>${n}</dt><dd><blockquote><p>${w}</p></blockquote><span class="note">${why} As enacted in 1989.</span></dd>`)}</dl>${src({ title: act.title, by: act.issued_by, where: act.source_url, licence: act.licence, checked: false })}`)}
<p>${ph('the amendments, the judgments and the yearly reports to Parliament', 'we have only the text of 1989')}</p></section>
<section class="part" id="today"><h2>It is still done</h2><p>The law forbids untouchability. People still practise it.</p>
${told('finding', 'A survey of 8,065 people, 2016', html`<p>In the villages of Rajasthan and Uttar Pradesh, the survey found, nearly two thirds of the people still practise untouchability.</p>${src({ title: 'Untouchability still high in Uttar Pradesh, Rajasthan and Delhi, finds survey', by: 'Scroll.in, 12 January 2018, on a study by Coffey, Hathi, Khurana and Thorat', where: 'https://scroll.in/latest/864755/scroll_in', licence: 'told in our own words', checked: false })}`)}
${told('finding', 'Human Rights Watch and the law school of New York University, 2007', html`<p>The report tells of a survey in 565 villages of 11 states. Practices of untouchability were found in almost 80 of every 100 villages.</p>${src({ title: 'Hidden Apartheid: Caste Discrimination against India’s “Untouchables”', by: 'Human Rights Watch, 2007', where: 'https://www.hrw.org/report/2007/02/12/hidden-apartheid/caste-discrimination-against-indias-untouchables', licence: 'told in our own words', checked: false })}`)}</section>
<section class="part" id="voices"><h2>The voices</h2><p>One voice is here so far. The others will stand here in their own words, with a name and a date.</p>
${told('witness', 'Dr B. R. Ambedkar', html`<p>As a child he was called untouchable. At school he had to sit in a room apart, and he was forbidden to drink from the school’s water. In “Annihilation of Caste” he writes that caste rests on what people believe, and that they believe it because holy books teach it. To end caste, he says, one must end the authority of these books, the Vedas and the Shastras.</p>${src({ title: 'Annihilation of Caste, section 21', by: 'B. R. Ambedkar', where: 'https://ccnmtl.columbia.edu/projects/mmt/ambedkar/web/section_21.html', licence: 'told in our own words', checked: false })}${src({ title: 'B. R. Ambedkar, a timeline: the 1890s', by: 'Frances W. Pritchett, Columbia University', where: 'https://franpritchett.com/00ambedkar/timeline/1890s.html', licence: 'told in our own words', checked: false })}`)}
${voice('witness', 'Dalit writers and movements', 'poems, memoirs, speeches and songs, in their own languages, women’s among them')}
${voice('view', 'Reformers', 'those who worked against untouchability, in their own words, and what Dalit writers answered them')}
${voice('record', 'Books and writers that defended the ranking of people', 'what they wrote, with author, place and time, shown as history')}
${voice('finding', 'Scholars', 'what historians and social scientists find about how caste arose, changed and works, with their names')}
<p class="note">That untouchability harms people, and that the law forbids it, is fact and not one view among others.</p></section>
${part('In the sister museum of Buddhism', html`<p>In October 1956 Ambedkar became a Buddhist, and several hundred thousand people with him. The sister museum of Buddhism tells of it. Its address is to be https://buddhism.islam.museum/. ${ph('a link to its page', 'that museum is not open yet')}</p>${src({ title: 'Reviving Buddhism in Western India', by: 'Tereza Menšíková, Religio 33, 2025', where: 'https://digilib.phil.muni.cz/sites/default/files/pdf/Religio_33_2025_2_08.pdf', licence: 'told in our own words', checked: false })}`)}`,
        [['By person', '/lives/chokhamela/', 'Chokhamela, a saint from Maharashtra'], ['Another telling', '', html`The sister museum of Buddhism ${ph('a link to its page on Ambedkar', 'that museum is not open yet')}`], ['By tradition', '/traditions/', 'Traditions'], ['By telling', '/tellings/', 'Tellings']]) }),
  }, records: [
    { url: '/crossing/', title: 'Painful histories', kind: 'Painful history', desc: 'Where voices differ, and where people were hurt', names: [] },
    { url: '/crossing/caste-and-untouchability/', title: 'Caste and untouchability', kind: 'Painful history', desc: 'The law, what is still done, and the voices', names: ['Untouchability', 'Caste', 'Dalit', 'Ambedkar', 'Article 17', act.title] },
  ] };
}
