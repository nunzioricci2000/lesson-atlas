// Each lab maps a control value to observable state and a verifiable task.
const labs = {};
function lab(id,title,control,values,initial,intro,challenge,accept,explain,compute){
 labs[id]={title,control,values,initial,intro,challenge,accept,explain,compute};
}
const series=[12,20,9,27,15,30];
lab('window',ui("Finestre mobili"),ui("Ampiezza della finestra"),[ui("1 mese"),ui("2 mesi"),ui("3 mesi"),ui("4 mesi"),ui("5 mesi"),ui("6 mesi")],0,
 ui("Le vendite da gennaio a giugno sono 12, 20, 9, 27, 15 e 30. La finestra termina sempre a giugno."),
 ui("Imposta la finestra che produce una media di 24 a giugno."),[2],ui("Marzo è fuori dalla finestra. Aprile, maggio e giugno danno (27 + 15 + 30) / 3 = 24."),
 i=>({bars:series.map((v,j)=>[[ui("Gen"),'Feb','Mar','Apr',ui("Mag"),ui("Giu")][j],v,j>=5-i]),value:(series.slice(-i-1).reduce((a,b)=>a+b,0)/(i+1)).toLocaleString(atlasLocale,{maximumFractionDigits:2}),unit:ui("media nella finestra")}));
lab('cube',ui("Aggregazioni OLAP"),ui("Livello della gerarchia"),[ui("Negozio"),ui("Città"),ui("Regione")],0,
 ui("Quattro negozi piemontesi hanno venduto 12, 19, 8 e 15 pezzi. I primi due sono a Torino, gli altri ad Asti. Esplora il roll-up."),
 ui("Raggruppa i dati per ottenere esattamente due totali, 31 e 23."),[1],ui("Il roll-up a città somma i negozi di Torino e quelli di Asti."),
 i=>({bars:[[['TO-1',12],['TO-2',19],['AT-1',8],['AT-2',15]],[['Torino',31],['Asti',23]],[[ui("Piemonte"),54]]][i],value:54,unit:ui("pezzi complessivi")}));
const baskets=['PL','P','PL','L','PL','PV','V','PL','L','V'];
lab('rules',ui("Regole di associazione"),ui("Confidenza minima"),['40%','50%','60%','70%','80%','90%'],0,
 ui("Dieci scontrini. P = pane, L = latte, V = vino. Sei contengono pane e quattro sia pane sia latte. Esamina la regola pane ⇒ latte."),
 ui("Trova la soglia più alta disponibile che conserva la regola."),[2],ui("4 / 6 ≈ 66,7%. La soglia del 60% ammette la regola, quella del 70% la scarta."),
 i=>({bars:[[ui("Supporto %"),40],[ui("Confidenza %"),66.7],[ui("Soglia %"),40+i*10]],value:40+i*10<=66.7?ui("Ammessa"):ui("Scartata"),unit:ui("pane ⇒ latte"),note:baskets.join(' · ')}));
lab('buffer','Buffer manager',ui("Frame disponibili"),['1 frame',ui("2 frame"),ui("3 frame"),ui("4 frame")],0,
 ui("Leggi A, B, A, C, A, B partendo da un buffer vuoto. LRU sostituisce la pagina usata meno di recente."),
 ui("Trova la capacità minima che limita a tre le letture da disco."),[2],ui("Con tre frame ciascuna pagina entra una sola volta."),
 i=>{const frames=[];let misses=0,hits=0;const trace=[];for(const p of 'ABACAB'){let n=frames.indexOf(p);if(n<0){misses++;if(frames.length===i+1)frames.shift()}else{hits++;frames.splice(n,1)}frames.push(p);trace.push(p+' ['+frames.join(' ')+']')}return {bars:[['Miss',misses],['Hit',hits]],value:misses,unit:ui("letture da disco"),note:trace.join('  ·  ')}});
lab('index',ui("Accesso con indice"),ui("Righe da recuperare"),['1','5','10','20','40','80'],0,
 ui("Tabella da 20 pagine. In questo modello ogni riga cercata richiede un accesso casuale, oltre a due pagine indice. La scansione legge sempre 20 pagine."),
 ui("Trova la prima selezione per cui la scansione costa meno dell’indice."),[3],ui("Con 20 righe il costo stimato sale a 22 accessi contro 20."),
 i=>{const n=[1,5,10,20,40,80][i];return {bars:[[localText("Indice","Index"),2+n],[ui("Scansione"),20]],value:2+n,unit:ui("accessi via indice")}});
