// Generated activities use bounded text, choices and chart data. The page never runs generated code.
const tutorActions = {
  ask: [ui("Chiedi a Codex"), ui("Spiega questo passaggio e aiutami a capire il ragionamento.")],
  example: [ui("Genera esempio"), ui("Costruisci un esempio originale e svolgilo passo per passo.")],
  simulator: [ui("Genera simulatore"), ui("Crea un esperimento interattivo. Indica ipotesi, parametro, unità e risultati per valori diversi.")],
  question: [ui("Genera domanda"), ui("Prepara una domanda di verifica con tre alternative. Mostra la soluzione dopo il mio tentativo.")]
};
let activeTutor = null;
const tutorElement = id => document.getElementById(id);
const tutorText = value => typeof value === 'string' && value.trim().length > 0 && value.length <= 12000;
function validTutorResult(action, data) {
  if (!data || typeof data !== 'object') return false;
  if (action === 'ask' || action === 'example') return tutorText(data.text);
  if (action === 'question') return tutorText(data.q) && tutorText(data.why) &&
    Array.isArray(data.options) && data.options.length === 3 && data.options.every(tutorText) &&
    new Set(data.options).size === 3 && Number.isInteger(data.correct) && data.correct >= 0 && data.correct <= 2;
  return action === 'simulator' && [data.title,data.intro,data.control].every(tutorText) &&
    Array.isArray(data.states) && data.states.length >= 3 && data.states.length <= 8 &&
    data.states.every(s => s && tutorText(s.label) && tutorText(s.note) && Array.isArray(s.bars) &&
      s.bars.length >= 1 && s.bars.length <= 12 && s.bars.every(b => Array.isArray(b) &&
      b.length === 2 && tutorText(b[0]) && Number.isFinite(b[1]) && b[1] >= 0 && b[1] <= 1e12));
}
function tutorContext(session) {
  const s = session.slide;
  const table=s.scene?.table;
  const evidence=table?[table.caption,table.headers.join(' | '),...table.rows.map(row=>row.join(' | '))].join('\n'):'';
  const base = [lesson(s.lid).opening, s.title, s.scene?.lead, evidence, s.body, ...(s.points || []), s.example, s.scene?.reveal, s.scene?.counterexample, `${ui("Fonte:")} `+s.source+
    (s.page ? `${ui(", pag.")} `+s.page+(s.endPage > s.page ? '–'+s.endPage : '') : '')].join('\n').slice(0,8500);
  const history = session.turns.slice(-4).map(t => `${ui("Studente:")} `+t.question+'\nTutor: '+t.answer).join('\n');
  const transcript = st.media[s.lid]?.text;
  const include = tutorElement('tutorTranscript')?.checked;
  let excerpts = '';
  if (include && transcript) {
    const terms = new Set((s.title+' '+session.selection+' '+(tutorElement('tutorQuestion')?.value||'')).toLowerCase().match(/[a-zà-ÿ]{4,}/g)||[]);
    const passages = transcript.match(/[\s\S]{1,650}(?:\s|$)|[\s\S]{1,650}/g)||[];
    const ranked=passages.map((text,i)=>({text,i,score:[...terms].filter(term=>text.toLowerCase().includes(term)).length})).sort((a,b)=>b.score-a.score||a.i-b.i).slice(0,4).sort((a,b)=>a.i-b.i);
    excerpts=`${ui("Estratti dalla trascrizione associata al blocco:")}\n`+ranked.map(p=>p.text).join('\n[…]\n');
  }
  const practice=route==='practice'?studyPosition(s).section:null;
  const attempt=practice?[`${ui("Esercitazione:")} `+practice.exercise.prompt,`${ui("Ragionamento dello studente:")} `+(st.exerciseDrafts?.[practice.slides[0].sid]||'')].join('\n'):'';
  return [attempt, base, excerpts, history].filter(Boolean).join('\n\n').slice(0,15000);
}
function tutorRenderQuiz(container, quiz, session, generated) {
  container.innerHTML = '<div class="quizblock"><h3>'+esc(quiz.q)+'</h3><div id="tutorAnswers">'+
    quiz.options.map((v,i) => '<button type="button" class="option" data-tutor-answer="'+i+'">'+esc(v)+'</button>').join('')+
    '</div><p id="tutorQuizResult" role="status"></p></div>';
  container.querySelectorAll('[data-tutor-answer]').forEach(btn => btn.addEventListener('click', () => {
    const picked = Number(btn.dataset.tutorAnswer), ok = picked === quiz.correct;
    container.querySelectorAll('[data-tutor-answer]').forEach(b => { b.disabled = true; });
    const message = tutorElement('tutorQuizResult');
    message.className = 'feedback'+(ok?'':' wrong');
    message.textContent = (ok?`${ui("Corretto.")} `:ui("La risposta corretta è «")+quiz.options[quiz.correct]+`${ui("».")} `)+quiz.why;
    if (typeof st !== 'undefined' && typeof saveState === 'function') {
      const attempts = Array.isArray(st.tutorAttempts) ? st.tutorAttempts : [];
      st.tutorAttempts = [...attempts,{sid:session.slide.sid,date:new Date().toISOString(),ok,generated}].slice(-200);
      saveState();
    }
  }));
}
function tutorRenderLab(container, result) {
  container.innerHTML = '<div class="labwidget"><h3>'+esc(result.title)+'</h3><p>'+esc(result.intro)+
    '</p><label>'+esc(result.control)+' <select id="tutorParameter">'+result.states.map((s,i)=>
      '<option value="'+i+'">'+esc(s.label)+'</option>').join('')+
    '</select></label><div class="laboutput" id="tutorPlot" aria-live="polite"></div></div>';
  const control = tutorElement('tutorParameter');
  const draw = () => {
    const state = result.states[control.selectedIndex];
    tutorElement('tutorPlot').innerHTML = plotLab({bars:state.bars})+'<p>'+esc(state.note)+'</p>';
  };
  control.addEventListener('change', draw);
  draw();
}
const tutorPreparedTitles = {ask:ui("Rileggi la spiegazione della scheda"),example:ui("Mostra l’esempio della scheda"),
  question:ui("Prova la domanda della scheda"),simulator:ui("Apri il laboratorio della scheda")};
