/* Each key identifies the worked example whose quantities are drawn. */
(() => {
  'use strict';

  // Only authored diagram text reaches these helpers. Slide content is never interpolated.
  function caption(heading, reading, drawing) {
    const figure = document.createElement('figure');
    figure.className = 'study-figure';
    figure.innerHTML = '<div class="sfig-drawing">' + drawing + '</div><figcaption><strong>' +
      heading + '</strong><span>' + reading + '</span></figcaption>';
    return figure;
  }

  function row(label, content) {
    return '<div class="sfig-section"><div class="sfig-label">' + label + '</div>' + content + '</div>';
  }

  function pair(left, right) {
    return '<div class="sfig-pair">' + left + right + '</div>';
  }

  function splitBar(left, right, leftShare) {
    return '<div class="sfig-split" style="--share:' + leftShare + '%"><span>' + left +
      '</span><span>' + right + '</span></div>';
  }

  function key(left, right) {
    return '<div class="sfig-key"><span><i></i>' + left + '</span><span><i></i>' + right + '</span></div>';
  }

  function bars(entries) {
    return '<div class="sfig-bars">' + entries.map(([label, value, max, display, tone]) =>
      '<div><span>' + label + '</span><i aria-hidden="true"><b class="' + (tone || '') +
      '" style="width:' + (100 * value / max) + '%"></b></i><strong>' + display + '</strong></div>'
    ).join('') + '</div>';
  }

  function lineSeries(values, label) {
    const points = values.map((v, i) => [30 + 80 * i, 110 - 1.55 * v]);
    const coords = points.map(([x, y]) => x + ',' + y).join(' ');
    return '<svg class="sfig-speed" viewBox="0 0 220 104" role="img" aria-label="' + label + '">' +
      '<path class="sfig-axis" d="M 16 78 H 204"/><path class="sfig-dash" d="M 16 48 H 204"/>' +
      '<polyline class="sfig-line" points="' + coords + '"/>' + points.map(([x, y], i) =>
        '<circle cx="' + x + '" cy="' + y + '" r="4"/><text x="' + x + '" y="' + (y-9) + '">' +
        values[i] + '</text><text class="sfig-tick" x="' + x + '" y="97">t' + (i+1) + '</text>').join('') + '</svg>';
  }

  function centroidLine(centres, label) {
    const x = value => 10 + 32 * value;
    return '<svg class="sfig-numberline" viewBox="0 0 306 72" role="img" aria-label="' + label + '">' +
      '<path class="sfig-axis" d="M10 37H298"/>' + [1,2,3,8].map(v =>
        '<path class="sfig-axis" d="M' + x(v) + ' 34v11"/><text x="' + x(v) + '" y="65">' + v + '</text>'
      ).join('') + [1,3,8].map(v => '<circle cx="' + x(v) + '" cy="37" r="5"/>').join('') +
      centres.map(v => '<path class="sfig-diamond" d="M' + x(v) + ' 4l7 7-7 7-7-7Z"/>' +
        '<line class="sfig-dash" x1="' + x(v) + '" x2="' + x(v) + '" y1="19" y2="30"/>').join('') + '</svg>';
  }

  // Coordinates are in diagram units. Layouts share CSS colours and retain their axes on small screens.
  function diagram(height, description, contents, width = 340) {
    return '<svg class="atlas-diagram" viewBox="0 0 ' + width + ' ' + height + '" role="img"><title>' +
      description + '</title>' + contents + '</svg>';
  }
  function label(x, y, value, style = '', anchor = 'middle') {
    return '<text x="' + x + '" y="' + y + '" class="chart-text ' + style +
      '" style="text-anchor:' + anchor + '">' + value + '</text>';
  }
  function trace(d, style = 'ink') { return '<path class="chart-stroke ' + style + '" d="' + d + '"/>'; }
  function dot(x,y,r=4,style='filled') {
    return '<circle class="chart-point ' + style + '" cx="' + x + '" cy="' + y + '" r="' + r + '"/>';
  }
  function block(x,y,w,h,style='soft',radius=2) {
    return '<rect class="chart-block ' + style + '" x="' + x + '" y="' + y + '" width="' + w +
      '" height="' + h + '" rx="' + radius + '"/>';
  }
  function arrow(x1,y1,x2,y2,style='ink') {
    const angle=Math.atan2(y2-y1,x2-x1), size=6;
    const end=offset=>[x2-size*Math.cos(angle+offset), y2-size*Math.sin(angle+offset)].join(' ');
    return trace('M'+x1+' '+y1+' L'+x2+' '+y2+' M'+end(-.55)+' L'+x2+' '+y2+' L'+end(.55),style);
  }
  function reservation(t) {
    const heading=t('Due letture, una sola prenotazione','Two reads, one booking');
    function sequence(winner) {
      const a=56,b=288,db=172,first=winner==='A'?a:b,second=winner==='A'?b:a;
      const loser=winner==='A'?'B':'A';
      const desc=t('Il tempo scorre verso il basso. Entrambi leggono un posto libero. '+winner+' lo prenota. La richiesta successiva di '+loser+' aggiorna zero righe.',
        'Time runs downwards. Both see one free seat. '+winner+' books it. The subsequent request from '+loser+' updates zero rows.');
      const message=(from,to,y,text,style)=>arrow(from,y,to,y,style)+label((from+to)/2,y-6,text,'small');
      const state=(y,text,style)=>block(db-25,y-9,50,18,style,8)+label(db,y+4,text,'small bold');
      const report=(x,y,ok)=>dot(x,y,8,ok?'success':'stop')+trace(ok?'M'+(x-4)+' '+y+' l3 3 5 -6':'M'+(x-3)+' '+(y-3)+' l6 6 m-6 0 6 -6','symbol');
      return diagram(278,desc,
        [a,b].map(x=>trace('M'+(x-11)+' 15h22v13h-22z M'+x+' 28v4m-6 0h12','ink')).join('')+
        trace('M161 16c0-5 22-5 22 0s-22 5-22 0zm0 0v13c0 5 22 5 22 0V16m-22 7c0 5 22 5 22 0','ink')+
        label(a,49,'Client A','bold')+label(db,49,t('Biglietteria','Ticket service'),'bold')+label(b,49,'Client B','bold')+
        [a,db,b].map(x=>trace('M'+x+' 56V268','guide dashed')).join('')+
        arrow(9,72,9,261,'guide')+label(13,69,t('Tempo','Time'),'tiny','start')+
        state(74,t('libero','free'),'empty')+
        message(db-4,a+3,104,t('1 libero','1 free'),'muted')+message(db+4,b-3,104,t('1 libero','1 free'),'muted')+
        dot(a,104,3,'open')+dot(b,104,3,'open')+
        message(first,db,140,t('prenota','book'),'accent')+
        state(159,winner,'selected')+message(db,first,183,t('conferma','confirmed'),'accent')+report(first,183,true)+
        message(second,db,216,t('prenota','book'),'ink')+
        state(234,winner,'selected')+message(db,second,258,t('0 righe','0 rows'),'warn')+report(second,258,false));
    }
    const explain=winner=>t('Entrambi leggono lo stesso posto libero. In questa esecuzione '+winner+' arriva per primo all’aggiornamento condizionale. La conferma parte dopo il commit. Quando arriva l’altra richiesta, il posto è già assegnato.',
      'Both clients see the same free seat. In this execution '+winner+' reaches the conditional update first. Confirmation follows commit. By the time the other request arrives, the seat is taken.');
    let winner='A';
    const figure=caption(heading,explain(winner),sequence(winner));
    figure.dataset.position='after-lead';
    const swap=document.createElement('button');
    swap.type='button';swap.className='chart-switch';
    swap.textContent=t('Inverti l’ordine di arrivo','Reverse arrival order');
    const drawing=figure.querySelector('.sfig-drawing'),captionText=figure.querySelector('figcaption span');
    captionText.setAttribute('aria-live','polite');drawing.append(swap);
    swap.addEventListener('click',()=>{
      winner=winner==='A'?'B':'A';
      drawing.querySelector('svg').outerHTML=sequence(winner);
      captionText.textContent=explain(winner);
    });
    return figure;
  }


  const figures = {
    '00-0-0': reservation,

    '00-1-1'(t) {
      const desc=t('Un adattatore da 40 € o due cavi da 20 € producono la stessa riga aggregata da 40 €. Dal totale manca l’identità del prodotto.',
        'One €40 adapter and two €20 cables produce the same €40 total. The product identity is lost.');
      return caption(t('Due ordini distinti lasciano la stessa impronta', 'Two orders leave the same total'),desc,
        diagram(119,desc,block(10,15,127,25,'selected')+label(73,32,t('Adattatore · €40','Adapter · €40'),'small bold')+
          [10,76].map(x=>block(x,80,61,25,'warm')+label(x+30,97,t('Cavo €20','Cable €20'),'small')).join('')+
          trace('M140 27h20l35 32M140 93h20l35-34','ink')+arrow(194,59,224,59)+
          block(225,40,103,39,'empty')+label(276,65,'€40','bold')));
    },

    '01-0-0'(t) {
      return caption(t('Il peso del traffico nel tasso complessivo', 'How the traffic mix weights the overall error rate'),
        t('A parità di codice, sostituire 600 scritture con 600 letture riduce di 24 gli errori attesi su 1.000 richieste.',
          'With the same code, replacing 600 writes with 600 reads cuts the expected error count by 24 per 1,000 requests.'),
        key(t('Letture · 1% di errori', 'Reads · 1% error rate'), t('Scritture · 5% di errori', 'Writes · 5% error rate')) +
        row(t('Mattino · 42 errori attesi (4,2%)', 'Morning · 42 expected errors (4.2%)'), splitBar('200','800',20)) +
        row(t('Pomeriggio · 18 errori attesi (1,8%)', 'Afternoon · 18 expected errors (1.8%)'), splitBar('800','200',80)));
    },

    '01-0-1'(t) {
      const desc=t('Se l’errore avviene subito dopo l’importazione, la finestra per fermare il rilascio occupa solo i primi 30 secondi dei 600 che separano due importazioni.',
        'If an error occurs just after an import, the rollback window takes up only the first 30 of the 600 seconds until the next import.');
      return caption(t('Quanto tempo resta per intervenire?', 'How long is there to act?'),desc,
        diagram(100,desc,block(20,46,300,13,'soft')+block(20,46,15,13,'selected')+
          trace('M20 42v26 M35 35v32 M320 40v27','ink')+
          label(20,84,'0','small')+label(37,29,'30 s','bold','start')+label(320,84,'10 min','small','end')+
          label(205,33,t('attesa fino alla prossima importazione','wait for next import'),'small')));
    },

    '01-1-0'(t) {
      const desc=t('Le due letture segnano 20 °C agli estremi di un minuto. Una possibile traccia sale e ridiscende in mezzo, mentre una seconda resta costante. Il monitor vede gli stessi due punti.',
        'Two polls read 20 °C at the ends of one minute. One possible trace briefly rises in between and another stays flat. Both produce the same two observations.');
      return caption(t('Quali temperature sono compatibili con due letture?', 'Which histories fit two readings?'),desc,
        diagram(122,desc,
          trace('M29 89H312','guide dashed')+trace('M29 89H148l9-48h33l8 48H312','accent')+
          dot(29,89,5)+dot(312,89,5)+label(48,77,'20 °C','small')+label(294,77,'20 °C','small')+
          label(174,27,t('Possibile picco di 10 s','Possible 10 s spike'),'small')+
          label(29,111,'12:00','small')+label(308,111,'12:01','small')));
    },

    '01-2-0'(t) {
      const desc=t('In questa ipotesi la complessità del ticket influenza sia l’assegnazione del team sia il tempo di risoluzione. Il confronto fra le medie dei team mescola questi percorsi.',
        'In this hypothesis ticket difficulty affects both assignment to a team and time to resolution. Comparing team averages mixes these paths.');
      return caption(t('Una possibile causa comune', 'A possible common cause'),desc,
        diagram(125,desc,label(170,26,t('Complessità del ticket','Ticket difficulty'),'bold')+
          arrow(149,35,77,81,'accent')+arrow(191,35,263,81,'accent')+
          label(75,107,t('Team assegnato','Assigned team'),'bold')+label(263,107,t('Durata del ticket','Resolution time'),'bold')));
    },

    '02-0-0'(t) {
      const desc=t('Una vendita cade in ottobre sul tratto Est. Il confine del primo novembre assegna al negozio il distretto Ovest.',
        'An October sale lies on the East interval. From 1 November, the store belongs to West.');
      return caption(t('Quale distretto vale alla data della vendita?', 'Which district applied on the sale date?'),desc,
        diagram(108,desc,
          label(18,18,t('Negozio 18','Store 18'),'bold','start')+
          block(18,42,151,27,'selected')+block(169,42,153,27,'warm')+
          label(90,60,t('Est','East'),'bold')+label(245,60,t('Ovest','West'),'bold')+
          trace('M169 29v48','ink')+label(174,24,t('1 novembre','1 November'),'small','start')+
          trace('M68 70v12','accent')+dot(68,69,3)+label(68,99,t('vendita di ottobre','October sale'),'small')));
    },

    '02-1-0'(t) {
      const desc=t('Le due barre condividono la scala giornaliera. Le vendite coprono dal 1° al 30 novembre. La campagna inizia tre giorni dopo e comprende anche il 1° dicembre.',
        'Both bars use the same daily scale. Sales cover 1–30 November. The campaign begins three days later and includes 1 December.');
      return caption(t('Lo stesso nome copre due intervalli diversi', 'One label covers two different date ranges'),desc,
        diagram(133,desc,
          label(15,20,t('Vendite','Sales'),'bold','start')+block(17,29,294,15,'selected')+
          label(15,70,t('Campagna','Campaign'),'bold','start')+block(46.4,79,274.4,15,'warm')+
          [17,46.4,311,320.8].map(x=>trace('M'+x+' 96v7','guide')).join('')+
          label(17,117,t('1 nov','1 Nov'),'small','start')+label(75,117,t('4 nov','4 Nov'),'small')+
          label(320,117,t('1 dic incluso','1 Dec included'),'small','end')+
          trace('M46.4 102l9 4','guide')));
    },

    '03-1-0'(t) {
      const bars=y=>Array.from({length:10},(_,i)=>block(122+i*15,y-5,11,10,'selected')).join('');
      const rents=(n,y)=>Array.from({length:n},(_,i)=>dot(128+i*15,y,5,'solid-warm')).join('');
      const desc=t('Le due fotografie contengono dieci bici ciascuna. I tre noleggi di lunedì e i quattro di martedì sono sette eventi distinti.',
        'Both snapshots contain ten bikes. Monday’s three rentals and Tuesday’s four are seven distinct events.');
      return caption(t('Scorte e flussi si sommano in modi diversi', 'Stock and flow aggregate differently'),desc,
        diagram(162,desc,label(17,18,t('Bici alle 20','Bikes at 20:00'),'bold','start')+
          label(16,45,t('Lunedì','Monday'),'small','start')+bars(41)+label(303,45,'10','bold')+
          label(16,69,t('Martedì','Tuesday'),'small','start')+bars(65)+label(303,69,'10','bold')+
          label(17,102,t('Noleggi nel giorno','Rentals during the day'),'bold','start')+
          label(16,129,t('Lunedì','Monday'),'small','start')+rents(3,125)+label(303,129,'3','bold')+
          label(16,153,t('Martedì','Tuesday'),'small','start')+rents(4,149)+label(303,153,'4','bold')));
    },

    '03-2-0'(t) {
      const desc=t('Nel primo schema la regione è dentro la dimensione Negozio. Nel secondo è una tabella separata raggiunta passando da Negozio e Città. Ogni linea collega due tabelle.',
        'In the first schema, region is an attribute inside Store. In the second, a separate Region table is reached via Store and City. Each line represents a join.');
      const node=(x,y,width,txt)=>block(x,y,width,27,'empty')+label(x+width/2,y+18,txt,'small');
      return caption(t('Segui il percorso dalla vendita alla regione', 'Trace the joins from sale to region'),desc,
        diagram(151,desc,label(12,19,t('Stella','Star'),'bold','start')+
          node(12,29,59,t('Fatto','Fact'))+trace('M71 42h21','ink')+block(92,25,177,38,'selected')+
          label(180,48,t('Negozio [città, regione]','Store [city, region]'),'small bold')+
          label(12,97,t('Fiocco di neve','Snowflake'),'bold','start')+trace('M30 125h269','ink')+
          node(12,112,54,t('Fatto','Fact'))+node(84,112,70,t('Negozio','Store'))+
          node(172,112,54,t('Città','City'))+node(244,112,77,t('Regione','Region'))));
    },

    '03-2-1'(t) {
      return caption(t('Dove finiscono gli 80 € della vendita?', 'Where does the €80 sale go?'),
        t('Ogni barra intera vale 80 €. Con il credito integrale le categorie sommano 160 €. Ripartendo i pesi, i due importi tornano alla vendita originale.',
          'One full bar is €80. Giving full credit to each category yields €160. The weighted allocation adds back to the original sale.'),
        key(t('Escursionismo','Hiking'),t('Regalo','Gifts'))+
        row(t('Dopo la join · credito integrale', 'After the join · full credit'),'<div class="allocation-bars"><div class="allocation-full">€80</div><div class="allocation-full warm">€80</div></div>')+
        row(t('Stessa vendita · pesi 75% e 25%', 'Same sale · weights of 75% and 25%'),'<div class="allocation-bars"><div>'+splitBar('€60','€20',75)+'</div></div>'));
    },

    '04-1-1'(t) {
      const months = [t('Feb','Feb'),t('Mar','Mar'),t('Apr','Apr'),t('Mag','May'),t('Giu','Jun')];
      function calendar(amounts) {
        return '<div class="sfig-months">' + amounts.map(([v,state],i) =>
          '<div class="' + state + '"><small>' + months[i] + '</small><strong>' + v + '</strong>' +
          (state.includes('sfig-gap') ? '<span class="sfig-sr">' + t('Nessuna riga.', 'No row.') + '</span>' : '') +
          '<span class="sfig-sr">' + (state.includes('sfig-in') ? t('Nella finestra.', 'Inside the window.') : t('Fuori dalla finestra.', 'Outside the window.')) + '</span></div>'
        ).join('') + '</div>';
      }
      return caption(t('La finestra di giugno con aprile assente', 'The June window when April has no row'),
        t('Le celle bordate appartengono alla finestra. ROWS risale fino alla terza riga osservata. RANGE include aprile nel periodo, ma quel mese non contribuisce con un valore osservato.',
          'Outlined cells belong to the window. ROWS reaches back to the third observed row. RANGE covers April too, but no observed value contributes for that month.'),
        row('ROWS · €90', calendar([['10',''],['20','sfig-in'],['—','sfig-gap'],['30','sfig-in'],['40','sfig-in']])) +
        row('RANGE · €70', calendar([['10',''],['20',''],['—','sfig-in sfig-gap'],['30','sfig-in'],['40','sfig-in']])));
    },

    '04-2-0'(t) {
      const desc=t('Le colonne allineano i negozi con fatturato 90, 90 e 80. Il terzo negozio occupa il rango 3 con RANK e il rango 2 con DENSE_RANK. Sono evidenziati i ranghi ammessi dalla soglia due.',
        'The columns align stores with revenues of 90, 90 and 80. The third store ranks 3 using RANK and 2 using DENSE_RANK. Shading indicates ranks at or below two.');
      const scores=(y,values)=>values.map((v,i)=>block(130+i*63,y,50,21,v<=2?'selected':'empty')+label(155+i*63,y+15,v,'small bold')).join('');
      return caption(t('Il salto dopo un ex aequo', 'The gap after a tie'),desc,
        diagram(114,desc,label(12,25,t('Fatturato','Revenue'),'bold','start')+
          [90,90,80].map((v,i)=>label(155+i*63,25,v,'bold')).join('')+
          label(12,61,'RANK','small','start')+scores(46,[1,1,3])+
          label(12,95,'DENSE_RANK','small','start')+scores(80,[1,1,2])));
    },

    '05-0-1'(t) {
      return caption(t('Il risparmio cambia con la frequenza', 'Frequency changes the payoff'),
        t('B fa risparmiare più secondi sulla singola esecuzione. Sul carico di un giorno, le mille esecuzioni di A portano il risparmio lordo a 2.000 secondi. Ogni coppia di barre ha una scala comune.',
          'B saves more seconds per run. Over a day, one thousand runs of A save 2,000 seconds before maintenance costs. Each pair of bars shares a scale.'),
        row(t('Secondi per esecuzione','Seconds per run'),bars([['A',2,30,'2 s',''],['B',30,30,'30 s','sfig-muted']]))+
        row(t('Secondi al giorno','Seconds per day'),bars([['A',2000,2000,'2 000 s',''],['B',300,2000,'300 s','sfig-muted']])));
    },

    '05-1-0'(t) {
      const desc=t('Da quattro pezzi si può restare a quattro oppure scendere a tre con una vendita e risalire a quattro con un reso. Le due fotografie coincidono.',
        'Stock can stay at four or drop to three after a sale and rise to four after a return. Both snapshots are identical.');
      return caption(t('Che cosa succede tra le due fotografie?', 'What happens between the snapshots?'),desc,
        diagram(146,desc,
          label(16,16,t('Pezzi','Units'),'small','start')+
          trace('M39 34v73h278','guide')+label(25,55,'4','small')+label(25,102,'3','small')+
          trace('M40 50H315','guide dashed')+trace('M40 50H132V97H239V50H315','accent')+
          [40,315].map(x=>dot(x,50,5)).join('')+label(40,128,'09:00','small')+label(304,128,'10:00','small')+
          label(122,80,t('−1','−1'),'small','end')+label(249,80,'+1','small','start')+
          label(184,38,t('nessun movimento','no transactions'),'small')+label(184,115,t('vendita e reso','sale and return'),'small')));
    },

    '06-0-0'(t) {
      return caption(t('La stessa media può nascondere una frenata', 'The same average can hide braking'),
        t('Esempio con tre campioni a intervalli uguali, in km/h. La linea tratteggiata segna la media 40 in entrambe le tracce. Solo la seconda registra una diminuzione della velocità.',
          'Illustrative speeds sampled at three equally spaced times, in km/h. The dashed line marks the mean of 40 on both traces. Only the second trace records a drop in speed.'),
        pair(row(t('Mezzo A · km/h','Vehicle A · km/h'),lineSeries([30,40,50],t('Velocità in ordine temporale: 30, 40, 50 km/h.','Speeds in time order: 30, 40, 50 km/h.'))),
          row(t('Mezzo B · km/h','Vehicle B · km/h'),lineSeries([50,40,30],t('Velocità in ordine temporale: 50, 40, 30 km/h.','Speeds in time order: 50, 40, 30 km/h.')))));
    },

    '06-1-0'(t) {
      const desc=t('La stessa partenza a Porta Nuova ha due orari. Tre intervalli da un minuto separano le 8:10 previste dalle 8:13 osservate.',
        'One departure from Porta Nuova has two times. Three one-minute intervals separate the scheduled 8:10 from the observed 8:13.');
      return caption(t('Il ritardo appartiene alla stessa partenza', 'The delay belongs to one departure'),desc,
        diagram(97,desc,label(166,18,t('Porta Nuova · partenza','Porta Nuova · departure'),'bold')+
          trace('M55 51H283','accent')+[55,131,207,283].map(x=>trace('M'+x+' 46v10','ink')).join('')+
          dot(55,51,5,'open')+dot(283,51,5)+label(169,42,'+3 min','small bold')+
          label(55,80,t('8:10 prevista','8:10 scheduled'),'small')+label(283,80,t('8:13 osservata','8:13 observed'),'small')));
    },

    '07-1-0'(t) {
      const desc=t('Le modifiche al repository sono disponibili prima del taglio di previsione. Il codice di uscita viene prodotto solo dopo, alla fine della build.',
        'Repository changes are available before the prediction cutoff. The exit code appears only when the build has finished.');
      return caption(t('Il confine temporale delle feature', 'Which side of the prediction cutoff?'),desc,
        diagram(133,desc,
          block(17,33,137,72,'soft')+block(154,33,168,72,'empty')+
          arrow(18,85,320,85,'ink')+trace('M154 28v75','warn')+
          label(154,21,t('Previsione all’avvio','Prediction at launch'),'bold')+
          dot(74,85,5,'filled')+dot(280,85,5,'open')+
          label(75,59,t('Modifiche al codice','Code changes'),'small')+label(257,60,t('Codice di uscita','Exit code'),'small')+
          label(80,123,t('Già osservabile','Available now'),'small')+label(247,123,t('Osservabile alla fine','Available at completion'),'small')));
    },

    '08-1-0'(t) {
      const desc=t('Su cento parti uguali la quota vera delle interruzioni ne occupa una. Nel campione occupa metà della barra. Pesare ogni corsa regolare per 99 ripristina la proporzione dell’archivio.',
        'Disruptions occupy one part in a hundred in the archive, but half the sample. Weighting each sampled regular trip by 99 restores the original proportion.');
      const proportion=(y,p)=>block(19,y,300,14,'soft')+block(19,y,p*3,14,'warm',0);
      return caption(t('Perché il campione mostra il 50% di interruzioni?', 'Why are half the sampled trips disrupted?'),desc,
        diagram(152,desc,label(19,19,t('Archivio · 10 su 1.000','Archive · 10 of 1,000'),'bold','start')+proportion(27,1)+
          label(19,69,t('Campione · 10 su 20','Sample · 10 of 20'),'bold','start')+proportion(77,50)+
          label(19,119,t('Dopo i pesi · 10 su 1.000','After weighting · 10 of 1,000'),'bold','start')+proportion(127,1)));
    },

    '08-2-0'(t) {
      return caption(t('Il vicino dipende dal peso delle coordinate', 'The nearest neighbour depends on coordinate weights'),
        t('Le barre confrontano le distanze euclidee entro ciascun pannello. Passando dai chilometri ai metri il vicino cambia da B ad A, benché i due percorsi siano gli stessi.',
          'The bars compare Euclidean distances within each panel. Changing kilometres to metres switches the nearest neighbour from B to A, although the trips are unchanged.'),
        row(t('Percorso in km, ritardo in min','Distance in km, delay in min'),
          bars([['A',Math.sqrt(17),Math.sqrt(17),'√17','sfig-muted'],['B',Math.sqrt(10),Math.sqrt(17),'√10','']])) +
        row(t('Percorso in m, ritardo in min','Distance in m, delay in min'),
          bars([['A',Math.sqrt(1000016),Math.sqrt(9000001),'≈ 1 000',''],['B',Math.sqrt(9000001),Math.sqrt(9000001),'≈ 3 000','sfig-muted']])));
    },

    '08-2-1'(t) {
      const desc=t('Le fermate A, B e C sono visitate da almeno una sessione. Soltanto B è condivisa. Le fermate mai visitate non entrano nel rapporto uno su tre.',
        'Stops A, B and C are visited in at least one session. Only B is shared. Stops visited by neither session do not enter the one-in-three ratio.');
      return caption(t('Jaccard sulle fermate visitate', 'Jaccard similarity for visited stops'),desc,
        diagram(118,desc,
          block(163,10,36,91,'soft')+
          ['A','B','C','…'].map((v,i)=>label(133+i*48,27,v,'bold')).join('')+
          label(12,58,t('Sessione 1','Session 1'),'small','start')+label(12,86,t('Sessione 2','Session 2'),'small','start')+
          [[true,true,false,false],[false,true,true,false]].map((group,j)=>group.map((on,i)=>on?dot(133+i*48,54+j*28,5):trace('M'+(129+i*48)+' '+(54+j*28)+'h8','guide')).join('')).join('')+
          trace('M125 99v5h113v-5','ink')+label(181,117,t('unione','union'),'small')));
    },

    '09-0-0'(t) {
      const cells = Array.from({length:100},(_,i) => '<i class="' + (i<8?'sfig-both':i<10?'sfig-tea':'') + '"></i>').join('');
      return caption(t('Otto scontrini, due denominatori', 'Eight receipts, two denominators'),
        t('Il supporto conta 8 scontrini su tutti i 100. Per la confidenza la popolazione si restringe ai 10 scontrini con tè nella prima fila, di cui 8 con miele.',
          'Support counts 8 receipts out of all 100. For confidence, look only at the 10 tea receipts in the first row, 8 of which also contain honey.'),
        '<div class="sfig-receipts"><div class="sfig-dotgrid" aria-hidden="true">' + cells + '</div><div class="sfig-receipt-key">' +
        [[t('Tè e miele','Tea and honey'),'sfig-both',8],[t('Tè senza miele','Tea without honey'),'sfig-tea',2],[t('Senza tè','No tea'),'',90]]
          .map(([name,mark,n])=>'<div><span class="sfig-dotgrid" aria-hidden="true"><i class="'+mark+'"></i></span>'+name+' · '+n+'</div>').join('') +
        '</div></div>');
    },

    '09-0-1'(t) {
      const tea = t('Tra chi acquista tè', 'Among tea buyers'), all = t('Tra tutti gli acquisti','Among all purchases');
      return caption(t('La linea di confronto per il miele', 'The baseline for honey purchases'),
        t('La differenza fra le barre cambia segno. Con la stessa confidenza, il lift passa da 4 nel negozio A a circa 0,89 nel negozio B.',
          'The gap between the bars reverses. With the same confidence, lift changes from 4 in shop A to about 0.89 in shop B.'),
        row(t('Negozio A','Shop A'),bars([[tea,80,100,'80%',''],[all,20,100,'20%','sfig-muted']])) +
        row(t('Negozio B','Shop B'),bars([[tea,80,100,'80%',''],[all,90,100,'90%','sfig-muted']])));
    },

    '09-1-0'(t) {
      const desc=t('Il gruppo degli scontrini con tè e miele ne contiene 8, sotto la soglia di 10. Gli scontrini che contengono anche limone sono racchiusi nello stesso gruppo e possono essere al massimo 8.',
        'There are 8 receipts containing tea and honey, below the threshold of 10. Receipts also containing lemon lie inside that same set, so there can be at most 8.');
      return caption(t('Un elemento in più può soltanto restringere la ricerca', 'One more item can only narrow the search'),desc,
        diagram(129,desc,block(17,13,307,97,'soft',10)+
          label(33,36,t('Tè + miele','Tea + honey'),'bold','start')+label(304,36,'8','bold','end')+
          block(42,50,239,45,'empty',7)+label(51,77,t('Tè + miele + limone','Tea + honey + lemon'),'small','start')+
          label(272,77,'≤ 8','bold','end')+label(320,126,t('Soglia richiesta · 10','Required threshold · 10'),'small','end')));
    },

    '09-1-1'(t) {
      const desc=t('Tre scontrini entrano nel nodo pane. Due continuano in tè, poi si dividono tra miele e limone. Il terzo continua da pane verso riso.',
        'All three receipts enter bread. Two continue to tea, then take separate branches to honey and lemon. The other receipt continues from bread to rice.');
      const node=(x,y,v)=>block(x-40,y-13,80,27,'empty',5)+label(x,y+5,v,'small bold');
      return caption(t('Tre scontrini condividono il prefisso pane', 'Three receipts share the bread prefix'),desc,
        diagram(135,desc,trace('M92 64L133 38 M92 64L133 100 M211 38L243 21 M211 38L243 65','accent')+
          node(54,64,t('pane','bread')+' · 3')+node(171,38,t('tè','tea')+' · 2')+
          node(171,100,t('riso','rice')+' · 1')+node(282,21,t('miele','honey')+' · 1')+node(282,65,t('limone','lemon')+' · 1')));
    },

    '10-0-1'(t) {
      const desc=t('Quattro piante in sofferenza e quattro sane nel padre. A sinistra finisce una sola pianta in sofferenza, a destra le altre sette. Il nodo puro pesa quindi un ottavo.',
        'The parent contains four stressed and four healthy plants. The left leaf receives just one stressed plant, leaving seven on the right. The pure leaf has a weight of one eighth.');
      function group(x,y,stressed,healthy) {
        return Array.from({length:stressed+healthy},(_,i)=>i<stressed?dot(x+17*i,y,5,'solid-warm'):block(x+17*i-5,y-5,10,10,'empty')).join('');
      }
      return caption(t('Quanto pesa la foglia pura?', 'How much does the pure leaf weigh?'),desc,
        diagram(128,desc,group(111,16,4,4)+trace('M165 30L60 68M165 30l62 38','ink')+
          group(60,81,1,0)+group(170,81,3,4)+label(60,110,t('Puro · 1/8','Pure · 1/8'),'bold')+
          label(221,110,t('Misto · 7/8','Mixed · 7/8'),'bold')));
    },

    '10-1-3'(t) {
      function lesionView(name, cell, description, mapLabel) {
        const position = (cell - 0.5) / 5 * 100;
        const cells = Array.from({length:25}, (_, index) => {
          const active = index === (cell - 1) * 5 + cell - 1;
          return '<i' + (active ? ' class="sfig-response"' : '') + '></i>';
        }).join('');
        return '<div class="sfig-lesion-view"><strong>' + name + '</strong>' +
          '<div class="sfig-lesion-crop" style="--spot:' + position + '%"><img src="leaf-patch.webp" alt="' +
          description + '" loading="lazy" decoding="async"></div>' +
          '<span>' + t('Mappa di risposta', 'Response map') + '</span>' +
          '<div class="sfig-activation-map" role="img" aria-label="' + mapLabel + '">' + cells + '</div></div>';
      }
      return caption(t('Lo stesso filtro in due posizioni', 'The same filter at two locations'),
        t('La macchia conserva forma e dimensione. Un filtro con pesi condivisi può risponderle in entrambe le posizioni. Le celle marcate illustrano dove cercare la risposta. Per misurare le attivazioni occorre eseguire una convoluzione con pesi numerici.',
          'The spot keeps its shape and size. A filter with shared weights can respond to it in both locations. The marked cells illustrate where to look for the response. Measuring the activations requires running a convolution with numerical weights.'),
        '<div class="sfig-lesions">' +
        lesionView(t('Ingresso A', 'Input A'), 2,
          t('Dettaglio di una foglia con la macchia in alto a sinistra.', 'Leaf detail with a spot towards the upper left.'),
          t('Griglia illustrativa di cinque righe e cinque colonne. Risposta nella seconda riga, seconda colonna.', 'Illustrative five-by-five grid. The marked response is in row two, column two.')) +
        lesionView(t('Ingresso B', 'Input B'), 4,
          t('La stessa macchia, alla stessa scala, in basso a destra.', 'The same spot, at the same scale, towards the lower right.'),
          t('Griglia illustrativa di cinque righe e cinque colonne. Risposta nella quarta riga, quarta colonna.', 'Illustrative five-by-five grid. The marked response is in row four, column four.')) + '</div>');
    },

    '10-2-1'(t) {
      const desc=t('Gli stessi sei veri positivi occupano le prime sei posizioni in entrambe le righe. Quattro falsi allarmi completano la prima, due casi sfuggiti la seconda.',
        'The same six true positives occupy the first six slots in both rows. Four false alarms complete the first row, two missed cases the second.');
      const strip=(y,tail)=>Array.from({length:6+tail},(_,i)=>i<6?dot(30+i*27,y,7,'filled'):block(23+i*27,y-7,14,14,'warm')).join('');
      return caption(t('Gli stessi sei casi, due popolazioni di riferimento', 'The same six cases, two reference groups'),desc,
        diagram(124,desc,
          label(17,18,t('Precisione · su 10 segnalazioni','Precision · among 10 alerts'),'bold','start')+strip(39,4)+
          label(17,81,t('Richiamo · su 8 piante in sofferenza','Recall · among 8 stressed plants'),'bold','start')+strip(101,2)+
          label(321,44,'6/10','small','end')+label(321,106,'6/8','small','end')));
    },

    '11-0-0'(t) {
      return caption(t('Un aggiornamento di k-means lungo una strada', 'One k-means update along a road'),
        t('I punti pieni sono le utenze, i rombi i centroidi. La media di 1 e 3 porta il primo centro al km 2. Il gruppo al km 8 ha un solo punto e il suo centro resta fermo.',
          'Solid dots are the customers and diamonds are the centroids. Averaging 1 and 3 moves the first centre to km 2. The group at km 8 has one point, so its centre stays put.'),
        row(t('Inizializzazione · km','Initial centres · km'),centroidLine([1,8],t('Utenze ai km 1, 3, 8. Centroidi ai km 1 e 8.','Customers at km 1, 3, 8. Centroids at km 1 and 8.'))) +
        row(t('Dopo il ricalcolo · km','After recomputing the means · km'),centroidLine([2,8],t('Utenze ai km 1, 3, 8. Centroidi ai km 2 e 8.','Customers at km 1, 3, 8. Centroids at km 2 and 8.'))));
    },

    '11-1-0'(t) {
      const desc=t('Con fermate ai km 0 e 1 nel gruppo A e 4 e 6 nel gruppo B, la coppia più vicina dista 3 km e la più lontana 6 km. Gli archi condividono lo stesso asse.',
        'Group A has stops at km 0 and 1, group B at 4 and 6. The nearest pair is 3 km apart and the farthest is 6 km apart. Both spans use the same axis.');
      const km=n=>34+45*n;
      return caption(t('Una coppia vicina e una coppia lontana', 'A nearest pair and a farthest pair'),desc,
        diagram(130,desc,trace('M30 65H312','guide')+
          [0,1,4,6].map(n=>(n<2?dot(km(n),65,6):block(km(n)-5,60,10,10,'warm'))+label(km(n),85,n,'small')).join('')+
          trace('M'+km(1)+' 54v-18H'+km(4)+'v18','accent')+label((km(1)+km(4))/2,27,'single · 3 km','small bold')+
          trace('M34 91v9h270v-9','warn')+label(169,121,'complete · 6 km','small bold')));
    },

    '11-2-0'(t) {
      const desc=t('Quattro punti core sono tutti collegati. Dal quarto si raggiunge il quinto, di bordo. Il sesto è vicino soltanto al quinto e resta fuori dal cluster.',
        'Four mutually connected core points form the core. The fifth point is a border point next to the fourth. The sixth is adjacent only to the fifth and stays outside the cluster.');
      const positions=[[38,45],[67,20],[66,77],[100,48]];
      let edges='';
      for(let i=0;i<positions.length;i++)for(let j=i+1;j<positions.length;j++)
        edges+=trace('M'+positions[i].join(' ')+'L'+positions[j].join(' '),'guide');
      return caption(t('La vicinanza da sola non propaga il cluster', 'A neighbour alone cannot extend the cluster'),
        desc+' '+t('Le linee indicano coppie entro ε. Con MinPts = 4 il punto di bordo ha solo tre punti nel proprio intorno, contando sé stesso.',
          'Lines join pairs within ε. With MinPts = 4, the border point has only three points in its neighbourhood, including itself.'),
        diagram(118,desc,edges+trace('M100 48H200','accent')+trace('M200 48H291','guide dashed')+
          positions.map(([x,y])=>dot(x,y,6)).join('')+dot(200,48,8,'open')+trace('M285 42l12 12m-12 0 12-12','warn')+
          label(65,102,t('4 core','4 core'),'small bold')+label(201,80,t('bordo','border'),'small bold')+
          label(292,80,t('rumore','noise'),'small bold')));
    },
  };

  window.renderStudyFigure = function renderStudyFigure(slide, lang) {
    if (typeof course !== 'undefined' && course && course.id !== '01SQJYG') return null;
    if (!slide) return null;
    const databaseFigure=window.atlasDatabaseFigures?.[slide.sid];
    if (databaseFigure) return databaseFigure(slide,lang);
    if (!Object.hasOwn(figures, slide.sid)) return null;
    const translate = (italian, english) => lang === 'en' ? english : italian;
    return figures[slide.sid](translate);
  };
})();
