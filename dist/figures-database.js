/* Worked database examples. The drawing carries the trace; the caption interprets it. */
(() => {
  'use strict';

  function safe(value) {
    return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;');
  }

  function text(x, y, value, style = '') {
    return '<text x="' + x + '" y="' + y + '" class="' + style + '">' + safe(value) + '</text>';
  }

  function path(d, style = 'db-wire') {
    return '<path class="' + style + '" d="' + d + '"/>';
  }

  function rect(x, y, width, height, style = 'db-plain') {
    return '<rect x="' + x + '" y="' + y + '" width="' + width + '" height="' + height + '" rx="3" class="' + style + '"/>';
  }

  function dot(x, y, style = 'db-dot', radius = 4) {
    return '<circle cx="' + x + '" cy="' + y + '" r="' + radius + '" class="' + style + '"/>';
  }

  function arrow(x1, y1, x2, y2, style = 'db-line') {
    const angle = Math.atan2(y2 - y1, x2 - x1);
    const end = sign => [x2 - 7 * Math.cos(angle + sign * .49), y2 - 7 * Math.sin(angle + sign * .49)].join(' ');
    return path('M' + x1 + ' ' + y1 + 'L' + x2 + ' ' + y2 + 'M' + end(1) + 'L' + x2 + ' ' + y2 + 'L' + end(-1), style);
  }

  function chip(x, y, width, label, fill = 'db-plain') {
    return rect(x, y, width, 27, fill) + text(x + width/2, y + 18.5, label, 'db-mono');
  }

  function svg(width, height, description, drawing) {
    return '<svg class="db-drawing" role="img" viewBox="0 0 ' + width + ' ' + height + '" aria-label="' +
      safe(description) + '"><title>' + safe(description) + '</title>' + drawing + '</svg>';
  }

  function plate(heading, explanation, content) {
    const figure = document.createElement('figure');
    figure.className = 'study-figure db-figure';
    figure.innerHTML = '<div class="sfig-drawing">' + content + '</div><figcaption><strong>' + safe(heading) +
      '</strong><span>' + safe(explanation) + '</span></figcaption>';
    return figure;
  }

  function panel(label, graphic) {
    return '<div class="db-panel"><strong>' + safe(label) + '</strong>' + graphic + '</div>';
  }

  function sideBySide(left, right) {
    return '<div class="db-pair">' + left + right + '</div>';
  }

  function atomicity(t) {
    const start = t('Inizio', 'Start'), debit = t('Addebito', 'Debit'), failure = t('Errore posto', 'Seat error');
    function balanceChart(single) {
      const description = single ?
        t('Saldo della transazione: 50 €, poi 30 €. Il rollback riporta il saldo a 50 €.', 'Transaction balance: €50, then €30. Rollback restores €50.') :
        t('Il primo commit conferma il saldo di 30 €. Il secondo rollback lo lascia a 30 €.', 'The first commit makes €30 permanent. Rolling back the second transaction leaves €30.');
      const top = 27, bottom = 79, stop = single ? top : bottom;
      return svg(234, 135, description,
        path('M37 27H215 M37 79H215','db-guide') + text(18,32,'€50','db-small') + text(18,84,'€30','db-small') +
        path('M43 27H97V79H172V' + stop + 'H207', single ? 'db-line' : 'db-warn-line') +
        dot(43,top) + dot(97,bottom) + dot(207,stop,single ? 'db-dot' : 'db-warn-dot') +
        text(153, single ? 19 : 68, single ? 'ROLLBACK' : 'COMMIT','db-small') +
        text(45,115,start,'db-small') + text(103,115,debit,'db-small') + text(192,115,failure,'db-small'));
    }
    return plate(t('Lo stesso errore lascia due saldi diversi', 'The same failure leaves two different balances'),
      t('Esempio con un saldo di 50 € e un addebito di 20 €. La linea segue il saldo durante l’operazione. A sinistra il rollback ripristina i 50 €. A destra il primo commit ha già reso definitivo l’addebito. In entrambi i casi il cliente rimane senza posto.',
        'Suppose the balance is €50 and the debit is €20. The line follows the balance during the operation. On the left, rollback restores €50. On the right, the first commit has already made the charge permanent. The customer gets no seat in either case.'),
      sideBySide(panel(t('Una transazione','One transaction'),balanceChart(true)),panel(t('Commit dopo l’addebito','Commit after debit'),balanceChart(false))));
  }

  function buffer(t) {
    const header = '<div class="sfig-memory"><img src="memory-storage.webp" width="1080" height="352" loading="lazy" decoding="async" alt="' +
      safe(t('Un modulo di memoria RAM (Random Access Memory) accanto a un’unità a stato solido aperta (SSD, Solid-State Drive).','A random-access memory (RAM) module beside an open solid-state drive (SSD).')) + '"><div><span><b>RAM</b>' +
      t('Buffer pool','Buffer pool') + '</span><span><b>SSD</b>' + t('Archivio delle pagine','Page storage') + '</span></div></div>';
    const positions = [119,193,267];
    let drawing = text(5,21,t('Richiesta','Request'),'db-start db-label') + text(5,70,'RAM','db-start db-label') +
      text(5,136,'SSD','db-start db-label');
    positions.forEach((x,i) => {
      const page = ['A','B','A'][i];
      drawing += text(x,21,page,'db-mono') + chip(x-26,43,25,'A',i===2?'db-hit':'db-filled') +
        chip(x+2,43,25,i===0?'—':'B',i===0?'db-empty':'db-filled');
      if (i<2) drawing += arrow(x,118,x,78) + chip(x-13,122,26,page);
      else drawing += text(x,143,'—','db-mono') + path('M'+(x-21)+' 79q0 14 15 14h7','db-line') +
        text(x+7,97,'hit','db-start db-small');
    });
    return plate(t('Due trasferimenti per tre richieste','Two transfers for three requests'),
      t('Nella memoria principale (RAM, Random Access Memory) due frame ospitano le pagine lette dall’unità a stato solido (SSD, Solid-State Drive). Ogni colonna mostra i due frame dopo una richiesta. Le frecce dal basso contano i trasferimenti dal dispositivo. Alla terza richiesta la pagina A occupa ancora il primo frame.', 'Two frames in random-access memory (RAM) hold pages read from the solid-state drive (SSD). Each column shows both frames after a request. Arrows from below count transfers from storage. At the third request, A still occupies the first frame.'),
      header + svg(308,155,t('Richieste A, B, A. I due frame contengono [A, vuoto], [A, B], [A, B]. Dal dispositivo si leggono A e B una volta sola.', 'Requests A, B, A. The frames contain [A, empty], [A, B], [A, B]. A and B are each read from storage once.'),drawing));
  }

  function rangeScan(t) {
    const leaves = [[110,120,127],[130,135,142]];
    let drawing = chip(126,9,54,'130') + 
      arrow(152,37,74,77) + path('M156 36L238 76','db-guide') +
      text(63,39,'< 130','db-small') + text(244,39,'≥ 130','db-small') +
      arrow(141,96,165,96) + text(153,147,'120 – 135','db-label');
    leaves.forEach((keys,leaf) => keys.forEach((key,i) => {
      drawing += chip(9 + leaf*158 + i*43,83,42,String(key),key>=120&&key<=135?'db-filled':'db-plain');
    }));
    drawing += path('M73 116V123H234V116','db-line') + path('M278 113v12m-4 -4 4 4 4 -4','db-stop') +
      text(281,147,'STOP','db-small');
    return plate(t('Una discesa, poi una scansione delle foglie','One descent, then a leaf scan'),
      t('In questo frammento il separatore 130 guida la discesa a sinistra. Dal 120 il motore segue le chiavi ordinate e il collegamento tra le foglie. Leggere 142 rivela la fine dell’intervallo.', 'In this fragment the separator 130 directs the descent left. From 120 the engine follows the ordered keys and the link between leaves. Reading 142 reveals the end of the range.'),
      svg(309,158,t('La discesa va dal separatore 130 alla foglia [110, 120, 127]. La foglia successiva contiene [130, 135, 142]. Si restituiscono 120, 127, 130 e 135.', 'The search descends from separator 130 to leaf [110, 120, 127]. The next leaf is [130, 135, 142]. The result contains 120, 127, 130 and 135.'),drawing));
  }

  function pushdown(t) {
    function orderStrip(x,y,orders) {
      return orders.map((november,i) => rect(x+15*i,y,11,13,november?'db-filled':'db-empty')).join('');
    }
    function queryPlan(firstFilter) {
      const all=[false,true,false,true], selected=[true,true];
      return svg(225,208,
        firstFilter ? t('Quattro ordini illustrativi passano nel filtro. I due di novembre raggiungono il join, che restituisce due righe.', 'Four illustrative orders reach the filter. Its two November orders reach the join, which returns two rows.') :
          t('I quattro ordini entrano nel join. Il filtro posto dopo il join lascia soltanto i due di novembre.', 'All four orders enter the join. A filter after the join keeps the two November rows.'),
        text(54,18,t('Ordini','Orders'),'db-label') + text(172,18,t('Clienti','Customers'),'db-label') +
        orderStrip(25,29,all) + path('M173 28 V' + (firstFilter ? 137 : 73) + 'H99','db-wire') +
        text(164,firstFilter?126:62,t('chiave','key'),'db-small') +
        arrow(54,44,54,57) + chip(10,59,88,firstFilter ? 'NOV' : 'JOIN') +
        orderStrip(firstFilter?42:25,99,firstFilter?selected:all) + arrow(54,113,54,122) +
        chip(10,124,88,firstFilter ? 'JOIN' : 'NOV') + arrow(54,152,54,165) + orderStrip(42,168,selected) +
        text(95,202,t('2 ordini di novembre','2 November orders'),'db-small'));
    }
    return plate(t('Spostare il filtro riduce l’ingresso del join', 'Moving the filter shrinks the join input'),
      t('Ogni quadratino è un ordine. I due pieni sono di novembre. Con una chiave cliente valida per ogni ordine, entrambi i piani restituiscono le stesse due righe. Filtrando prima, il join deve elaborare solo quelle due.',
        'Each square is one order. The two filled squares belong to November. With a matching customer key for every order, both plans return the same two rows. Filtering early sends only those two through the join.'),
      sideBySide(panel(t('Filtro dopo il join','Filter after join'),queryPlan(false)),panel(t('Filtro prima del join','Filter before join'),queryPlan(true))));
  }

  function indexCost(t) {
    // A common origin and scale make the sign of each net saving visible.
    const x = value=>91 + .50*value;
    const groups=[[t('Mattino','Morning'),400,100],[t('Notte','Night'),40,120]];
    let drawing = text(4,17,t('Accessi a pagina al minuto','Page accesses per minute'),'db-start db-label') +
      path('M91 32V168','db-wire');
    groups.forEach(([name,savings,cost],i)=>{
      const y=40+75*i, net=savings-cost;
      drawing += text(3,y+3,name,'db-start db-small') +
        rect(x(-cost),y+11,.5*cost,12,'db-cost') + rect(x(0),y+11,.5*savings,12,'db-filled') +
        text(x(-cost)-2,y+38,'−'+cost,'db-small') + text(x(savings),y+38,'+'+savings,'db-small') +
        dot(x(net),y+17,'db-black',4.8) +
        text(x(net),y+3,(net>0?'+':'−')+Math.abs(net),'db-mono');
    });
    drawing += text(91,180,'0','db-small');
    return plate(t('Il saldo dell’indice attraversa lo zero','The index’s net saving crosses zero'),
      t('Le barre a destra misurano gli accessi risparmiati nelle ricerche, quelle a sinistra gli accessi aggiunti dagli inserimenti. Il punto è il saldo, sulla stessa scala. Per minuto si risparmiano 300 accessi al mattino e se ne spendono 80 in più di notte.', 'Bars to the right show accesses saved on lookups. Bars to the left show accesses added by inserts. The dot gives the net on the same scale. The index saves 300 accesses per minute in the morning and adds 80 at night.'),
      svg(321,189,t('Mattino: meno 100 e più 400, saldo più 300. Notte: meno 120 e più 40, saldo meno 80.', 'Morning: minus 100 plus 400 gives plus 300. Night: minus 120 plus 40 gives minus 80.'),drawing));
  }

  function lostUpdate(t) {
    const a=48, b=252, db=149;
    const drawing = text(a,17,t('Sportello A','Teller A'),'db-label') + text(db,17,t('Saldo','Balance'),'db-label') + text(b,17,t('Sportello B','Teller B'),'db-label') +
      path('M48 31V187 M252 31V187','db-guide') + path('M149 54V216','db-wire') + chip(db-24,28,48,'€80') +
      arrow(db-2,60,a,71) + text(97,60,'€80','db-small') +
      arrow(db+2,79,b,90) + text(204,79,'€80','db-small') +
      path('M48 73V110','db-line') + text(a,103,'+ €10','db-label db-halo') +
      arrow(a,111,db-26,133) + chip(db-24,122,48,'€90','db-filled') +
      path('M252 91V153','db-warn-line') + text(b,142,'+ €20','db-label db-halo') +
      arrow(b,154,db+25,171,'db-warn-line') + chip(db-27,162,54,'€100','db-cost') +
      text(db,217,t('Seriale: €110','Serial: €110'),'db-label db-halo');
    return plate(t('Segui l’80 letto da ciascuno sportello','Follow the €80 read by each teller'),
      t('Il tempo scorre verso il basso. Entrambi i versamenti partono da 80 €. La scrittura di B sostituisce i 90 € di A con 100 €. Eseguendo i due versamenti in serie si otterrebbero 110 €.',
        'Time runs downwards. Both deposits start from €80. B’s write replaces A’s €90 with €100. Executing both deposits serially would yield €110.'),
      svg(300,230,t('Dal saldo 80 partono due letture. A aggiunge 10 e scrive 90. B aggiunge 20 alla lettura precedente e sovrascrive con 100.', 'Two reads leave the €80 balance. A adds 10 and writes 90. B adds 20 to its earlier read and overwrites with 100.'),drawing));
  }

  function durableLog(t) {
    // Two valid schedules share ordering constraints. Showing both avoids an accidental total order.
    function schedule(earlyFlush) {
      const labels=[t('Log aggiornamento','Update log'), t('Pagina dati su disco','Data page on disk'), t('Log di commit','Commit log'), t('Conferma al client','Client gets reply')];
      const times=earlyFlush?[0,1,2,3]:[0,3,1,2];
      let d='';
      labels.forEach((label,i)=>{
        const y=30+i*34;
        d+=text(3,y+5,label,'db-start db-small') + path('M142 '+y+'H251','db-guide') + dot(150+times[i]*31,y,(i===0||i===2)?'db-dot':'db-warn-dot',5);
      });
      return svg(263,170,earlyFlush ? t('Prima log di aggiornamento, poi pagina dati, log di commit e conferma.', 'Update log first, then data page, commit log and acknowledgement.') :
        t('Prima log di aggiornamento, poi log di commit, conferma e pagina dati.', 'Update log first, then commit log, acknowledgement and data page.'),
        d + arrow(143,151,249,151) + text(68,155,t('Tempo','Time'),'db-start db-small'));
    }
    return plate(t('Due ordini ammessi dal log','Two schedules the log permits'),
      t('Leggi ogni pannello da sinistra a destra. In entrambi, il record di aggiornamento durevole precede la pagina dati e il log necessario al redo, incluso il commit, precede la conferma. La scrittura della pagina può cambiare lato rispetto al commit.',
        'Read each panel from left to right. In both, the durable update record precedes the data-page write and the durable redo information, including commit, precedes the acknowledgement. The page write can fall on either side of commit.'),
      sideBySide(panel(t('Pagina prima del commit','Page before commit'),schedule(true)),panel(t('Pagina dopo la conferma','Page after the reply'),schedule(false))));
  }

  function twoPhase(t) {
    const left=40, centre=153, right=265;
    const drawing=text(left,16,t('Origine','Source'),'db-label') + text(centre,16,t('Coordinatore','Coordinator'),'db-label') + text(right,16,t('Destinazione','Destination'),'db-label') +
      path('M40 27V206M153 27V208M265 27V206','db-guide') +
      arrow(centre,34,left,63) + arrow(centre,34,right,63) + text(centre,48,'PREPARE','db-small db-halo') +
      rect(left-6,77,12,95,'db-filled') +
      arrow(left,78,centre-2,112) + text(95,88,'READY','db-small db-halo') +
      arrow(right,78,centre+3,112,'db-warn-line') + text(211,88,'NO','db-small db-halo') +
      chip(centre-34,120,68,'ABORT','db-cost') +
      arrow(centre-8,148,left,175,'db-warn-line') + arrow(centre+8,148,right,175,'db-warn-line') +
      text(left,202,'ABORT','db-small') + text(right,202,'ABORT','db-small');
    return plate(t('Un solo NO torna a entrambi i depositi','One NO returns to both warehouses'),
      t('Il tempo scorre verso il basso. La banda verticale sull’origine è l’intervallo in cui deve conservare le risorse dopo READY. Il coordinatore registra ABORT quando riceve NO e invia la stessa decisione a entrambi i depositi.',
        'Time runs downwards. The vertical band at the source is the interval for which it must retain resources after READY. On receiving NO, the coordinator logs ABORT and sends that decision to both warehouses.'),
      svg(320,216,t('Il coordinatore invia PREPARE ai due depositi. Origine risponde READY, destinazione NO. Il coordinatore registra ABORT e lo comunica a entrambi.', 'The coordinator sends PREPARE to both sites. Source returns READY, destination NO. The coordinator records ABORT and sends it to both.'),drawing));
  }

  function uncertainty(t) {
    function scenario(commit) {
      const outcome=commit?'COMMIT':'ABORT', right=178, left=49;
      const graphic=text(left,20,t('Sito','Site'),'db-label') + text(right,20,t('Coordinatore','Coordinator'),'db-label') +
        path('M49 30V163M178 30V163','db-guide') + arrow(left,45,right,64) + text(98,45,'READY','db-small db-halo') +
        path('M113 74V151','db-barrier') + chip(right-32,81,64,outcome,commit?'db-filled':'db-cost') +
        arrow(right,113,116,129,'db-warn-line') + path('M105 121l13 14m-13 0 13 -14','db-warn-line') +
        chip(left-30,116,60,'READY','db-filled') + text(left,163,'?','db-mono');
      return svg(244,176,t('Il sito isolato conserva READY. Decisione remota: '+outcome+'. Il messaggio non attraversa la partizione.', 'The isolated site retains READY. The remote decision is '+outcome+'. Its message cannot cross the partition.'),graphic);
    }
    return plate(t('Dal sito isolato le due storie coincidono','From the isolated site both histories look alike'),
      t('Leggi solo la corsia del sito in ciascun pannello. READY e l’assenza del messaggio sono identici, mentre i coordinatori hanno registrato decisioni opposte. Il partecipante deve cercare una decisione durevole prima di concludere.',
        'Look only at the site’s lane in each panel. Its READY and its missing message are identical, while the coordinators recorded opposite decisions. The participant must obtain a durable decision before it can finish.'),
      sideBySide(panel(t('Esito globale A','Global outcome A'),scenario(true)),panel(t('Esito globale B','Global outcome B'),scenario(false))));
  }

  function distributedMean(t) {
    const drawing=text(61,17,t('Nodo A','Node A'),'db-label') + text(242,17,t('Nodo B','Node B'),'db-label') +
      chip(16,31,49,'Σ 44') + chip(66,31,49,'n 2','db-filled') + chip(192,31,49,'Σ 30') + chip(242,31,49,'n 1','db-filled') +
      path('M40 60V77H106 M216 60V77H107 M90 60V89H183 M266 60V89H182','db-wire') +
      arrow(106,77,106,104) + arrow(182,89,182,104) + chip(72,110,68,'Σ 74') + chip(148,110,68,'n 3','db-filled') +
      path('M106 140V151H182V140','db-wire') + arrow(144,152,144,166) + text(144,188,t('74 / 3 ≈ 24,67','74 / 3 ≈ 24.67'),'db-mono');
    return plate(t('Due canali per una media globale','Two channels for one global mean'),
      t('Segui separatamente le somme (Σ) e i conteggi (n). Il primo nodo rappresenta due voti e il secondo uno. Confluiscono in 74 punti su tre voti. Dare ai due nodi lo stesso peso porterebbe a 26.',
        'Follow sums (Σ) and counts (n) separately. The first node represents two grades and the second one. They contribute 74 points across three grades. Giving both nodes equal weight would yield 26.'),
      svg(306,201,t('Somme 44 e 30 verso 74, conteggi 2 e 1 verso 3. La divisione finale è 74 su 3.', 'Sums 44 and 30 give 74. Counts 2 and 1 give 3. The final division is 74 over 3.'),drawing));
  }

  function aggregation(t) {
    const d=text(25,18,t('Errori per esecuzione','Errors per run'),'db-start db-label') +
      chip(23,30,65,'A · 7') + chip(116,30,65,'A · 6') + chip(217,30,65,'B · 9') +
      arrow(55,58,89,87) + arrow(148,58,108,87) + arrow(249,58,249,88) +
      text(3,110,'$group','db-start db-small') + chip(69,92,58,'A · 13','db-filled') + chip(219,92,60,'B · 9') +
      text(3,162,'> 10','db-start db-mono') + path('M67 152H290','db-guide') + arrow(97,119,97,175) +
      path('M249 120V145M243 142l12 12m-12 0 12 -12','db-warn-line') +
      chip(69,179,58,'A · 13','db-filled');
    return plate(t('Il totale oltrepassa la soglia dopo il raggruppamento','The total crosses the threshold after grouping'),
      t('Le due frecce che convergono su A sommano 7 e 6. La soglia si applica ai totali per servizio: A passa con 13 e B si ferma a 9. Applicata alle singole esecuzioni, la stessa soglia le scarterebbe tutte.',
        'The two arrows into A combine 7 and 6. The threshold applies to service totals: A passes with 13 and B stops at 9. Applied to the individual runs, the same threshold would discard them all.'),
      svg(304,215,t('Tre esecuzioni: A 7, A 6, B 9. Il raggruppamento produce A 13 e B 9. Al filtro maggiore di 10 passa A 13.', 'Three runs: A 7, A 6, B 9. Grouping yields A 13 and B 9. Only A 13 passes the threshold above 10.'),d));
  }

  function matrix(t, labels, names, rows, alt) {
    const left=77, span=204/labels.length;
    let d='';
    labels.forEach((label,i)=>{ d+=text(left+(i+.5)*span,21,label,'db-mono'); });
    rows.forEach((vals,r)=>{
      const y=36+r*34;
      d+=text(left-6,y+16,names[r],'db-end db-small');
      vals.forEach((v,i)=>{
        const x=left+i*span;
        d+=rect(x,y,span-3,25,v?(r===rows.length-1?'db-hit':'db-filled'):'db-empty');
        if(v) d+=dot(x+(span-3)/2,y+12,'db-dot',4);
      });
      if(r===rows.length-2) d+=path('M8 '+(y+29)+'H285','db-wire');
    });
    return svg(290,42+rows.length*34,alt,d);
  }

  function postings(t) {
    return plate(t('L’intersezione si legge per colonne','Read the intersection down each column'),
      t('Le caselle marcate indicano i documenti presenti in ciascuna lista. Soltanto D2 ha due punti allineati, quindi è l’unico risultato di AND. Richiedendo almeno uno dei termini passerebbero tutte e tre le colonne.', 'Marked cells show which documents occur in each list. Only D2 has two aligned dots, so only D2 satisfies AND. Requiring either term would keep all three columns.'),
      matrix(t,['D1','D2','D3'],[t('treni','trains'),t('regionali','regional'),'AND'],[[1,1,0],[0,1,1],[0,1,0]],
        t('Treni corrisponde a D1 e D2. Regionali corrisponde a D2 e D3. L’intersezione contiene D2.', 'Trains matches D1 and D2. Regional matches D2 and D3. Their intersection contains D2.')));
  }

  function warmCache(t) {
    const d=text(4,17,t('Risorsa','Resource'),'db-start db-label') + text(111,17,t('Cassa A','Till A'),'db-label') +
      text(239,17,t('Cassa B','Till B'),'db-label') + text(4,63,t('Pagina','Page'),'db-start db-label') +
      chip(81,44,60,'RAM','db-filled') + chip(210,44,60,'RAM','db-filled') +
      text(4,114,'Lock','db-start db-label') + chip(77,95,68,t('Preso','Held'),'db-filled') +
      arrow(209,109,151,109,'db-warn-line') + chip(208,95,70,t('Attesa','Wait'),'db-cost');
    return plate(t('La pagina è pronta mentre il lock è occupato','The page is ready while the lock is held'),
      t('La prima riga segue la pagina dell’ordine, già residente in memoria principale (RAM, Random Access Memory) per entrambe le casse. La seconda segue il lock esclusivo sulla stessa risorsa. B deve aspettare che A lo rilasci.', 'The first row tracks the order page, already resident in random-access memory (RAM) for both tills. The second tracks the exclusive lock on the same resource. B must wait for A to release it.'),
      svg(290,138,t('Entrambe le casse trovano la pagina in RAM. Il lock è detenuto da A. B è in attesa di A.', 'Both tills find the page in RAM. A holds the lock. B waits for A.'),d));
  }

  function pins(t) {
    let d=text(4,19,t('Utenti attivi','Active users'),'db-start db-label') + text(4,85,t('Pagina dirty','Dirty page'),'db-start db-label');
    [[2,125],[1,189],[0,253]].forEach(([n,x])=>{
      d+=chip(x,30,35,''+n,n?'db-plain':'db-hit') + chip(x,66,35,'●','db-cost');
    });
    d+=arrow(162,43,184,43)+arrow(226,43,249,43)+text(171,110,'Unfix','db-small')+text(235,110,'Unfix','db-small');
    return plate(t('Il contatore scende, il dirty bit resta acceso','The count falls while the dirty bit stays set'),
      t('Ogni colonna fotografa lo stesso frame. Dopo i due rilasci il contatore arriva a zero. La modifica deve ancora raggiungere il file dati, perciò il dirty bit resta attivo in tutte e tre le colonne.',
        'Each column shows the same frame. After two releases the count reaches zero. The change still has to reach the data file, so the dirty bit remains set in all three columns.'),
      svg(302,123,t('Contatore pin: 2, 1, 0. Dirty bit attivo in tutti e tre gli stati.', 'Pin count: 2, 1, 0. The dirty bit is set in all three states.'),d));
  }

  function bitmap(t) {
    return plate(t('Due filtri selezionano le stesse posizioni','Two filters select matching positions'),
      t('L’allineamento delle colonne conserva l’identità della sessione. La prima e la quarta hanno un punto in entrambe le righe. L’AND restituisce il vettore 1001.',
        'Each column keeps the identity of a session. The first and fourth have a dot in both rows. AND returns the vector 1001.'),
      matrix(t,['1','2','3','4'],['Online',t('Sabato','Saturday'),'AND'],[[1,1,0,1],[1,0,1,1],[1,0,0,1]],
        t('Online: 1101. Sabato: 1011. AND: 1001, sessioni 1 e 4.', 'Online: 1101. Saturday: 1011. AND: 1001, sessions 1 and 4.')));
  }

  function histogram(t) {
    const d=text(3,16,t('Quota delle vendite a Torino','Share of sales in Turin'),'db-start db-label') +
      text(4,50,t('Stima uniforme','Uniform estimate'),'db-start db-small') + rect(9,60,270,18,'db-empty') + rect(9,60,2.7,18,'db-black') +
      text(284,76,'1%','db-start db-small') + text(4,108,t('Distribuzione osservata','Observed distribution'),'db-start db-small') +
      rect(9,118,270,18,'db-empty') + rect(9,118,135,18,'db-filled') + text(284,134,'50%','db-start db-small') +
      text(9,162,'0','db-small') + text(279,162,'100%','db-small');
    return plate(t('Dalla stima di 1.000 a 50.000 vendite','From 1,000 estimated to 50,000 actual sales'),
      t('Entrambe le barre intere rappresentano 100.000 vendite. Con 100 città equiprobabili la stima per Torino occupa un centesimo della barra. Nei dati dell’esempio Torino ne occupa metà. La stima sottovaluta le righe da elaborare di un fattore 50.',
        'Each full bar represents 100,000 sales. With 100 equally likely cities, the estimate for Turin occupies one hundredth of the bar. In the example Turin occupies half. The estimate understates qualifying rows by a factor of 50.'),
      svg(326,173,t('Sulla stessa scala da zero al 100%, la stima è 1% e la quota osservata è 50%.', 'On the same scale from zero to 100%, the estimate is 1% and the observed share is 50%.'),d));
  }

  function accessPath(t) {
    function pages(selected) {
      return Array.from({length:12},(_,i)=>rect(12+i*22,11,18,23,selected.includes(i)?'db-filled':'db-empty')).join('');
    }
    return plate(t('Quanto del file può essere saltato?','How much of the file can be skipped?'),
      t('Ogni tessera è una pagina. In questo piccolo esempio la chiave puntuale richiede una sola pagina dati. L’intervallo ampio tocca pagine sparse in quasi tutto il file. Il costo relativo dipende anche dalla cache e dalla disposizione fisica.',
        'Each tile is a page. In this small example a point lookup needs just one data page. The wide range touches pages scattered throughout most of the file. Relative cost also depends on caching and physical placement.'),
      panel(t('Una chiave d’ordine','One order key'),svg(282,43,t('Una pagina dati toccata su dodici.','One of twelve data pages touched.'),pages([3]))) +
      panel(t('Intervallo ampio','Wide range'),svg(282,43,t('Dieci pagine dati toccate su dodici.','Ten of twelve data pages touched.'),pages([0,1,2,3,5,6,7,8,10,11]))));
  }

  function deadlock(t) {
    function waits(cycle) {
      let d=chip(10,50,44,'A')+chip(138,50,44,'B')+path('M32 46V27H158','db-wire') + arrow(160,27,160,46);
      if(cycle) d+=path('M160 80V97H33','db-warn-line')+arrow(32,97,32,80,'db-warn-line');
      return svg(193,109,cycle ? t('A attende B e B attende A. Le due frecce chiudono un ciclo.', 'A waits for B and B waits for A. The two edges form a cycle.') :
        t('A attende B. B può proseguire e rilasciare il lock.', 'A waits for B. B can finish and release the lock.'),d);
    }
    return plate(t('La seconda attesa chiude il ciclo','The second wait closes the cycle'),
      t('Una freccia va da chi aspetta a chi detiene il lock richiesto. Nel primo grafo B può finire. Nel secondo ogni transazione trattiene un lock necessario all’altra e sono entrambe bloccate.',
        'An edge points from a waiting transaction to the holder of the required lock. In the first graph B can finish. In the second each transaction holds a lock the other needs, so both are blocked.'),
      sideBySide(panel(t('Una richiesta in attesa','One waiting request'),waits(false)),panel(t('Dopo la richiesta di B','After B requests a lock'),waits(true))));
  }

  function checkpoint(t) {
    const x=i=>66+i*35;
    let d= text(x(0),19,t('Checkpoint','Checkpoint'),'db-small') + text(x(5),19,'Crash','db-small') +
      path('M66 25V143M241 25V143','db-guide');
    [['Ada',0,2,'REDO'],['Bea',1,5,'UNDO'],['Ciro',3,4,'REDO']].forEach(([name,start,end,kind],i)=>{
      const y=46+36*i;
      d+=text(2,y+5,name,'db-start db-label') + path('M'+x(start)+' '+y+'H'+x(end),kind==='REDO'?'db-line':'db-warn-line') +
        dot(x(start),y,kind==='REDO'?'db-dot':'db-warn-dot') + text(x(end),y+4,kind==='REDO'?'✓':'×','db-mono db-halo') +
        text(259,y+5,kind,'db-start db-small');
    });
    for(let i=0;i<6;i++)d+=text(x(i),157,''+(i+1),'db-small');
    return plate(t('Al crash una sola transazione è ancora aperta','Only one transaction remains open at the crash'),
      t('I numeri sono le posizioni del log. Ada è già attiva al checkpoint. Ada e Ciro raggiungono il commit (✓) e sono candidate al redo nel modello della scheda. La linea di Bea arriva al crash senza commit e richiede undo.',
        'Numbers are log positions. Ada is active at the checkpoint. Ada and Ciro reach commit (✓) and are redo candidates in this restart model. Bea’s line reaches the crash without a commit and needs undo.'),
      svg(306,169,t('Checkpoint 1. Bea inizia a 2, Ada fa commit a 3, Ciro inizia a 4 e fa commit a 5. Crash a 6. Bea resta incompleta.', 'Checkpoint at 1. Bea starts at 2, Ada commits at 3, Ciro starts at 4 and commits at 5. Crash at 6. Bea remains incomplete.'),d));
  }

  function parallel(t) {
    function workerChart(shared) {
      let d='';
      for(let i=0;i<4;i++){
        const x=6+52*i;
        d+=chip(x,shared?57:22,45,shared?String([13,20,41,6][i]):'Q'+(i+1),'db-filled');
        if(shared) d+=arrow(106,34,x+22,55) + arrow(x+22,87,105,111);
        else d+=arrow(x+22,53,x+22,105)+text(x+22,125,'✓','db-mono');
      }
      if(shared)d+=text(106,24,'Q','db-mono')+chip(83,116,45,'80');
      return svg(213,150,shared?t('Una query distribuisce la scansione su quattro worker. I parziali 13, 20, 41 e 6 si sommano a 80.', 'One query distributes its scan across four workers. Partial sums 13, 20, 41 and 6 add to 80.') :
        t('Quattro query indipendenti hanno ciascuna un worker e un risultato.', 'Four independent queries each have one worker and one result.'),d);
    }
    return plate(t('Quattro worker, due modi di usarli','Four workers, two ways to use them'),
      t('Le quattro linee separate servono richieste indipendenti. Nello schema a ventaglio i worker elaborano parti della stessa richiesta e il coordinatore ricompone 13 + 20 + 41 + 6 in 80.', 'The four separate paths serve independent requests. In the fan-out diagram the workers handle parts of one request and the coordinator combines 13 + 20 + 41 + 6 into 80.'),
      sideBySide(panel(t('Quattro query','Four queries'),workerChart(false)),panel(t('Una query','One query'),workerChart(true))));
  }

  function partition(t) {
    const d=text(69,18,t('Replica A','Replica A'),'db-label') + text(224,18,t('Replica B','Replica B'),'db-label') +
      chip(29,35,80,t('Valido','Valid'))+chip(183,35,80,t('Valido','Valid'))+
      arrow(68,66,68,94)+path('M224 66V178','db-guide')+
      chip(26,99,86,t('Revocato','Revoked'),'db-filled') + arrow(114,113,144,113,'db-warn-line')+
      path('M152 73l-6 14 8 12 -8 11 9 11 -8 12 6 12','db-barrier') +
      chip(184,153,80,t('Valido','Valid'),'db-cost')+text(65,181,t('Confermato','Confirmed'),'db-small')+
      text(224,205,t('Lettura locale','Local read'),'db-small');
    return plate(t('La revoca si ferma al collegamento interrotto','The revocation stops at the broken link'),
      t('A conferma la revoca prima della lettura su B. La frattura separa le repliche: B vede ancora la versione precedente. Una risposta locale immediata direbbe che il token è valido. Attendere l’esito di A può bloccare la risposta.',
        'A confirms revocation before the read at B. The break separates the replicas: B still sees the earlier version. An immediate local reply would say the token is valid. Waiting for A can block the reply.'),
      svg(289,214,t('Le due repliche iniziano con un token valido. A registra la revoca. La partizione interrompe la propagazione. Dopo la conferma di A, B conserva valido.', 'Both replicas start with a valid token. A records revocation. The partition blocks propagation. B still holds valid after A acknowledges.'),d));
  }

  function nested(t) {
    const d=path('M13 24H5V166H13M277 24H285V166H277','db-line')+
      rect(17,30,252,55,'db-filled')+rect(17,99,252,55,'db-filled')+
      text(30,63,'build','db-start db-label')+chip(108,43,56,'lint')+chip(172,43,60,'test')+
      text(30,132,'deploy','db-start db-label')+chip(108,112,60,'push')+
      text(141,188,t('2 documenti · 3 stage','2 documents · 3 stages'),'db-label');
    return plate(t('Conta i contenitori dell’array esterno','Count the containers in the outer array'),
      t('Ogni riquadro grande è un elemento di insertMany e riceve un’identità propria. I tre stage sono distribuiti nei due documenti: build contiene lint e test, deploy contiene push.',
        'Each large rectangle is one element of insertMany and receives its own identity. The three stages sit inside two documents: build contains lint and test, and deploy contains push.'),
      svg(291,201,t('Un array esterno racchiude due documenti. Nel primo sono annidati lint e test. Nel secondo si trova push.', 'An outer array holds two documents. Lint and test are nested in the first, and push in the second.'),d));
  }

  function shards(t) {
    const d=text(8,18,t('Partizione','Partition'),'db-start db-label') + ['N1','N2','N3'].map((n,i)=>text(124+i*67,18,n,'db-label')).join('') +
      [0,1,2].map((r)=>{
        const y=37+r*39;
        return text(11,y+18,'S'+(r+1),'db-start db-mono') + [0,1,2].map((c)=>{
          if(r===c)return chip(102+c*67,y,44,'P','db-filled');
          if(c===(r+1)%3)return chip(102+c*67,y,44,'R');
          return text(123+c*67,y+18,'—','db-small');
        }).join('');
      }).join('') + text(144,175,t('P  primaria     R  replica','P  primary     R  replica'),'db-small');
    return plate(t('Tre partizioni logiche occupano sei posizioni','Three logical partitions occupy six positions'),
      t('Ogni riga rappresenta la stessa porzione dei 900 articoli su due nodi diversi. La matrice mostra una collocazione possibile: un primario e una replica per riga. Una ricerca globale necessita di una risposta per riga, da una copia disponibile.',
        'Each row represents the same portion of the 900 articles on two different nodes. This is one possible placement: one primary and one replica per row. A global search needs one answer from each row, using an available copy.'),
      svg(292,188,t('S1: primaria su N1, replica su N2. S2: primaria su N2, replica su N3. S3: primaria su N3, replica su N1.', 'S1 primary on N1, replica on N2. S2 primary on N2, replica on N3. S3 primary on N3, replica on N1.'),d));
  }

  const renderers = {
    '12-0-1': warmCache, '12-1-0': atomicity,
    '13-0-0': buffer, '13-0-1': pins,
    '14-1-0': rangeScan, '14-1-1': bitmap,
    '15-0-0': pushdown, '15-0-1': histogram,
    '16-0-0': indexCost, '16-0-1': accessPath,
    '17-0-0': lostUpdate, '17-1-2': deadlock,
    '18-0-1': durableLog, '18-1-0': checkpoint,
    '19-1-0': twoPhase, '19-1-1': uncertainty, '19-2-0': parallel,
    '20-0-1': distributedMean, '20-1-0': partition,
    '21-0-1': nested, '21-1-1': aggregation,
    '22-0-0': postings, '22-2-0': shards
  };
  window.atlasDatabaseFigures = Object.fromEntries(Object.entries(renderers).map(([sid, render]) =>
    [sid, (_slide, lang) => render((italian, english) => lang === 'en' ? english : italian)]));
})();
