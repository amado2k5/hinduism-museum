// The sounds library, which only sends visitors to where a recording can be heard, and the page of the donation channels.
// The museum serves no sound file (the founder, 27 December 2026). The channels stand once, in registry/support.json of the engine.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { html, page, place, ph } from '../chrome.mjs';
import { arrive, part, HOME } from '../words.mjs';

const LEDE = 'Places where you can listen. The museum keeps no sound files of its own: each link leads to the site that holds the recording.';
const GIVE = 'This museum is free. It has no accounts and no advertisements. It belongs to the family of islam.museum, and the channels below are those of islam.museum: what you give goes there.';
const WAYS = [['By season', '/round/', 'The round of the year'], ['By telling', '/tellings/', 'Tellings'], ['By place', '/web/', 'The web of places'], ['By tradition', '/traditions/', 'Traditions']];

export default function (ctx) {
  const { channels } = JSON.parse(readFileSync(join(ctx.engine, 'registry', 'support.json'), 'utf8'));
  const list = html`<ul>${ctx.content('sounds').map((s) => html`<li><p><a href="${s.url}" rel="external"><b>${s.title}</b></a>, at ${s.at}</p><p>Our file describes it as ${s.about}. ${s.seconds} seconds. Recording: ${s.by}, ${s.licence}. ${s.care ?? ''} Nobody of the museum has listened to it.</p></li>`)}</ul>`;
  const more = ph('a Vedic recitation, and Tevaram hymns sung in their modes', 'we have found no page to send you to yet');
  const ways = html`<ul>${channels.map((c) => html`<li><a href="${c.url}" rel="external">${c.name}</a>: ${c.how}</li>`)}</ul>`;
  const p = (path, title, desc, body) => [path, () => page({ path, title, desc, crumb: [HOME], body })];
  return {
    pages: Object.fromEntries([
      p('/sounds/', 'Sounds library', 'Places where you can listen. The museum keeps no sound files of its own.', html`${place(html`${arrive({ sort: 'A list of places to listen', name: 'Sounds library', lede: LEDE })}${part('Where to listen', html`${list}<p>${more}</p>`)}`, WAYS)}`),
      p('/about/support/', 'Support the museum', 'The donation channels of islam.museum, to which this museum belongs.', html`${place(html`${arrive({ sort: 'About this museum', name: 'Support the museum', lede: GIVE })}${part('Ways to give', html`${ways}<p>Giving is your choice. It gives no say over what the museum shows.</p>`)}`, WAYS)}`),
    ]),
    records: [{ url: '/sounds/', title: 'Sounds library', kind: 'About', desc: 'links to where you can listen', own: [], names: ['sound', 'music', 'chant', 'recording', 'listen', ...ctx.content('sounds').map((s) => s.title)] },
      { url: '/about/support/', title: 'Support the museum', kind: 'About', desc: 'the donation channels', own: [], names: ['donate', 'donation', 'give', 'support'] }],
  };
}
