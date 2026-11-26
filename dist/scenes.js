// Teaching scenes are optional. A course without them uses the original reader.
function evidenceTable(table) {
  if (!table) return '';
  const headers = table.headers.map(label => '<th scope="col">' + esc(label) + '</th>').join('');
  const rows = table.rows.map(row => '<tr>' + row.map((cell,i) => i
    ? '<td>' + esc(cell) + '</td>' : '<th scope="row">' + esc(cell) + '</th>').join('') + '</tr>').join('');
  return `<div class="evidence-scroll" tabindex="0" role="region" aria-label="${ui("Tabella del caso")}"><table class="evidence"><caption>` +
    esc(table.caption) + '</caption><thead><tr>' + headers + '</tr></thead><tbody>' + rows + '</tbody></table></div>';
}
function slideLesson(slide, headingTag='h2') {
  const scene=slide.scene||{};
  const heading='<'+headingTag+'>'+esc(slide.title)+'</'+headingTag+'>';
  const paragraph=(content,style)=>content?'<p class="'+style+'">'+esc(content)+'</p>':'';
  const points=slide.points?.length?'<ul class="reasoning-points">'+
    slide.points.map(point=>'<li>'+esc(point)+'</li>').join('')+'</ul>':'';
  const counterexample=scene.counterexample?`<aside class="counterexample" aria-label="${ui("Controesempio svolto")}">`+
    `<h3>${ui("Un controesempio")}</h3><p>`+esc(scene.counterexample)+'</p></aside>':'';
  const experiments={calendar:calendarExperiment,baseline:baselineExperiment,deploy:deployExperiment};
  if(course.phoneCase)experiments.calls=callsExperiment;
  const experiment=Object.hasOwn(experiments,scene.experiment)?experiments[scene.experiment]():'';
  return '<div id="slidecontent" class="scene">'+heading+paragraph(scene.lead,'lead')+
    evidenceTable(scene.table)+paragraph(slide.body,'reasoning')+points+paragraph(slide.example,'scene-application')+
    paragraph(scene.reveal,'scene-reveal')+counterexample+'</div>'+
    (experiment?`<details class="practice-lab"><summary>${ui("Esplora i dati del caso")}</summary>`+experiment+'</details>':'');
}

function deployExperiment() {
  return `<section class="experiment" id="deploy-lab"><h3>${ui("Lo stesso codice, un traffico diverso")}</h3>`+
    `<p>${ui("Il tasso di errore delle letture resta all’1% e quello delle scritture al 5%. Le due categorie coprono tutte le 1.000 richieste.")}</p>`+
    `<label for="read-share">${ui("Quota di letture")}</label> <output id="share-value" for="read-share"></output>`+
    '<input id="read-share" type="range" min="0" max="100" step="1" value="20">'+
    '<div class="deploy-track" aria-hidden="true"><span></span></div><div class="experiment-result" aria-live="polite"></div></section>';
}
function drawDeploy(el) {
  const pctReads=Number(el.querySelector('input').value), reads=pctReads*10, writes=1000-reads;
  const readErrors=reads*.01, writeErrors=writes*.05;
  const format=value=>value.toLocaleString(atlasLocale,{maximumFractionDigits:2});
  el.querySelector('output').value=pctReads+'%';
  el.querySelector('.deploy-track span').style.width=pctReads+'%';
  el.querySelector('.experiment-result').innerHTML='<p>'+reads+` ${ui("letture ·")} `+writes+` ${ui("scritture")}</p>`+
    '<p><strong>'+format((readErrors+writeErrors)/10)+`%</strong> ${ui("di errori attesi in totale.")}</p>`+
    '<p>'+format(readErrors)+` ${ui("errori attesi dalle letture +")} `+format(writeErrors)+` ${ui("dalle scritture su 1.000 richieste.")}</p>`;
}

