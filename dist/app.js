'use strict';
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const svgPaths={home:'M3 10l9-7 9 7v10h-6v-6H9v6H3z',book:'M3 4c4-1 6 0 9 2 3-2 5-3 9-2v14c-3-1-6 0-9 2-3-2-6-3-9-2z M12 6v14',lab:'M8 3h8 M10 3v6l-6 10q-1 2 2 2h12q3 0 2-2L14 9V3 M7 15h10',check:'M4 12l5 5L20 6',quiz:'M7 5H4v16h15V5h-3 M8 3h7v4H8z M7 13l2 2 6-6',time:'M12 3a9 9 0 1 0 .01 0 M12 7v5l4 2',folder:'M3 6h7l2 3h9v11H3z',chart:'M3 20h18 M6 17v-5 M12 17V8 M18 17V4',cap:'M2 9l10-5 10 5-10 5z M6 12v5q6 4 12 0v-5',play:'M8 4l11 8-11 8z',layers:'M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5',mic:'M12 15a4 4 0 0 0 4-4V6a4 4 0 0 0-8 0v5a4 4 0 0 0 4 4 M5 11a7 7 0 0 0 14 0 M12 18v4',idea:'M8 15q-7-10 4-12 11 2 4 12l-2 3h-4z M10 21h4',menu:'M3 6h18 M3 12h18 M3 18h18',user:'M12 3a4 4 0 1 0 .01 0 M4 21v-2a8 8 0 0 1 16 0v2',source:'M5 3h10l4 4v14H5z M14 3v5h5 M8 13h8 M8 16h6'};
const icon=k=>'<svg aria-hidden="true" width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="'+(svgPaths[k]||svgPaths.book)+'"/></svg>';
const btn=(label,action,cls='ghost',image='')=>'<button class="'+cls+'" data-do="'+esc(action)+'">'+(image?icon(image):'')+esc(label)+'</button>';
const fmt=n=>n>=60?Math.floor(n/60)+' h'+(n%60?' '+n%60+' min':''):n+' min';
const sum=a=>a.reduce((n,s)=>n+s.minutes,0);
const menu=[['home',ui("Panoramica"),'home'],['lessons',ui("Lezioni"),'book'],['labs',ui("Simulatori"),'lab'],['builder',ui("Crea un test"),'quiz'],['progress',ui("Progressi"),'chart'],['resources',ui("Fonti e materiali"),'folder']];
let course,flat=[],byId={},st,route='home',localTutor=false,localServer=false,searchTerm='',chosenGroup='all',readId=null,mediaPlayer=null,playing=false,voiceToken=0,localWriteError=false;
let picked=new Set(),quizChoice=null,quizLabChanged=false,quizLimit=10;
const key=()=> 'atlante:v1:'+course.id;
function saveState(){try{localStorage.setItem(key(),JSON.stringify(st));localWriteError=false}catch{localWriteError=true;toast(ui("Salvataggio sul browser non disponibile. Esporta i progressi dalla pagina Progressi."))}}
const currentSlide=()=>byId[readId]||null;
const done=s=>!!st.done[s.sid];
const items=l=>flat.filter(s=>s.lid===l.id);
const lesson=id=>course.lessons.find(l=>l.id===id);
const groupSlides=g=>flat.filter(s=>g.lessons.includes(s.lid));
const pct=arr=>arr.length?Math.round(100*arr.filter(done).length/arr.length):0;
const progressbar=arr=>'<div class="progressbar"><span style="width:'+pct(arr)+'%"></span></div>';
const jump=(path)=>{if(location.hash==='#'+path)render();else location.hash=path};
const modal=html=>{const d=$('#sheet');$('#panel').innerHTML=html;d.setAttribute('aria-label',$('#panel').querySelector('h2,h3')?.textContent||ui("Strumenti di studio"));if(!d.open)d.showModal();$('#panel').querySelectorAll('.labwidget').forEach(updateLab)};
function toast(msg){$('#notice').textContent=msg;clearTimeout(toast.timer);toast.timer=setTimeout(()=>$('#notice').textContent='',4500)}
function readState(){let saved={};try{saved=JSON.parse(localStorage.getItem(key()))||{}}catch{}return Object.assign({done:{},last:null,history:[],media:{},selection:[],activeQuiz:null,voice:'',speed:1},saved)}
async function init(){
 const id=new URLSearchParams(location.search).get('course'),entry=courseCatalog.find(c=>c.id===id)||courseCatalog[0];
 const file=atlasLanguage==='it'?entry.file:entry.translations?.[atlasLanguage];
 if(!file){openLanguage('it',true);return}
 const r=await fetch(file);
 if(!r.ok)throw Error(ui("Corso non disponibile"));
 course=await r.json();
 try { localStorage.setItem(languagePreferenceKey,atlasLanguage); } catch {}
 document.querySelector('.skip').textContent=ui('Vai al contenuto');
 document.querySelector('.closebar button').setAttribute('aria-label',ui('Chiudi finestra'));
 registerCaseExercises(course);
 for(const l of course.lessons)l.sections.forEach((sec,si)=>sec.slides.forEach((s,ni)=>{s.sid=l.id+'-'+si+'-'+ni;s.lid=l.id;s.sectionIndex=si;s.slideIndex=ni;flat.push(s);byId[s.sid]=s}));
 st=readState();picked=new Set((st.selection||[]).filter(id=>byId[id]));
 if(['127.0.0.1','localhost'].includes(location.hostname)){try{let r=await fetch('/api/status');if(r.ok){let res=await r.json();localServer=true;localTutor=!!res.codex}}catch{}}
 window.addEventListener('hashchange',()=>{render();$('#main').focus({preventScroll:true})});render()
}
function stopAudio(){voiceToken++;if(mediaPlayer){mediaPlayer.pause();mediaPlayer=null}window.speechSynthesis?.cancel();playing=false}
function render(){
 stopAudio();$('#context').hidden=true;if($('#sheet').open)$('#sheet').close();
 let [view,arg,action,selection]=location.hash.slice(1).split('/');route=view||'home';if(route==='tutor'){route='read'}
 if(route==='practice'&&(!byId[arg]||!studyPosition(byId[arg]).section.exercise))route='read';
 const resuming=route==='resume';
 if(resuming){route='read';history.replaceState(null,'','#read/'+encodeURIComponent(byId[arg]?.sid||st.last||flat[0].sid))}
 const studying=route==='read'||route==='practice';
 $('#shell').classList.toggle('study-mode',studying);
 $('#rail').hidden=studying;
 const active=studying?'lessons':route==='test'?'builder':route;
 const nav=(v,label,i)=>'<button data-do="nav:'+v+'" class="navbtn '+(active===v?'active':'')+'" '+(active===v?'aria-current="page"':'')+'>'+icon(i)+esc(label)+'</button>';
 $('#rail').innerHTML=studying?'':`<button class="brand" data-do="nav:home"><img alt="" src="mark.svg">Atlante</button><div class="subbrand">${ui("STUDIO INTERATTIVO")}</div><nav aria-label="${ui("Menu principale")}"><div class="navhead">${ui("Studio")}</div>`+menu.slice(0,4).map(m=>nav(...m)).join('')+`<div class="navhead">${ui("Biblioteca")}</div>`+menu.slice(4).map(m=>nav(...m)).join('')+'</nav><div class="railfoot">'+icon('cap')+`<strong>${ui("Studio personale")}</strong>`+esc(course.provider)+'</div>';
 const title=menu.find(m=>m[0]===active)?.[1]||ui("Panoramica");
 $('#top').innerHTML=studying?studyHeader():'<div class="crumb">'+icon('layers')+`<span>${ui("Spazio di studio")}</span> / <b>`+esc(title)+'</b></div><span class="tag">'+esc(course.id)+'</span>'+(courseCatalog.length>1?`<select id="switchcourse" aria-label="${ui("Cambia materia")}">`+courseCatalog.map(c=>'<option value="'+esc(c.id)+'" '+(c.id===course.id?'selected':'')+'>'+esc(c.title)+'</option>').join('')+'</select>':'');
 $('#top').insertAdjacentHTML('beforeend',languagePicker());
 const pages={home,lessons:lessonList,read:()=>reader(arg,resuming),practice:()=>practicePage(arg),labs:gallery,builder,progress,resources,test:quizPage};
 $('#main').innerHTML=(pages[route]||home)();document.title=(studying&&currentSlide()?lesson(currentSlide().lid).title:title)+' · Atlante';$('#main').querySelectorAll('.labwidget').forEach(updateLab);
 if(route==='read')window.enhanceStudyPage?.(currentSlide(),atlasLanguage);
 if(route==='practice')window.enhancePracticeVocabulary?.(currentSlide(),atlasLanguage);
 initExperiments();restoreQuizLab();if(route==='builder')syncPick();if(view==='tutor'&&currentSlide()&&['ask','example','question','simulator'].includes(action)){let sel='';try{sel=decodeURIComponent(selection||'')}catch{}openTutor(action,sel)}
 window.scrollTo(0,0)
}
const heading=(title,sub='')=>'<div class="pagehead"><h1>'+esc(title)+'</h1>'+sub+'</div>';
const meta=(ico,v)=>'<span>'+icon(ico)+esc(v)+'</span>';
function home(){
 const last=byId[st.last], exercise=byId[st.practiceAt], target=exercise||last||flat[0];
 const current=lesson(target.lid), section=current.sections[target.sectionIndex];
 const resumeText=exercise?ui("Riprendi l’esercitazione"):last?ui("Riprendi lo studio"):ui("Inizia il percorso");
 const subtitle=exercise?section.title:last?last.title:current.title;
 return '<div class="course-home"><header class="course-cover"><p class="folio-label">'+esc(course.provider)+' · '+esc(course.year)+'</p>'+
   '<h1>'+esc(course.title)+'</h1>'+(course.introduction?'<p class="cover-intro">'+esc(course.introduction)+'</p>':'')+
   '<div class="start-line">'+btn(resumeText,(exercise?'practice:':last?'resume:':'read:')+target.sid,'primary','play')+
   `<span>${ui("Lezione")} `+esc(current.id)+' · '+esc(subtitle)+'</span></div></header>'+
   (st.activeQuiz?'<div class="home-saved">'+btn(ui("Riprendi il test in corso"),'nav:test','ghost','quiz')+'</div>':'')+
   reviewCard()+`<section class="course-contents"><div class="linehead"><h2>${ui("Il percorso")}</h2>`+btn(ui("Tutte le lezioni"),'all-lessons','study-link')+'</div>'+
   course.groups.map((group,i)=>'<button class="course-group" data-do="group:'+i+'"><strong>'+esc(group.title)+'</strong>'+
     '<span>'+group.lessons.length+(group.lessons.length===1?` ${ui("lezione")}`:` ${ui("lezioni")}`)+' · '+fmt(sum(groupSlides(group)))+'</span></button>').join('')+'</section></div>';
}
function lessonRows(){const g=course.groups[+chosenGroup];return course.lessons.filter(l=>(chosenGroup==='all'||g?.lessons.includes(l.id))&&[l.title,l.id,l.drivingQuestion||'',...l.sections.map(s=>s.title),...items(l).map(s=>s.title)].join(' ').toLowerCase().includes(searchTerm.toLowerCase())).map(l=>{let arr=items(l);return '<button class="lessonrow" data-do="read:'+(arr.find(s=>!done(s))||arr[0]).sid+'"><div class="flexline"><span class="number">'+esc(l.id)+'</span><div><strong>'+esc(l.title)+'</strong>'+(l.drivingQuestion?'<div class="lesson-brief">'+esc(l.drivingQuestion)+'</div>':'')+'<small>'+l.sections.length+` ${ui("sezioni ·")} `+arr.length+` ${ui("schede")}</small></div></div><div class="meta">`+meta('time',fmt(sum(arr)))+(pct(arr)===100?icon('check'):'')+'</div></button>'}).join('')||`<p>${ui("Nessuna lezione corrisponde alla ricerca.")}</p>`}
function lessonList(){return heading(ui("Lezioni"),'<span class="tag">'+course.lessons.length+` ${ui("blocchi tematici")}</span>`)+`<div class="tools"><input class="search" id="search" aria-label="${ui("Cerca una lezione")}" placeholder="${ui("Cerca per argomento…")}" value="`+esc(searchTerm)+'"></div><div class="filters">'+btn(ui("Tutti"),'filter:all','chip '+(chosenGroup==='all'?'on':''))+course.groups.map((g,i)=>btn(g.title,'filter:'+i,'chip '+(chosenGroup===String(i)?'on':''))).join('')+'</div><div id="rows" class="list">'+lessonRows()+'</div>'}
function sourceLink(s){const ref=course.sources[s.source],url=localServer&&course.id==='01SQJYG'?'/pdf/'+encodeURIComponent(s.source):ref?.url;return url?'<a class="source-link" target="_blank" rel="noopener" href="'+esc(url)+'#page='+s.page+'">'+esc(s.source)+' · pp. '+s.page+'–'+s.endPage+'</a>':''}
function gallery(){return heading(ui("Simulatori"))+'<div class="gallery">'+Object.entries(labs).map(([id,l])=>'<section class="itembox"><div class="eyebrow">'+icon('lab')+'</div><h3>'+esc(l.title)+'</h3><p>'+esc(l.intro)+'</p>'+btn(ui("Apri simulatore"),'lab:'+id,'ghost')+'</section>').join('')+'</div>'}
function progress(){const written=Object.keys(st.exerciseReviews||{}).length,explored=Object.keys(st.labUse||{}).filter(id=>labs[id]).length,answered=(st.tutorAttempts||[]).length;return heading(ui("I tuoi progressi"))+`<div class="sectionbox"><h2 class="head2">${ui("Attività pratiche")}</h2><p class="space">`+explored+(explored===1?` ${ui("simulatore esplorato")}`:` ${ui("simulatori esplorati")}`)+' · '+written+(written===1?` ${ui("esercitazione scritta svolta ·")} `:` ${ui("esercitazioni scritte svolte ·")} `)+answered+(answered===1?` ${ui("risposta")}`:` ${ui("risposte")}`)+` ${ui("nel tutor")}</p></div>`+`<div class="sectionbox"><div class="linehead"><h2>${ui("Percorso completato")}</h2><b>`+pct(flat)+'%</b></div>'+course.groups.map(g=>'<div class="stats"><div><strong>'+esc(g.title)+'</strong><span>'+groupSlides(g).filter(done).length+' / '+groupSlides(g).length+'</span></div>'+progressbar(groupSlides(g))+'</div>').join('')+`</div><div class="sectionbox"><h2 class="head2">${ui("Verifiche svolte")}</h2>`+(st.history.length?'<ol class="history">'+[...st.history].reverse().map(h=>'<li><b>'+esc(quizTitle(h))+'</b> · '+h.score+' / '+h.total+' · '+esc(new Date(h.when).toLocaleString(atlasLocale))+'</li>').join('')+'</ol>':`<p class="space">${ui("I risultati compariranno qui dopo la prima verifica.")}</p>`)+`</div><div class="sectionbox"><h2 class="head2">${ui("Copia dei progressi")}</h2><p class="space">${ui("Le schede completate, i test e i materiali associati sono salvati in questo browser. Puoi trasferirli con una copia JSON.")}</p><div class="actions">`+btn(ui("Esporta copia"),'export')+`<label class="ghost">${ui("Importa copia")} <input id="restore" type="file" accept=".json,application/json"></label></div></div>`}
function resources(){return heading(ui("Fonti e materiali"))+`<section class="sectionbox"><h2 class="head2">${ui("Materiale del corso")}</h2><p class="space">`+esc(course.mediaNote||'')+'</p><p class="space">'+glossaryLink()+' · <a href="credits.html">'+localText('Crediti delle voci','Voice credits')+'</a></p><a href="'+esc(course.url)+`" target="_blank" rel="noopener">${ui("Pagina ufficiale del corso")}</a> · `+(course.guide?'<a href="'+esc(course.guide)+`" target="_blank" rel="noopener">${ui("Scheda e bibliografia")}</a>`:'')+(course.portal?' · <a href="'+esc(course.portal)+`" target="_blank" rel="noopener">${ui("Portale della Didattica")}</a>`:'')+`<div class="space">${ui("Associa una registrazione o una trascrizione al blocco tematico corrispondente.")}</div><div class="tools"><select aria-label="${ui("Lezione del materiale")}" id="mediaLesson">`+course.lessons.map(l=>'<option value="'+esc(l.id)+'">'+esc(l.id+' · '+l.title)+'</option>').join('')+'</select>'+btn(ui("Apri materiali"),'selectedmedia')+`</div></section><section class="sectionbox"><h2 class="head2">${ui("Libri indicati dal corso")}</h2><ul class="booklist">`+course.books.map(b=>'<li>'+esc(b)+'</li>').join('')+'</ul>'+(course.overview?sourceLink({source:course.overview,page:6,endPage:7}):'')+`</section><section class="sectionbox"><h2 class="head2">${ui("Dispense originali")}</h2><ul>`+Object.keys(course.sources).sort().map(k=>'<li>'+sourceLink({source:k,page:1,endPage:course.sources[k].pages})+'</li>').join('')+'</ul></section>'}
function media(id){const l=lesson(id),m=st.media[id]||{};modal('<h2 class="dialogtitle">'+esc(l.title)+`</h2><div class="source-fields"><label>${ui("Collegamento alla videolezione")}<input type="url" id="video-url" placeholder="https://…" value="`+esc(m.url||'')+'"></label>'+(safeUrl(m.url)?'<a target="_blank" rel="noopener" href="'+esc(m.url)+`">${ui("Guarda la videolezione")}</a>`:'')+`<label>${ui("Trascrizione")}<textarea id="transcript" placeholder="${ui("Incolla il testo o importa un file")}">`+esc(m.text||'')+`</textarea></label><label>${ui("Importa TXT, SRT o VTT")}<input type="file" accept=".txt,.srt,.vtt" id="transcript-file"></label>`+btn(ui("Salva materiali"),'savemedia:'+id,'primary')+'</div>')}
function safeUrl(url){try{return ['https:','http:'].includes(new URL(url).protocol)}catch{return false}}