lab('hash',ui("Partizionamento hash"),ui("Numero di partizioni"),['2','3','4','5'],0,
 ui("Le chiavi da 0 a 11 vengono assegnate con chiave modulo N. Osserva dove finisce la chiave 10."),
 ui("Scegli N in modo che la chiave 10 finisca nella partizione 2."),[2],ui("10 modulo 4 = 2."),
 i=>{const n=i+2;return {bars:Array.from({length:n},(_,j)=>['P'+j,Math.floor((11-j)/n)+1,j===10%n]),value:'P'+10%n,unit:ui("destinazione della chiave 10")}});
lab('transactions',ui("Interleaving di transazioni"),ui("Esecuzione"),[ui("Letture sovrapposte"),ui("T1 poi T2"),ui("T2 poi T1")],0,
 ui("Saldo iniziale 100. T1 aggiunge 20, T2 sottrae 10. Con letture sovrapposte entrambe leggono 100, poi scrive T1 e infine T2."),
 ui("Scegli uno schedule seriale che conservi entrambi gli aggiornamenti."),[1,2],ui("Il secondo lettore vede il valore scritto dal primo. Il saldo finale è 110."),
 i=>({bars:[[ui("Iniziale"),100],[ui("Dopo la prima scrittura"),i===2?90:120],[ui("Finale"),i===0?90:110]],value:i===0?90:110,unit:ui("saldo finale")}));
lab('recovery',ui("Ripristino dal log"),ui("Punto del crash"),[ui("Prima del commit"),ui("Dopo commit, prima del flush dati"),ui("Dopo il flush dati")],0,
 ui("Una transazione porta il saldo da 100 a 140. Il log segue write-ahead logging. In questo esempio la pagina dati viene scritta dopo il commit."),
 ui("Simula il crash che richiede il REDO di un aggiornamento confermato."),[1],ui("Il commit è durevole nel log, mentre il file dati contiene ancora 100."),
 i=>({bars:[[ui("Disco al crash"),i===2?140:100],[ui("Dopo il recovery"),i?140:100]],value:[ui("Scarta"),'REDO',ui("Già su disco")][i],unit:ui("effetto sul dato")}));
lab('precision',ui("Soglia di classificazione"),ui("Probabilità minima"),[ui("0,2"),ui("0,4"),ui("0,6"),ui("0,8")],0,
 ui("Punteggi del modello 0,9 · 0,7 · 0,5 · 0,3 · 0,1. Vere classi +, −, +, −, −. Un record è positivo se supera o uguaglia la soglia."),
 ui("Scegli la soglia che massimizza la precisione pur riconoscendo almeno un positivo."),[3],ui("A 0,8 rimane un vero positivo e nessun falso positivo. Il richiamo scende al 50%."),
 i=>{const data=[[.9,1],[.7,0],[.5,1],[.3,0],[.1,0]],pred=data.filter(r=>r[0]>=.2+i*.2),tp=pred.filter(r=>r[1]).length;return {bars:[[ui("Veri positivi"),tp],[ui("Falsi positivi"),pred.length-tp],[ui("Falsi negativi"),2-tp]],value:Math.round(100*tp/pred.length)+'%',unit:ui("precisione")}})
lab('tree',ui("Split di un albero"),ui("Soglia su x"),[ui("1,5"),ui("2,5"),ui("3,5"),ui("4,5"),ui("5,5")],0,
 ui("Sei record ordinati per x da 1 a 6 hanno etichette A, A, A, B, B, B. Lo split manda a sinistra i valori inferiori alla soglia."),
 ui("Ottieni due foglie pure, ciascuna con una sola classe."),[2],ui("Tagliando a 3,5 separi i tre A dai tre B."),
 i=>{const n=i+1,a=Math.min(3,n),b=n-a;const gini=(a,b)=>1-(a/(a+b))**2-(b/(a+b))**2;return {bars:[[ui("Sinistra A"),a],[ui("Sinistra B"),b],[ui("Destra A"),3-a],[ui("Destra B"),3-b]],value:((gini(a,b)*n+gini(3-a,3-b)*(6-n))/6).toFixed(2),unit:ui("Gini ponderato")}})