function calendarExperiment() {
  return `<section class="experiment" id="calendar-lab"><h3>${ui("Quali mesi sta sommando la query?")}</h3>`+
    `<p>${ui("Confronta le due finestre che terminano a giugno. Le celle evidenziate contribuiscono al totale.")}</p>`+
    `<fieldset><legend>${ui("Finestra")}</legend><label><input type="radio" name="frame" value="rows" checked> ${ui("Ultime tre righe")}</label>`+
    `<label><input type="radio" name="frame" value="range"> ${ui("Da aprile a giugno")}</label></fieldset>`+
    `<label class="checkline"><input type="checkbox" id="insert-april"> ${ui("Aggiungi una riga verificata: aprile = 0")}</label>`+
    '<div class="experiment-result" aria-live="polite"></div></section>';
}
function drawCalendar(el) {
  const present = el.querySelector('#insert-april').checked, isRows = el.querySelector(':checked[name=frame]').value==='rows';
  const values=[10,20,present?0:null,30,40], month=['Feb','Mar','Apr',ui("Mag"),ui("Giu")];
  const indices=values.map((v,i)=>v===null?-1:i).filter(i=>i>=0);
  const included = new Set(isRows?indices.slice(-3):indices.filter(i=>i>=2));
  const total = [...included].reduce((sum,i)=>sum+values[i],0);
  el.querySelector('.experiment-result').innerHTML='<div class="months">'+values.map((v,i)=>
    '<div class="month '+(included.has(i)?'included':'')+'"><span>'+month[i]+'</span><b>'+(v??'—')+
    '</b><small>'+(included.has(i)?ui("incluso"):v===null?ui("assente"):ui("escluso"))+'</small></div>').join('')+'</div>'+
    '<p><strong>'+total+'</strong> = '+[...included].map(i=>values[i]).join(' + ')+
    '. '+(present?ui("Aprile è presente con valore zero."):isRows?ui("Marzo entra perché aprile non ha una riga."):ui("Somma dei mesi osservati. Se aprile non è stato caricato, il totale reale resta da verificare."))+'</p>';
}
function baselineExperiment() {
  return `<section class="experiment" id="baseline-lab"><h3>${ui("Quando il tè smette di essere un indizio?")}</h3>`+
    `<p>${ui("In 100 scontrini, 10 contengono tè e 8 contengono sia tè sia miele. Varia il numero totale di scontrini con miele.")}</p>`+
    `<label for="base-count">${ui("Scontrini con miele su 100")}</label> <output for="base-count" id="base-value">20</output>`+
    '<input id="base-count" type="range" min="8" max="98" value="20" step="1">'+
    '<div class="experiment-result" aria-live="polite"></div></section>';
}
function drawBaseline(el) {
  const n=Number(el.querySelector('input').value);
  el.querySelector('output').value=n;
  const scale = new Intl.NumberFormat(atlasLocale,{maximumFractionDigits:2});
  el.querySelector('.experiment-result').innerHTML=plotLab({max:100,bars:[[ui("Con tè (%)"),80],[ui("Tutti (%)"),n]]})+
    '<p><strong>Lift '+scale.format(80/n)+'</strong> = 80% / '+n+'%. '+
    (n===80?ui("La frequenza è identica nei due gruppi."):n<80?ui("Il miele è più frequente nei carrelli con tè che nella clientela complessiva."):ui("Il miele è meno frequente nei carrelli con tè che nella clientela complessiva."))+'</p>';
}
function callsExperiment() {
  return `<section class="experiment" id="calls-lab"><h3>${ui("Il Veneto ha fatto o ricevuto queste chiamate?")}</h3>`+
    `<p>${ui("È il 1° luglio 2025 nel dataset del laboratorio Oracle. Un report deve dire da dove partono le chiamate; un secondo report vuole sapere dove arrivano. Usa le stesse righe per rispondere a entrambe le richieste.")}</p>`+
    `<div class="tools"><label>${ui("Regione del")} <select name="role"><option value="Caller">${ui("chiamante")}</option><option value="Receiver">${ui("destinatario")}</option></select></label>`+
    `<label>${ui("Conta")} <select name="metric"><option value="calls">${ui("chiamate · SUM(NumberOfCalls)")}</option><option value="rows">${ui("righe del fatto · COUNT(*)")}</option></select></label></div>`+
    '<div class="experiment-result" aria-live="polite"></div>'+
    '<a target="_blank" rel="noopener" class="source-link" href="'+esc(course.phoneCase.url)+`">${ui("Lab 01 · dati DW_Phones, facts, timedim e location")}</a></section>`;
}
function drawCalls(el) {
  const role=el.querySelector('[name=role]').value,metric=el.querySelector('[name=metric]').value;
  const bars=course.phoneCase.data[role][metric],total=bars.reduce((sum,b)=>sum+b[1],0);
  el.querySelector('.experiment-result').innerHTML=plotLab({bars,max:metric==='calls'?648:12})+
   '<p><strong>'+total.toLocaleString(atlasLocale)+(metric==='calls'?` ${ui("chiamate")}`:` ${ui("righe")}`)+`</strong> ${ui("in tutto.")} `+
   (metric==='rows'?ui("Ogni riga descrive un gruppo di chiamate."):role==='Caller'?ui("La regione segue la chiave del chiamante."):ui("La regione segue la chiave del destinatario."))+'</p>';
}
function initExperiments() {
  const setups=[
    ['deploy-lab','deploy-mix','input',drawDeploy],
    ['calendar-lab','calendar-gap','change',drawCalendar],
    ['baseline-lab','baseline-mix','input',drawBaseline],
    ['calls-lab','calls-role','change',drawCalls]
  ];
  for(const [id,labId,event,draw] of setups){
    const el=document.getElementById(id); if(!el)continue;
    draw(el);
    el.addEventListener(event,()=>{
      draw(el);
      if(!st.labUse?.[labId]){st.labUse||={};st.labUse[labId]=new Date().toISOString();saveState()}
    });
  }
}
