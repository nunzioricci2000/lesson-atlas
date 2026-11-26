function audioButton(label){const b=$('[data-do="listen"]');if(b)b.innerHTML=icon('mic')+label}
function listen(){const s=currentSlide();if(!s)return;if(playing){stopAudio();audioButton(ui("Ascolta il ragionamento"));return}
 stopAudio();const token=voiceToken;playing=true;audioButton(ui("Interrompi"));const finish=()=>{if(voiceToken===token){playing=false;audioButton(ui("Ascolta il ragionamento"))}};
 const fallback=()=>{if(voiceToken!==token)return;if(!window.speechSynthesis){finish();toast(ui("Nessuna voce disponibile su questo dispositivo."));return}
 const u=new SpeechSynthesisUtterance(s.scene?.narration || [s.title,s.body,...s.points,s.example].join('. '));u.lang=atlasLocale;u.voice=speechSynthesis.getVoices().find(v=>v.lang.toLowerCase().startsWith(atlasLanguage))||null;u.rate=+st.speed||1;u.onend=finish;u.onerror=()=>{finish();toast(ui("La voce del dispositivo non è disponibile."))};speechSynthesis.speak(u)};
 if(course.audio){const a=new Audio();a.crossOrigin='anonymous';a.src=course.audio+'/'+s.sid+'.mp3?v='+encodeURIComponent(course.revision||1);mediaPlayer=a;a.playbackRate=+st.speed||1;a.onended=finish;a.play().catch(fallback)}else fallback()
}
function beforeNext(slide) {
 const next=flat[flat.indexOf(slide)+1];
 st.done[slide.sid]=true; scheduleNewReview(slide); saveState();
 if(studyPosition(slide).atEnd) finishSection(slide);
 else if(next) jump('read/'+next.sid);
}
function downloadBackup(){const url=URL.createObjectURL(new Blob([JSON.stringify({version:1,course:course.id,state:st},null,2)],{type:'application/json'})),a=document.createElement('a');a.href=url;a.download='Atlante-'+course.id+ui("-progressi.json");a.click();setTimeout(()=>URL.revokeObjectURL(url),1000)}
function validRecord(v){return typeof v==='object'&&v!==null&&!Array.isArray(v)}
function validateBackup(p){
 if(p.version!==1||p.course!==course.id||!validRecord(p.state))throw Error();
 const d=p.state,valid=sid=>typeof sid==='string'&&Object.hasOwn(byId,sid),validInt=n=>Number.isSafeInteger(n)&&n>=0;
 if(!validRecord(d.done)||!Object.keys(d.done).every(valid)||!Array.isArray(d.selection)||!d.selection.every(valid)||d.last&&!valid(d.last)||!Array.isArray(d.history)||!validRecord(d.media))throw Error();
 for(const h of d.history){if(!validRecord(h)||!validInt(h.total)||!validInt(h.score)||h.score>h.total||typeof h.title!=='string'||!Number.isFinite(Date.parse(h.when))||(h.after&&!valid(h.after))||!Array.isArray(h.review)||!h.review.every(r=>valid(r.sid)&&['mc','lab'].includes(r.type)&&(r.type!=='lab'||labs[byId[r.sid].sim])))throw Error()}
 for(const [lid,m] of Object.entries(d.media))if(!lesson(lid)||!validRecord(m)||typeof m.text!=='string'||typeof m.url!=='string'||(m.url&&!safeUrl(m.url)))throw Error();
 const q=d.activeQuiz;if(q){if(!Array.isArray(q.questions)||!validInt(q.at)||q.at>=q.questions.length||!Array.isArray(q.answers)||q.answers.length<q.at||q.answers.length>q.at+1||q.after&&!valid(q.after)||typeof q.title!=='string')throw Error();
 if(q.draftChoice!==undefined){const item=q.questions[q.at],slide=byId[item?.sid];
   const bound=item?.type==='lab'?labs[slide?.sim]?.values.length:slide?.quiz.options.length;
   if(!validInt(q.draftChoice)||!bound||q.draftChoice>=bound)throw Error();}
 for(const [i,item] of q.questions.entries()){if(!valid(item.sid))throw Error();const s=byId[item.sid];if(item.type==='lab'?!labs[s.sim]:item.type!=='mc'||!Array.isArray(item.order)||item.order.length!==s.quiz.options.length||new Set(item.order).size!==item.order.length||!item.order.every(n=>validInt(n)&&n<s.quiz.options.length))throw Error();const a=q.answers[i];if(a&&(!validInt(a.answer)||typeof a.ok!=='boolean'))throw Error()}}
 if(d.thoughts!==undefined&&(!validRecord(d.thoughts)||!Object.entries(d.thoughts).every(([id,value])=>valid(id)&&typeof value==='string'&&value.length<=1600)))throw Error();
 if(d.reviewDates!==undefined&&(!validRecord(d.reviewDates)||!Object.entries(d.reviewDates).every(([id,value])=>lesson(id)&&Number.isFinite(value)&&value>=0)))throw Error();
 const validSection=id=>valid(id)&&sectionSlide(byId[id]).sid===id;
 if(d.practiceAt!=null&&!validSection(d.practiceAt))throw Error();
 if(d.exerciseDrafts!==undefined&&(!validRecord(d.exerciseDrafts)||!Object.entries(d.exerciseDrafts).every(([id,value])=>validSection(id)&&typeof value==='string'&&value.length<=4000)))throw Error();
 if(d.exerciseReviews!==undefined&&(!validRecord(d.exerciseReviews)||!Object.entries(d.exerciseReviews).every(([id,value])=>validSection(id)&&value===true)))throw Error();
 if(d.reviewDrafts!==undefined&&(!validRecord(d.reviewDrafts)||!Object.entries(d.reviewDrafts).every(([id,value])=>lesson(id)&&typeof value==='string'&&value.length<=1600)))throw Error();
 if(d.tutorAttempts!==undefined&&!Array.isArray(d.tutorAttempts))throw Error();
 return {...d,speed:[.8,1,1.15,1.3,1.5].includes(d.speed)?d.speed:1}
}
document.addEventListener('click',event=>{
 const target=event.target.closest('[data-do],[data-answer]');if(!target)return;
 if(target.hasAttribute('data-answer')){if(st.activeQuiz?.answers[st.activeQuiz.at])return;quizChoice=+target.dataset.answer;st.activeQuiz.draftChoice=quizChoice;saveState();document.querySelectorAll('[data-answer]').forEach(b=>b.setAttribute('aria-pressed',String(+b.dataset.answer===quizChoice)));$('[data-do="grade"]').disabled=false;return}
 const [cmd,arg]=target.dataset.do.split(':');
 switch(cmd){
 case 'nav':if($('#sheet').open)$('#sheet').close();jump(arg);break;
 case 'resume':jump('resume/'+arg);break;
 case 'read':if($('#sheet').open)$('#sheet').close();jump('read/'+arg);break;
 case 'all-lessons':if($('#sheet').open)$('#sheet').close();chosenGroup='all';searchTerm='';jump('lessons');break;
 case 'group':chosenGroup=arg;searchTerm='';jump('lessons');break;
 case 'filter':chosenGroup=arg;render();break;
 case 'review':openReview(arg);break;
 case 'reviewsoon':postponeReview(arg,1);break;
 case 'reviewlater':postponeReview(arg,7);break;
 case 'exercisehelp':{
   const exercise=studyPosition(byId[arg]).section.exercise;
   openTutor('ask',exercise.prompt);
   $('#tutorQuestion').value=st.exerciseDrafts?.[arg]?ui("Controlla il primo passaggio del mio ragionamento."):ui("Dammi un indizio per iniziare.");
   break;
 }
 case 'outline':showOutline();break;
 case 'readtools':showReadTools();break;
 case 'practice':if(byId[arg]){if($('#sheet').open)$('#sheet').close();jump('practice/'+sectionSlide(byId[arg]).sid)}break;
 case 'checkexercise':if(byId[arg]){st.exerciseReviews||={};st.exerciseReviews[arg]=true;saveState();target.textContent=ui("Confronto completato");toast(ui("Esercitazione segnata come svolta."))}break;
 case 'next':beforeNext(byId[arg]);break;
 case 'lab':modal(labWidget(arg));break;
 case 'original':{const s=byId[arg],ref=course.sources[s.source],url=(localServer&&course.id==='01SQJYG'?'/pdf/'+encodeURIComponent(s.source):ref.url)+'#page='+s.page;modal(`<h2 class="dialogtitle">${ui("Dispensa originale")}</h2><p class="small">`+esc(s.source)+' · pp. '+s.page+'–'+s.endPage+`</p><iframe class="pdfreader" title="${ui("Pagine della dispensa originale")}" src="`+esc(url)+'"></iframe>'+sourceLink(s));break;}
 case 'listen':listen();break;
 case 'pickone':picked.add(arg);st.selection=[...picked];saveState();toast(ui("Scheda aggiunta alla selezione in Crea un test."));break;
 case 'tutor':openTutor('ask',String(getSelection()||''));break;
 case 'sectest':{const s=byId[arg],sec=lesson(s.lid).sections[s.sectionIndex];quizFrom(sec.slides,`${ui("Test ·")} `+sec.title,0,flat[flat.indexOf(sec.slides.at(-1))+1]?.sid);break}
 case 'startquiz':if(picked.size)quizFrom([...picked].map(id=>byId[id]),ui("Verifica personalizzata"),quizLimit);break;
 case 'grade':grade();break;
 case 'quiznext':quizNext();break;
 case 'media':media(arg);break;
 case 'selectedmedia':media($('#mediaLesson').value);break;
 case 'savemedia':{const url=$('#video-url').value.trim(),text=$('#transcript').value;if(url&&!safeUrl(url)){toast(ui("Inserisci un indirizzo HTTP o HTTPS valido."));break}
 st.media[arg]={url,text};saveState();if(!localWriteError){$('#sheet').close();toast(ui("Materiali salvati per questa lezione."))}break}
 case 'export':downloadBackup();break;
 }
});
document.addEventListener('input',e=>{if(e.target.id==='search'){searchTerm=e.target.value;$('#rows').innerHTML=lessonRows()}});
document.addEventListener('change',async e=>{
 const t=e.target;
 if(t.matches('[data-pick]')){for(const s of scope(t.dataset.pick,t.value)){if(t.checked)picked.add(s.sid);else picked.delete(s.sid)}st.selection=[...picked];saveState();syncPick()}
 if(t.id==='switchcourse'){location.href='?course='+encodeURIComponent(t.value)+'&lang='+atlasLanguage}
 if(t.id==='quiz-limit'){quizLimit=+t.value;syncPick()}
 if(t.matches('.labcontrol')){const widget=t.closest('.labwidget');updateLab(widget);if(widget.dataset.lab){st.labUse ||= {};st.labUse[widget.dataset.lab]=new Date().toISOString();saveState()}if(route==='test'&&t.closest('#main')&&st.activeQuiz&&!st.activeQuiz.answers[st.activeQuiz.at]){quizLabChanged=true;st.activeQuiz.draftChoice=+t.value;saveState();$('[data-do="grade"]').disabled=false}}
 if(t.id==='speechrate'){st.speed=+t.value;saveState();if(mediaPlayer)mediaPlayer.playbackRate=st.speed}
 if(t.id==='transcript-file'&&t.files[0]){if(t.files[0].size>1e6){toast(ui("Importa un file di testo inferiore a 1 MB."));return}$('#transcript').value=await t.files[0].text()}
 if(t.id==='restore'&&t.files[0]){try{if(t.files[0].size>8e6)throw Error();const next=validateBackup(JSON.parse(await t.files[0].text()));modal(`<h2 class="dialogtitle">${ui("Importa i progressi")}</h2><p>${ui("La copia comprende")} `+Object.keys(next.done).length+` ${ui("schede completate e")} `+next.history.length+` ${ui("test. Sostituirà i progressi di questo corso nel browser.")}</p><button class="primary space" id="confirm-restore">${ui("Importa la copia")}</button>`);$('#confirm-restore').onclick=()=>{st=next;picked=new Set(st.selection);saveState();render()}}catch{toast(ui("Copia non valida per questo corso."))}t.value=''}
});
$('.skip').addEventListener('click',event=>{event.preventDefault();$('#main').focus()});
$('#sheet').addEventListener('click',e=>{if(e.target===$('#sheet')){const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)e.target.close()}});
init().catch(()=>{$('#main').innerHTML=`<h1>${ui("Impossibile aprire il corso")}</h1><p>${ui("Per studiare sul computer avvia il file «Avvia Atlante.sh», oppure apri il link al sito.")}</p>`});