lab('sample',ui("Campionamento stratificato"),ui("Esempi di classe rara su 20"),['0','1','2','3','4','5'],0,
 ui("In una popolazione il 10% appartiene alla classe rara. Costruisci un campione di 20 elementi e confronta le proporzioni."),
 ui("Riproduci nel campione la quota del 10% della popolazione."),[2],ui("2 su 20 corrisponde al 10%."),
 i=>({bars:[[ui("Classe rara"),i],[ui("Altri esempi"),20-i]],value:i*5+'%',unit:ui("quota della classe rara")}));
lab('etl',ui("Integrazione ETL"),ui("Trasformazione"),[ui("Valori originali"),ui("Uniforma maiuscole"),ui("Uniforma e rimuovi spazi")],0,
 ui("Tre ordini riportano la città come «Torino», «TORINO» e « Torino ». Ogni ordine vale 10 €. Aggrega per la stringa risultante."),
 ui("Applica la trasformazione che riunisce tutti gli ordini in un solo gruppo."),[2],ui("Trim e normalizzazione del case rendono uguali tutte e tre le chiavi."),
 i=>({bars:[[['Torino',10],['TORINO',10],['␣Torino␣',10]],[['TORINO',20],['␣TORINO␣',10]],[['TORINO',30]]][i],value:[3,2,1][i],unit:ui("gruppi dopo ETL")}));
const clusterPoints=[[9,18],[13,27],[18,15],[21,22],[16,31],[44,69],[49,78],[55,65],[59,73],[51,76],[79,19],[84,28],[90,21],[86,14],[76,26]];
function partition(k){let centers=[clusterPoints[0],clusterPoints[5],clusterPoints[10],clusterPoints[2]].slice(0,k),groups=[];for(let it=0;it<12;it++){groups=clusterPoints.map(p=>centers.map(c=>(c[0]-p[0])**2+(c[1]-p[1])**2)).map(ds=>ds.indexOf(Math.min(...ds)));centers=centers.map((c,j)=>{const pts=clusterPoints.filter((p,i)=>groups[i]===j);return pts.length?[0,1].map(d=>pts.reduce((sum,p)=>sum+p[d],0)/pts.length):c})}return {centers,groups}}
lab('clusters',ui("Il laboratorio dei cluster"),ui("Numero di centroidi k"),['1','2','3','4'],0,
 ui("Quindici osservazioni hanno due coordinate. K-means alterna assegnazione al centro più vicino e aggiornamento dei centroidi. Qui l’inizializzazione è fissa."),
 ui("Separa le tre nuvole visibili con un solo centro per ciascuna."),[2],ui("Con k = 3 ogni nube ha il proprio centro. Con k = 4 un gruppo viene suddiviso."),
 i=>{const {centers,groups}=partition(i+1);return {scatter:clusterPoints.map((p,n)=>[...p,groups[n]]),centers,value:i+1,unit:ui("centroidi"),note:ui("Le croci indicano i centroidi.")}});
function plotLab(state){
 if(state.scatter){const colors=['#217361','#9561aa','#be6233','#346fa8'];return `<svg class="scatter" role="img" aria-label="${ui("Distribuzione dei punti e centroidi")}" viewBox="0 0 320 150"><defs><pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M 20 0 H 0 V 20" fill="none" stroke="#d7e1d8"/></pattern></defs><rect width="320" height="150" fill="url(#grid)"/>`+state.scatter.map(([x,y,c])=>'<circle cx="'+x*3.1+'" cy="'+(145-y*1.55)+'" r="5" fill="'+colors[c]+'"/>').join('')+state.centers.map(([x,y])=>'<path transform="translate('+x*3.1+' '+(145-y*1.55)+')" d="M-7 0H7 M0 -7V7" stroke="#122e24" stroke-width="3"/>').join('')+'</svg>'}
 const max=Math.max(state.max||1,...state.bars.map(b=>b[1]));return '<div class="bars">'+state.bars.map(([label,v,on])=>'<div class="barrow"><span>'+esc(label)+'</span><i><b style="width:'+Math.max(0,100*v/max)+'%;background:'+(on===false?'#c8d6ca':'#508b74')+'"></b></i><strong>'+esc(v)+'</strong></div>').join('')+'</div>'
}
function labWidget(id,mode='explore'){
 const l=labs[id],i=l.initial;return '<div class="labwidget" data-lab="'+id+'" data-mode="'+mode+`"><div class="eyebrow">${ui("Laboratorio interattivo")}</div><h3>`+esc(l.title)+'</h3><p>'+esc(l.intro)+'</p>'+(mode==='exercise'?`<p class="goal"><b>${ui("Obiettivo")}</b> · `+esc(l.challenge)+'</p>':'')+'<div class="laboutput"></div><label>'+esc(l.control)+' <select class="labcontrol">'+l.values.map((v,n)=>'<option value="'+n+'" '+(n===i?'selected':'')+'>'+esc(v)+'</option>').join('')+'</select></label></div>'
}
function updateLab(el){const s=labs[el.dataset.lab].compute(+el.querySelector('select').value);el.querySelector('.laboutput').innerHTML=plotLab(s)+'<div class="metric"><b>'+esc(s.value)+'</b> '+esc(s.unit)+'</div>'+(s.note?'<small>'+esc(s.note)+'</small>':'')}

