function studyHeader() {
  return `<button class="study-exit" data-do="nav:home" aria-label="${ui("Torna al corso")} `+esc(course.title)+'"><img src="mark.svg" alt="">'+esc(course.shortTitle || course.title)+'</button>'+
    `<nav aria-label="${ui("Comandi di studio")}">`+btn(ui("Indice"),'outline','study-link','book')+
    (route==='read'?btn(ui("Strumenti"),'readtools','study-link','menu'):'')+'</nav>';
}

function showOutline() {
  const slide=currentSlide(), chapter=lesson(slide.lid);
  modal(`<p class="folio-label">${ui("Lezione")} `+esc(chapter.id)+'</p><h2 class="dialogtitle">'+esc(chapter.title)+'</h2>'+
    (chapter.opening?'<p class="outline-intro">'+esc(chapter.opening)+'</p>':'')+
    `<nav class="chapter-index" aria-label="${ui("Indice della lezione")}">`+chapter.sections.map(section=>
      '<section><h3>'+esc(section.title)+'</h3><small>'+fmt(sum(section.slides))+'</small>'+
      section.slides.map(item=>'<button data-do="read:'+esc(item.sid)+'"'+(route==='read'&&item===slide?' aria-current="page"':'')+'>'+
        esc(item.title)+(done(item)?' '+icon('check'):'')+'</button>').join('')+
      (section.exercise?btn(ui("Esercitazione scritta"),'practice:'+section.slides[0].sid,'index-practice'):'')+'</section>').join('')+'</nav>'+
    btn(ui("Tutte le lezioni"),'all-lessons','ghost'));
}

function showReadTools() {
  const slide=currentSlide();
  modal(`<h2 class="dialogtitle">${ui("Strumenti di lettura")}</h2><div class="study-tools">`+
    '<div class="tools">'+btn(playing?ui("Interrompi"):ui("Ascolta il ragionamento"),'listen','ghost','mic')+
    `<label>${ui("Velocità")} <select id="speechrate">`+[.8,1,1.15,1.3,1.5].map(speed=>
      '<option value="'+speed+'" '+(+st.speed===speed?'selected':'')+'>'+speed+'×</option>').join('')+'</select></label></div>'+
    '<div>'+btn(ui("Chiedi a Codex"),'tutor','ghost','idea')+`<p class="small">${ui("Puoi anche selezionare una frase e aprire il menu contestuale.")}</p></div>`+
    '<div class="tools">'+btn(ui("Aggiungi la scheda al test"),'pickone:'+slide.sid,'ghost')+'</div>'+
    '<div class="source-tools">'+glossaryLink(slide)+sourceLink(slide)+btn(ui("Sfoglia la dispensa"),'original:'+slide.sid,'chip')+
    btn(ui("Video e trascrizione"),'media:'+slide.lid,'chip')+`<p class="small">${ui("Le pagine indicate documentano il tema della scheda. Gli esempi svolti sono elaborazioni didattiche di Atlante.")}</p></div></div>`);
}

function studyPosition(slide) {
  const chapter=lesson(slide.lid), section=chapter.sections[slide.sectionIndex];
  return {chapter,section,first:!slide.sectionIndex&&!slide.slideIndex,atEnd:slide===section.slides.at(-1)};
}

function reader(id, resuming=false) {
  const slide=byId[id]||byId[st.last]||flat[0];
  const {chapter,section,first,atEnd}=studyPosition(slide);
  readId=slide.sid; st.last=slide.sid; delete st.practiceAt; saveState();
  const previous=flat[flat.indexOf(slide)-1];
  const opener=first&&chapter.opening;
  const orientation=opener?`<header class="chapter-opening"><p class="folio-label">${ui("Lezione")} `+esc(chapter.id)+'</p>'+
    '<h1>'+esc(chapter.title)+'</h1><p>'+esc(chapter.opening)+'</p></header>':'';
  const reference='<p class="section-line">'+(opener?'':esc(chapter.title)+' <span aria-hidden="true">/</span> ')+esc(section.title)+'</p>';
  const bridge=!opener&&!slide.slideIndex&&section.bridge?'<p class="section-bridge">'+esc(section.bridge)+'</p>':'';
  const recap=resuming&&slide.slideIndex>0
    ? (previous?.lid===slide.lid&&done(previous)?previous.scene?.narration:section.bridge) : '';
  const reentry=recap?`<aside class="reentry"><strong>${ui("Da dove riprendiamo")}</strong><p>`+esc(recap)+'</p></aside>':'';
  const slideLab=slide.sim&&labs[slide.sim]&&!slide.scene?.experiment?
    `<details class="practice-lab"><summary>${ui("Esplora il simulatore ·")} `+esc(labs[slide.sim].title)+'</summary>'+labWidget(slide.sim)+'</details>':'';
  return '<div class="folio">'+orientation+'<article class="study-text">'+reference+bridge+reentry+
    slideLesson(slide,opener?'h2':'h1')+slideLab+'</article>'+
    '<footer class="reading-end"><small>'+fmt(slide.minutes)+` ${ui("di lettura ·")} `+(slide.slideIndex+1)+` ${ui("di")} `+section.slides.length+` ${ui("nella sezione")}</small>`+
    `<nav aria-label="${ui("Continua la lettura")}">`+(previous?btn(ui("Indietro"),'read:'+previous.sid,'study-link'):'')+
    btn(atEnd?ui("Concludi la sezione"):ui("Continua"),'next:'+slide.sid,'primary')+'</nav></footer></div>';
}