function tutorShowPrepared(session, action) {
  const s = session.slide, output = tutorElement('tutorOutput');
  output.innerHTML = `<p class="eyebrow">${ui("Materiale della lezione")}</p><div id="tutorPrepared"></div>`;
  const target = tutorElement('tutorPrepared');
  if (action === 'question') return tutorRenderQuiz(target,s.quiz,session,false);
  if (action === 'simulator' && s.sim && labs[s.sim]) {
    target.innerHTML = labWidget(s.sim);
    const widget = target.querySelector('.labwidget');
    updateLab(widget);
    widget.querySelector('select').onchange = () => updateLab(widget);
    return;
  }
  const p = document.createElement('p');
  p.className = 'answer';
  p.textContent = action === 'example' ? s.example : [s.body,...(s.points || [])].join('\n\n');
  target.append(p);
}
function tutorDraft(session) {
  const question = (tutorElement('tutorQuestion')?.value || '').trim();
  return {language:atlasLanguage,action:session.action,selection:session.selection,question:question || tutorActions[session.action][1],
    context:tutorContext(session)};
}
function tutorPrompt(payload) {
  return [localText('Rispondi in italiano.','Respond in English.'),`${ui("Sto studiando questa scheda.")} `+tutorActions[payload.action][1],payload.context,
    payload.selection && `${ui("Passaggio selezionato:")} `+payload.selection, `${ui("Richiesta:")} `+payload.question].filter(Boolean).join('\n\n');
}
async function tutorCopy() {
  if (!activeTutor) return;
  const prompt = tutorPrompt(tutorDraft(activeTutor));
  try { await navigator.clipboard.writeText(prompt); toast(ui("Prompt copiato")); }
  catch { const field=tutorElement('tutorManualCopy');field.hidden=false;field.value=prompt;field.focus();field.select(); }
}
function tutorBrief(action, result) {
  if (action === 'ask' || action === 'example') return result.text;
  if (action === 'question') return result.q+' '+result.options.join(' / ')+'\n'+result.why;
  return [result.title,result.intro,result.control,...result.states.map(s=>s.label+' '+s.note)].join('\n');
}
async function tutorSubmit(session) {
  if (session.pending || !localTutor) return;
  session.pending = true;
  const payload = tutorDraft(session), submit = tutorElement('tutorSend'), status = tutorElement('tutorStatus');
  submit.disabled = true;
  status.textContent = `${ui("Codex sta preparando")} `+({ask:ui("la spiegazione"),example:ui("l’esempio"),question:ui("la domanda"),simulator:ui("il simulatore")}[session.action])+'…';
  const ctrl = new AbortController(), timer = setTimeout(() => ctrl.abort(),150000);
  try {
    const response = await fetch('/api/tutor',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(payload),signal:ctrl.signal});
    const data = await response.json();
    if (session !== activeTutor || !status.isConnected) return;
    if (!response.ok) throw new Error(tutorText(data?.error) ? ui(data.error.slice(0,350)) : ui("La richiesta non è riuscita. Riprova."));
    if (!validTutorResult(session.action,data)) throw new Error(ui("La risposta non è utilizzabile in questa attività. Riprova."));
    session.turns.push({question:payload.question.slice(0,350),answer:tutorBrief(session.action,data).slice(0,1100)});
    session.turns = session.turns.slice(-4);
    tutorElement('tutorOutput').innerHTML = `<p class="eyebrow">${ui("Generato da Codex")}</p><div id="tutorGenerated"></div>`;
    const target=tutorElement('tutorGenerated');
    if (session.action === 'question') tutorRenderQuiz(target,data,session,true);
    else if (session.action === 'simulator') tutorRenderLab(target,data);
    else {target.className='answer';target.textContent=data.text;}
    tutorElement('tutorQuestion').value='';
    status.textContent=ui("Risposta pronta.");
    target.scrollIntoView({block:'nearest'});
  } catch(error) {
    if (session !== activeTutor || !status.isConnected) return;
    status.textContent=error.name==='AbortError' ? ui("Tempo scaduto. Puoi riprovare o usare il materiale della lezione.") : error.message;
  } finally {
    clearTimeout(timer); session.pending=false;
    if (submit.isConnected) submit.disabled=false;
  }
}
function tutorDraw(session) {
  const s=session.slide, action=session.action, isLocal=location.hostname==='127.0.0.1'||location.hostname==='localhost';
  const localUrl='http://127.0.0.1:8767/?course='+encodeURIComponent(course.id)+'&lang='+atlasLanguage+'#tutor/'+encodeURIComponent(s.sid)+'/'+action+'/'+encodeURIComponent(session.selection);
  const prepared=action==='simulator' && !(s.sim && labs[s.sim]) ? 'example' : action;
  modal(`<div class="eyebrow">${ui("Tutor di studio")}</div><h2 class="dialogtitle">`+esc(s.title)+'</h2>'+
    (session.selection ? '<blockquote class="excerpt">'+esc(session.selection)+'</blockquote>' : '')+
    `<div class="actions tools" role="group" aria-label="${ui("Attività")}">`+Object.entries(tutorActions).map(([id,[label]])=>
    '<button class="'+(id===action?'primary':'ghost')+'" data-tutor-tab="'+id+'" aria-pressed="'+(id===action)+'">'+label+'</button>').join('')+
    '</div>'+(action==='ask'?`<div class="actions tools"><button type="button" class="chip" id="tutorHint">${ui("Dammi un indizio")}</button><button type="button" class="chip" id="tutorReason">${ui("Controlla il mio ragionamento")}</button></div>`:'')+`<label for="tutorQuestion">${ui("La tua richiesta")}</label><textarea id="tutorQuestion" rows="2" style="width:100%" maxlength="3000" placeholder="`+esc(tutorActions[action][1])+'"></textarea>'+
    (st.media[s.lid]?.text ? `<label class="checkline"><input type="checkbox" id="tutorTranscript"> ${ui("Includi estratti della trascrizione in questa richiesta")}</label>` : '')+
    (localTutor ? '<button id="tutorSend" class="primary">'+(action==='ask'?ui("Chiedi"):tutorActions[action][0])+'</button>' :
      '<p class="muted">'+(isLocal?ui("Per generare attività con Codex, accedi alla CLI con codex login e riavvia Atlante."):ui("Il tutor usa la sessione Codex del tuo computer. Avvia Atlante sul computer per aprire qui la stessa selezione."))+'</p>'+
      (isLocal?'':'<a class="primary" href="'+esc(localUrl)+`" target="_blank" rel="noopener noreferrer">${ui("Apri nel tutor locale")}</a>`))+
    '<p role="status" id="tutorStatus"></p><div id="tutorOutput"></div><div class="actions tools">'+
    '<button id="tutorFallback" class="ghost">'+tutorPreparedTitles[prepared]+`</button><button id="tutorCopy" class="ghost">${ui("Copia prompt")}</button></div>`+
    `<textarea id="tutorManualCopy" aria-label="${ui("Prompt da copiare")}" rows="5" style="width:100%" readonly hidden></textarea>`);
  document.querySelectorAll('[data-tutor-tab]').forEach(b=>b.onclick=()=>{
    if(session.pending){toast(ui("Attendi la risposta di Codex"));return;}
    const draft=tutorElement('tutorQuestion').value;
    session.action=b.dataset.tutorTab;tutorDraw(session);tutorElement('tutorQuestion').value=draft;
  });
  if(action==='ask'){
    const field=tutorElement('tutorQuestion');
    tutorElement('tutorHint').onclick=()=>{field.value=`${ui("Dammi un solo indizio per il prossimo passaggio, senza svelare la soluzione.")} `+field.value;field.focus()};
    tutorElement('tutorReason').onclick=()=>{field.value=`${ui("Esamina il mio tentativo e indica il primo passaggio da ricontrollare. Se è corretto spiegami perché. Il mio ragionamento:")} `+field.value;field.focus()};
  }
  tutorElement('tutorFallback').onclick=()=>tutorShowPrepared(session,prepared);
  tutorElement('tutorCopy').onclick=tutorCopy;
  if(localTutor)tutorElement('tutorSend').onclick=()=>tutorSubmit(session);
  if(!localTutor)tutorShowPrepared(session,prepared);
}
function openTutor(action='ask',selection='') {
  const slide=currentSlide();
  if(!slide) {toast(ui("Apri prima una scheda del corso"));return;}
  const clipped=String(selection || '').trim().slice(0,3000);
  activeTutor={action:Object.hasOwn(tutorActions,action)?action:'ask',selection:clipped,slide,turns:[],pending:false};
  const menu=tutorElement('context');if(menu)menu.hidden=true;
  tutorDraw(activeTutor);
}
function tutorHideMenu() {const el=tutorElement('context');if(el)el.hidden=true;}
document.addEventListener('contextmenu', event => {
  const content=event.target.closest?.('#slidecontent'), sel=window.getSelection();
  if(!content || !sel || !sel.rangeCount || sel.isCollapsed || !content.contains(sel.getRangeAt(0).commonAncestorContainer))return;
  const chosen=String(sel).trim().slice(0,3000);
  if(!chosen)return;
  event.preventDefault();
  const menu=tutorElement('context');menu.setAttribute('role','group');menu.setAttribute('aria-label',ui("Attività sulla selezione"));
  menu.innerHTML=Object.entries(tutorActions).map(([id,[label]])=>'<button type="button" data-tutor-action="'+id+'">'+label+'</button>').join('');
  menu.hidden=false;menu.style.left=Math.max(5,Math.min(event.clientX,innerWidth-menu.offsetWidth-5))+'px';
  menu.style.top=Math.max(5,Math.min(event.clientY,innerHeight-menu.offsetHeight-5))+'px';
  menu.querySelectorAll('button').forEach(b=>b.onclick=()=>openTutor(b.dataset.tutorAction,chosen));
  menu.querySelector('button').focus({preventScroll:true});
});
document.addEventListener('pointerdown',event=>{if(!event.target.closest?.('#context'))tutorHideMenu();});
document.addEventListener('keydown',event=>{if(event.key==='Escape')tutorHideMenu();});
window.addEventListener('hashchange',tutorHideMenu);
window.addEventListener('resize',tutorHideMenu);
