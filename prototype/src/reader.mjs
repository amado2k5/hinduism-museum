// The reader of "Crossings": sound first, then the verse in the script the visitor chooses, then named translations.
import { html, raw, ph } from './chrome.mjs';
/** forms: [{ id, label, lang, v }]  v = a version of the sample file; tr: translations; only: how many verses */
export function verses({ title, forms, tr = [], only = 99, trMissing = null }) {
  const n = Math.min(only, forms[0].v.lines.length);
  return html`<fieldset class="scripts" data-ui="choose" data-group="script" data-min="1" hidden><legend>Choose a script</legend>${forms.map((f, i) => html`<label><input type="checkbox" value="${f.id}"${raw(i === 0 ? ' checked' : '')}> ${f.label}</label>`)}<p class="live" data-live></p></fieldset>
<div data-ui="reader" data-title="${title}" data-say-at="At ${title} {ref}">
<p class="vh" data-live aria-live="polite"></p>
${[...Array(n)].map((_, i) => { const ref = forms[0].v.lines[i][0]; return html`<div class="verse" data-seg="${ref}" id="v${ref.replace(/\./g, '-')}">
<p class="no"><a href="#at=${ref}" data-ref>${ref}</a></p>
${forms.map((f) => html`<p class="line" lang="${f.lang}" data-in="script:${f.id}">${f.v.lines[i][1]}</p>`)}
${tr.map((v) => html`<p class="tr" lang="${v.lang}"><span class="tag">English by ${v.translator}</span> ${v.lines[i][1]}</p>`)}
${trMissing ? html`<p class="tr"><span class="tag">English</span> ${trMissing}</p>` : ''}
</div>`; })}
</div>`;
}
export const editions = (doc, forms) => html`<div class="scroll" role="region" aria-label="The editions on this page" tabindex="0"><table><caption>The editions on this page, in the words of their files</caption>
<thead><tr><th scope="col">Form</th><th scope="col">Edition</th><th scope="col">Translator</th><th scope="col">Licence</th><th scope="col">Address</th></tr></thead><tbody>${forms.map((f) => html`<tr><th scope="row">${f.label}</th><td>${f.v.edition}</td><td>${f.v.translator && f.v.translator !== 'None' ? f.v.translator : 'none: the original'}</td><td>${f.v.licence}</td><td>${f.v.source_url}</td></tr>`)}</tbody></table></div>`;
