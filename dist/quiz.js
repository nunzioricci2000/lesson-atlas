const box=(kind,id,caption)=>'<label><input type="checkbox" data-pick="'+kind+'" value="'+esc(id)+'"> '+esc(caption)+'</label>';
function builder(){
 return heading(ui("Componi un test"))+`<p class="muted space">${ui("Scegli moduli, lezioni, sezioni o singole schede. Le durate indicano il tempo di studio stimato.")}</p>`+(st.activeQuiz?'<div class="tools">'+btn(ui("Riprendi la verifica in corso"),'nav:test','primary')+'</div>':'')+'<section class="sectionbox builder">'+course.groups.map((g,i)=>'<details><summary>'+box('group',i,g.title+' · '+fmt(sum(groupSlides(g))))+'</summary>'+g.lessons.map(lid=>{const l=lesson(lid);return '<details><summary>'+box('lesson',lid,l.title+' · '+fmt(sum(items(l))))+'</summary>'+l.sections.map((s,si)=>'<details><summary>'+box('section',lid+'-'+si,s.title+' · '+fmt(sum(s.slides)))+'</summary><div class="slidechecks">'+s.slides.map(s=>box('slide',s.sid,s.title+' · '+s.minutes+' min')).join('')+'</div></details>').join('')+'</details>'}).join('')+'</details>').join('')+`</section><div class="stickyactions"><div><strong id="picked-summary"></strong><br><small id="quiz-estimate"></small></div><div class="actions"><label>${ui("Quesiti")} <select id="quiz-limit">`+[5,10,20,0].map(n=>'<option value="'+n+'" '+(n===quizLimit?'selected':'')+'>'+(n||ui("Tutti"))+'</option>').join('')+'</select></label>'+btn(ui("Genera test"),'startquiz','primary','quiz')+'</div></div>'
}
function scope(kind,id){switch(kind){case 'group':return groupSlides(course.groups[+id]);case 'lesson':return items(lesson(id));case 'section':{const [lid,i]=id.split('-');return lesson(lid).sections[i].slides}default:return [byId[id]].filter(Boolean)}}
function syncPick(){document.querySelectorAll('[data-pick]').forEach(box=>{const a=scope(box.dataset.pick,box.value),n=a.filter(s=>picked.has(s.sid)).length;box.checked=a.length===n;box.indeterminate=n>0&&n<a.length});const a=[...picked].map(id=>byId[id]).filter(Boolean),potential=a.length+new Set(a.filter(s=>s.sim).map(s=>s.sim)).size,count=Math.min(quizLimit||potential,potential);
 $('#picked-summary').textContent=a.length+(a.length===1?` ${ui("scheda ·")} `:` ${ui("schede ·")} `)+fmt(sum(a))+` ${ui("di studio")}`;$('#quiz-estimate').textContent=count+(count===1?` ${ui("quesito · circa")} `:` ${ui("quesiti · circa")} `)+count*2+` ${ui("min per la verifica")}`;$('[data-do="startquiz"]').disabled=!a.length}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function quizEdition(slide,attempt) {
 const revision=attempt.revision ?? 1;
 return revision===1 && slide.previousQuiz ? slide.previousQuiz : slide.quizVersions?.[revision] || slide.quiz;
}
function quizFrom(slides,title,limit,after=null){
 const pool=shuffle(slides.map(s=>({sid:s.sid,type:'mc',order:shuffle(s.quiz.options.map((_,i)=>i))})));
 const ids=new Set(),practical=shuffle(slides.filter(s=>s.sim&&labs[s.sim]&&!ids.has(s.sim)&&ids.add(s.sim)).map(s=>({type:'lab',sid:s.sid})));
 const max=Math.min(limit||Infinity,pool.length+practical.length),nLab=Math.min(practical.length,Math.max(1,Math.ceil(max/3))),questions=shuffle([...practical.slice(0,nLab),...pool.slice(0,max-nLab),...practical.slice(nLab,Math.max(nLab,max-pool.length))]);
 const launch=()=>{st.activeQuiz={revision:course.revision||1,title,questions,at:0,answers:[],after};quizChoice=null;quizLabChanged=false;saveState();if($('#sheet').open)$('#sheet').close();jump('test')};
 if(st.activeQuiz){modal(`<h2 class="dialogtitle">${ui("Sostituire la verifica in corso?")}</h2><p>${ui("Le risposte della verifica in corso saranno sostituite dalla nuova selezione.")}</p><div class="tools"><button class="primary" id="confirm-test">${ui("Avvia nuova verifica")}</button>`+btn(ui("Riprendi quella in corso"),'nav:test')+'</div>');$('#confirm-test').onclick=launch}else launch()
}
function quizTitle(attempt) {
 if (['Verifica personalizzata','Custom test'].includes(attempt.title)) return ui('Verifica personalizzata');
 if (!attempt.title.startsWith('Test · ')) return attempt.title;
 const item=attempt.questions?.[0]||attempt.review?.[0];
 const slide=byId[item?.sid];
 return slide?'Test · '+lesson(slide.lid).sections[slide.sectionIndex].title:attempt.title;
}
function quizPage(){
 const q=st.activeQuiz;if(!q){const h=st.history.at(-1);return heading(ui("Verifica"))+(h?`<div class="quizblock"><div class="eyebrow">${ui("Verifica completata")}</div><h2>`+h.score+` ${ui("corrette su")} `+h.total+'</h2><p>'+esc(quizTitle(h))+'</p><div class="space">'+(h.review||[]).map(r=>{let s=byId[r.sid];return s?'<div class="feedback '+(r.ok?'':'wrong')+'"><b>'+(r.ok?ui("✓ Corretta"):ui("Da ripassare"))+'</b> · '+esc(s.title)+'<br>'+esc(r.type==='lab'?labs[s.sim].explain:quizEdition(s,h).why)+'</div>':''}).join('')+'</div><div class="actions">'+(h.after?btn(ui("Continua il percorso"),'read:'+h.after,'primary'):'')+btn(ui("Crea un altro test"),'nav:builder')+'</div></div>':btn(ui("Componi una verifica"),'nav:builder','primary'))}
 const item=q.questions[q.at],s=byId[item.sid],a=q.answers[q.at],isLab=item.type==='lab',question=quizEdition(s,q);quizChoice=a?.answer??q.draftChoice??null;quizLabChanged=isLab&&Number.isInteger(q.draftChoice);
 return heading(quizTitle(q))+`<div class="quizblock"><div class="eyebrow">${ui("Quesito")} `+(q.at+1)+` ${ui("di")} `+q.questions.length+' · '+(isLab?ui("Esercizio pratico"):ui("Scelta multipla"))+'</div>'+(isLab?labWidget(s.sim,'exercise'):'<h2>'+esc(question.q)+'</h2>'+item.order.map((idx,i)=>'<button class="option" data-answer="'+idx+'" aria-pressed="'+(idx===quizChoice)+'" '+(a?'disabled':'')+'><span>'+String.fromCharCode(65+i)+'</span>'+esc(question.options[idx])+'</button>').join(''))+(a?'<div class="feedback '+(a.ok?'':'wrong')+'" role="status"><b>'+(a.ok?ui("Risposta corretta"):ui("Da rivedere"))+'</b><br>'+esc(isLab?labs[s.sim].explain:question.why)+(isLab?'':`<br>${ui("Risposta:")} `+esc(question.options[question.correct]))+'</div><div class="actions">'+btn(q.at===q.questions.length-1?ui("Vedi risultato"):ui("Quesito successivo"),'quiznext','primary')+'</div>':("<div class=\"space\"><button class=\"primary\" data-do=\"grade\""+(quizChoice==null?" disabled":"")+">" + ui("Verifica risposta") + "</button></div>"))+'</div>'
}
function restoreQuizLab() {
 const q=st.activeQuiz;
 if(route!=='test'||q?.questions[q.at]?.type!=='lab') return;
 const graded=q.answers[q.at], choice=graded?.answer??q.draftChoice;
 if (!Number.isInteger(choice)) return;
 const element=$('.labwidget'), control=element.querySelector('select');
 control.value=choice;control.disabled=Boolean(graded);updateLab(element);
}
function grade(){const q=st.activeQuiz;if(!q||q.answers[q.at])return;const item=q.questions[q.at],s=byId[item.sid],lab=item.type==='lab';if(lab&&!quizLabChanged||!lab&&quizChoice==null)return;
 const answer=lab?+$('.labcontrol').value:quizChoice;delete q.draftChoice;q.answers[q.at]={answer,ok:lab?labs[s.sim].accept.includes(answer):answer===quizEdition(s,q).correct};saveState();render()}
function quizNext(){const q=st.activeQuiz;if(!q||!q.answers[q.at])return;if(q.at+1===q.questions.length){st.history.push({revision:q.revision,when:new Date().toISOString(),title:q.title,score:q.answers.filter(a=>a.ok).length,total:q.questions.length,review:q.questions.map((x,i)=>({sid:x.sid,type:x.type,ok:q.answers[i].ok})),after:q.after});st.activeQuiz=null}else q.at++;saveState();render()}