function registerCaseExercises(pack){
 if(pack.lessons.some(l=>l.sections.some(section=>section.slides.some(s=>s.scene?.experiment==='deploy')))){
   lab('deploy-mix',ui("Confrontare due release"),ui("Composizione usata per il confronto"),
     [ui("Nativa di ogni release"),ui("20% letture in entrambe"),ui("80% letture in entrambe")],0,
     ui("La prima release ha errori nell’1% delle letture e nel 5% delle scritture. Nella seconda i tassi sono 2% e 6%. Le quote di letture osservate sono 20% e 80%."),
     ui("Ricostruisci il confronto mantenendo il traffico della prima release per entrambe."),[1],
     ui("Con 200 letture e 800 scritture per versione, gli errori attesi sono 42 e 52 ogni mille richieste."),
     i=>{const first=[42,42,18][i],second=[28,52,28][i];return {bars:[[ui("Prima"),first],[ui("Seconda"),second]],max:60,value:second-first,unit:ui("differenza di errori attesi su mille")}})
 }
 if(!pack.phoneCase)return;
 lab('calls-role',ui("Misurare il traffico in arrivo"),ui("Vista del report"),
   [ui("Righe per origine"),ui("Chiamate per origine"),ui("Righe per destinazione"),ui("Chiamate per destinazione")],0,
   ui("Il 1° luglio, la società telefonica vuole dimensionare il servizio in base alle chiamate ricevute in ogni regione. Scegli quali fatti contare e quale luogo usare."),
   ui("Restituisci il volume delle chiamate ricevute per regione."),[3],
   ui("SUM(NumberOfCalls) tiene conto di tutte le chiamate. Il luogo di chi riceve assegna 648 chiamate al Veneto e 504 al Piemonte."),
   i=>{const role=i<2?'Caller':'Receiver',metric=i%2?'calls':'rows',bars=pack.phoneCase.data[role][metric];
     return {bars,value:bars.reduce((sum,row)=>sum+row[1],0),unit:metric==='rows'?ui("righe"):ui("chiamate")}});
 lab('calendar-gap',ui("Una finestra con un’ora mancante"),ui("Metodo"),
   [ui("Tre osservazioni"),ui("Tre ore di calendario"),ui("Intero periodo osservato")],0,
   ui("Letture per ora: ore 9 = 6, ore 10 assenti, ore 11 = 4, ore 12 = 5. Il supervisore vuole la somma dei valori osservati dalle 10 alle 12."),
   ui("Imposta la finestra richiesta, lasciando aperta la causa della lettura mancante."),[1],
   ui("Le 11 e le 12 sommano 9. Le ultime tre osservazioni includerebbero anche le 9, fuori intervallo."),
   i=>({bars:[[ui("Ore 9"),6,i!==1],[ui("Ore 11"),4,true],[ui("Ore 12"),5,true]],value:i===1?9:15,unit:ui("somma osservata")}));
 lab('baseline-mix',ui("Cambiare il riferimento"),ui("Casi puntuali su cento"),
   ['30','50','70','90'],0,
   ui("Su dieci ordini urgenti sette arrivano puntuali. Disponi di cento ordini totali. Sperimenta con la puntualità complessiva."),
   ui("Fai in modo che conoscere l’urgenza non cambi la frequenza di puntualità."),[2],
   ui("Con 70 su 100 la frequenza complessiva coincide con 7 su 10. Il rapporto è 1."),
   i=>{const base=[30,50,70,90][i];return {max:100,bars:[[ui("Urgenti (%)"),70],[ui("Tutti (%)"),base]],value:(70/base).toLocaleString(atlasLocale,{maximumFractionDigits:2}),unit:'lift'}});
}
