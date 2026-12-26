// Hard crossings: the law as fact, in its exact words, and frames for the voices. No verdict beyond the law.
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
  const voice = (kind, who, what, why = 'not harvested yet') => told(kind, who, html`<p>${ph(what, why)}</p>`);
  return { pages: {
    '/crossing/': () => page({ path: '/crossing/', title: 'Hard crossings', desc: 'Subjects where people were hurt, or where voices differ. Each side is named, and no verdict is given beyond the law and established facts.', crumb: [HOME],
      body: place(html`${arrive({ sort: 'Where voices differ, and where people were hurt', name: 'Hard crossings', lede: 'Each page opens with a note. Each voice is named. What courts and laws have established is stated as fact.' })}
<ul class="list"><li><h2><a href="/crossing/caste-and-untouchability/">Caste and untouchability</a></h2><p>The law of India in its own words, and places for the voices.</p></li>
${[['Leaving and returning', 'people who left a Hindu community or came back to one, in their own words'], ['Partition', 'what families of every side lived through'], ['Ayodhya', 'labelled perspectives, with the decisions of the courts'], ['Widows', 'widowhood, told first by widows'], ['Images taken from temples', 'how images left their temples, and which came back']].map(([h, w]) => html`<li><h2>${h}</h2><p>${ph(w, 'a page to come; nothing is harvested yet')}</p></li>`)}</ul>`,
        [['By person', '/lives/chokhamela/', 'Chokhamela'], ['By tradition', '/traditions/lingayats/', 'Lingayats: is this tradition a part of Hinduism?'], ['By place', '/things/', 'Things in museums, and how they came there'], ['Another telling', '/shared/', 'Shared with other museums']]) }),

    '/crossing/caste-and-untouchability/': () => page({ path: '/crossing/caste-and-untouchability/', title: 'Caste and untouchability', desc: 'The law of India in its own words, and places for the voices of Dalit writers, reformers, defenders of the varna order in history, and scholars.', crumb: [HOME, ['/crossing/', 'Hard crossings']],
      body: place(html`${arrive({ sort: 'A hard crossing', name: 'Caste and untouchability' })}
<div class="warn" role="note"><b>Before you read</b>This page speaks of caste and untouchability. It quotes a law that names acts of violence and humiliation. You can go <a href="#voices">past the law to the voices</a>.</div>
<section class="part"><h2>The law</h2><p>The Constitution of India abolishes untouchability and forbids its practice. This is its article 17, word for word.</p>
${told('record', 'Constitution of India, article 17', html`<blockquote><p>${art.paragraphs[0][1]}</p></blockquote>${src({ title: art.title, by: art.issued_by, where: art.source_url, licence: art.licence, checked: false })}<p class="note">The text was proofread by volunteers of Wikisource. It is not yet compared with the official edition.</p>`)}
<p>In 1989 the Parliament of India passed an Act against atrocities. Four short passages stand here, <b>as enacted in 1989; later amendments are not shown</b>.</p>
${told('record', act.title, html`<dl class="facts law">${Q.map(([n, w, why]) => html`<dt>${n}</dt><dd><blockquote><p>${w}</p></blockquote><span class="note">${why} As enacted in 1989.</span></dd>`)}</dl>${src({ title: act.title, by: act.issued_by, where: act.source_url, licence: act.licence, checked: false })}`)}
<p>${ph('the amendments, the judgments and the yearly reports to Parliament', 'only the text of 1989 is harvested')}</p></section>
<section class="part" id="voices"><h2>The voices</h2><p>Each voice will stand here in its own words, with a name and a date. None is harvested yet, and none is made up.</p>
${voice('view', 'Dalit writers and movements', 'poems, memoirs, speeches and songs, in their own languages, women’s among them')}
${voice('view', 'Reformers', 'those who worked against untouchability, in their own words, and what Dalit writers answered them')}
${voice('view', 'Defenders of the varna order, in history', 'what they wrote, with author, place and time, and shown as history')}
${voice('finding', 'Scholars', 'what historians and social scientists find about how caste arose, changed and works, with their names')}
<p class="note">A view here concerns causes and meaning. That untouchability has victims, and that the law forbids it, is fact and not one view among others.</p></section>
${part('In the sister museum of Buddhism', html`<p>Ambedkar’s own record stands in the sister museum of Buddhism: https://buddhism.islam.museum/ ${ph('the page there', 'it does not exist yet')}</p>`)}`,
        [['By person', '/lives/chokhamela/', 'Chokhamela, a saint from Maharashtra'], ['Another telling', '', html`The sister museum of Buddhism ${ph('Ambedkar’s record', 'the page does not exist yet')}`], ['By tradition', '/traditions/', 'Traditions'], ['By telling', '/tellings/', 'Tellings']]) }),
  }, records: [
    { url: '/crossing/', title: 'Hard crossings', kind: 'Hard crossing', desc: 'Where voices differ, and where people were hurt', names: [] },
    { url: '/crossing/caste-and-untouchability/', title: 'Caste and untouchability', kind: 'Hard crossing', desc: 'The law in its own words, and places for the voices', names: ['Untouchability', 'Caste', 'Article 17', act.title] },
  ] };
}
