'use strict';

const languagePreferenceKey = 'atlante:language';
function readLanguagePreference() {
  const requested = new URL(location.href).searchParams.get('lang');
  if (requested === 'it' || requested === 'en') return requested;
  try { return localStorage.getItem(languagePreferenceKey) === 'en' ? 'en' : 'it'; }
  catch { return 'it'; }
}
const atlasLanguage = readLanguagePreference();
const atlasLocale = atlasLanguage === 'en' ? 'en-US' : 'it-IT';
const localText = (italian, english) => atlasLanguage === 'en' ? english : italian;
const ui = italian => localText(italian, Object.hasOwn(englishUI, italian) ? englishUI[italian] : italian);
document.documentElement.lang = atlasLanguage;

function languagePicker() {
  const entry = courseCatalog.find(c => c.id === course.id);
  if (!entry?.translations?.en) return '';
  return '<select id="atlas-language" class="atlas-language" aria-label="Lingua / Language">' +
    '<option value="it" lang="it"' + (atlasLanguage === 'it' ? ' selected' : '') + '>Italiano</option>' +
    '<option value="en" lang="en"' + (atlasLanguage === 'en' ? ' selected' : '') + '>English</option></select>';
}

function openLanguage(language, replace = false) {
  const url = new URL(location.href);
  url.searchParams.set('lang', language);
  try { localStorage.setItem(languagePreferenceKey, language); } catch {}
  if (replace) location.replace(url);
  else location.assign(url);
}

document.addEventListener('change',event=>{
  if(event.target.id==='atlas-language') openLanguage(event.target.value);
});

function glossaryLink(slide) {
  const page=courseCatalog.find(c=>c.id===course.id)?.glossary;
  if(!page)return '';
  const params = new URLSearchParams({lang:atlasLanguage});
  if (slide?.sid) params.set('from',slide.sid);
  return '<a class="source-link" href="'+esc(page)+'?'+params.toString()+'">'+
    localText('Glossario del corso','Course glossary')+'</a>';
}