function sectionSlide(slide) {
  return lesson(slide.lid).sections[slide.sectionIndex].slides[0];
}
function practicePage(id) {
  const entry=byId[id];
  if(!entry) return reader(st.last);
  const {chapter,section}=studyPosition(entry), first=section.slides[0], exercise=section.exercise;
  if(!exercise) return reader(entry.sid);
  readId=entry.sid; st.practiceAt=first.sid;
  if(!section.slides.some(s=>s.sid===st.last)) st.last=entry.sid;
  saveState();
  const drafts=st.exerciseDrafts||{}, checked=st.exerciseReviews?.[first.sid], next=flat[flat.indexOf(section.slides.at(-1))+1];
  const legacy=section.slides.filter(s=>st.thoughts?.[s.sid]?.trim());
  return `<article class="folio practice-page"><p class="folio-label">${ui("Esercitazione scritta ·")} `+esc(chapter.title)+'</p>'+
    '<h1>'+esc(section.title)+'</h1><p class="practice-question">'+esc(exercise.prompt)+'</p>'+
    `<label class="thought"><span>${ui("Il tuo ragionamento")}</span><textarea rows="5" maxlength="4000" id="exercise-draft" data-section="`+esc(first.sid)+'">'+esc(drafts[first.sid]||'')+'</textarea></label>'+
    '<p class="small" id="draft-status" role="status">'+(drafts[first.sid]?ui("Risposta salvata su questo dispositivo."):ui("La risposta si salva mentre scrivi."))+'</p>'+
    btn(ui("Discuti il ragionamento con il tutor"),'exercisehelp:'+first.sid,'study-link')+
    '<details class="exercise-solution"'+(checked?' open':'')+`><summary>${ui("Confronta con la soluzione svolta")}</summary>`+
    '<p>'+esc(exercise.solution)+'</p>'+btn(checked?ui("Confronto completato"):ui("Segna come svolta"),'checkexercise:'+first.sid,'ghost')+'</details>'+
    (legacy.length?`<details class="exercise-solution"><summary>${ui("Le tue ipotesi della versione precedente")}</summary>`+legacy.map(s=>
      '<h3>'+esc(s.scene?.prompt||s.title)+'</h3><p>'+esc(st.thoughts[s.sid])+'</p>').join('')+'</details>':'')+
    `<footer class="reading-end"><nav aria-label="${ui("Navigazione esercitazione")}">`+btn(ui("Rileggi la sezione"),'read:'+first.sid,'study-link')+
    btn(next?ui("Continua lo studio"):ui("Torna al corso"),next?'read:'+next.sid:'nav:home','primary')+'</nav></footer></article>';
}
function finishSection(slide) {
  const {section}=studyPosition(slide), first=section.slides[0], next=flat[flat.indexOf(slide)+1];
  modal(`<p class="folio-label">${ui("Fine della sezione")}</p><h2 class="dialogtitle">`+esc(section.title)+'</h2>'+
    '<p class="outline-intro">'+section.slides.filter(done).length+` ${ui("di")} `+section.slides.length+` ${ui("schede completate.")}</p>`+
    '<div class="section-choices">'+(section.exercise?btn(ui("Esercitazione scritta"),'practice:'+first.sid,'ghost'):'')+
    btn(ui("Test di sezione"),'sectest:'+first.sid,'ghost','quiz')+
    btn(next?ui("Continua lo studio"):ui("Vedi i progressi"),next?'read:'+next.sid:'nav:progress','primary')+'</div>');
}
document.addEventListener('input',event=>{
  if(event.target.id!=='exercise-draft') return;
  const sid=event.target.dataset.section;
  st.exerciseDrafts||={}; st.exerciseDrafts[sid]=event.target.value.slice(0,4000);
  if(st.exerciseReviews) delete st.exerciseReviews[sid];
  const check=document.querySelector('[data-do^="checkexercise:"]');
  if(check)check.textContent=ui("Segna come svolta");
  saveState();
  if(!localWriteError) $('#draft-status').textContent=ui("Risposta salvata su questo dispositivo.");
});
