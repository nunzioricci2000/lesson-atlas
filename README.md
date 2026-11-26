# Atlante · Lesson Atlas

Un corso interattivo di Data Science and Database Technology in italiano e inglese. Le 121 schede includono esempi svolti, figure, simulatori, esercitazioni, quiz e narrazione. Puoi riprendere dalla scheda in cui ti sei fermato. [Apri il corso in italiano](https://nunzioricci2000.github.io/lesson-atlas/?lang=it) · [Study in English](https://nunzioricci2000.github.io/lesson-atlas/?lang=en)

## Installazione su computer

Esegui il comando per il tuo sistema. L’installazione avviene nel tuo account e include le lezioni e tutte le 242 tracce audio. Se occorre, l’installer scarica uv e una versione compatibile di Python.

**macOS e Linux · Terminale**

```sh
curl -fsSL https://raw.githubusercontent.com/nunzioricci2000/lesson-atlas/v1.0.0/install.sh | sh
```

**Windows · PowerShell**

```powershell
irm https://raw.githubusercontent.com/nunzioricci2000/lesson-atlas/v1.0.0/install.ps1 | iex
```

**Se hai già uv**, questo singolo comando vale su tutti e tre i sistemi.

```sh
uv tool install https://github.com/nunzioricci2000/lesson-atlas/releases/download/v1.0.0/lesson_atlas-1.0.0-py3-none-any.whl
```

Per studiare, apri un nuovo terminale ed esegui `lesson-atlas`. Si apre il browser su <http://127.0.0.1:8767>. Nello stesso browser e a questo indirizzo ritrovi i progressi della precedente copia locale. Con `Ctrl+C` chiudi il server. Per avviarlo senza aprire il browser usa `lesson-atlas --no-browser`. [Release 1.0.0 e pacchetto scaricabile](https://github.com/nunzioricci2000/lesson-atlas/releases/tag/v1.0.0)

## iPhone, iPad e Android

Apri il [corso sul web](https://nunzioricci2000.github.io/lesson-atlas/). In Safari scegli **Condividi → Aggiungi alla schermata Home**. Su Android apri il menu di Chrome e scegli **Installa app** oppure **Aggiungi a schermata Home**. Dopo il primo caricamento online, l’app conserva lezioni, figure, simulatori e verifiche per lo studio offline. Ogni traccia audio viene salvata al primo ascolto. [Guida Apple](https://support.apple.com/guide/iphone/open-as-web-app-iphea86e5236/ios) · [Guida Chrome](https://support.google.com/chrome/answer/9658361?hl=it&co=GENIE.Platform%3DAndroid)

## Avvio dai sorgenti

Con Python 3.10 o successivo, dalla cartella del progetto esegui `python3 serve.py --open` (su Windows, `py -3 serve.py --open`). Il tutor generativo è facoltativo e richiede la connessione e la CLI Codex autenticata sul computer. Ogni richiesta al tutor usa l’account collegato.

## Studiare

Dalla pagina del corso puoi iniziare, tornare alla scheda o alla bozza di esercitazione, oppure scegliere un modulo. I 23 capitoli corrispondono ai blocchi di materiale 00–22. Le 57 sezioni e 121 schede sono disponibili in italiano e in inglese per studenti con basi di ingegneria informatica. Le durate sono stime editoriali. L’apertura della lezione introduce il problema tecnico, poi il lettore presenta i dati, il ragionamento e i controesempi svolti. Indice e Strumenti sono sempre accessibili durante la lettura. In Strumenti trovi voce, fonti con le pagine, tutor e selezione per i test. Ogni traccia audio segue il copione della scheda. Vedi [voce e rigenerazione](VOICE.md).

Il selettore **Italiano / English** cambia la lingua di letture, tutor, simulatori, esercizi, verifiche e voce. La scheda, i progressi e le bozze sono condivisi fra le edizioni nello stesso browser e indirizzo. Puoi aprire direttamente il [corso in italiano](http://127.0.0.1:8767/?lang=it) o il [corso in inglese](http://127.0.0.1:8767/?lang=en).

Trovi le parole chiave in **grassetto** nel passaggio che le spiega. Puoi attivare la parola o un altro termine sottolineato per leggerne la definizione. Le sigle tecniche sono sciolte alla prima introduzione nella scheda e nel glossario. I concetti che richiedono più passaggi hanno un approfondimento con esempio. Puoi tornare alla scheda da cui sei partito o cercare il termine nell’altra lingua nel [glossario](http://127.0.0.1:8767/concept.html?lang=it). Le tavole illustrano gli esempi nel punto in cui servono. Il [metodo per le illustrazioni](ILLUSTRATIONS.md) contiene riferimenti e indicazioni per creare le successive.

Alla fine della sezione puoi continuare, fare il test o aprire un’esercitazione scritta con soluzione commentata. L’esercitazione è accessibile anche dall’indice. Le bozze si salvano nel browser. I confronti segnati come svolti compaiono in Progressi. Le ipotesi salvate con la precedente edizione si ritrovano nell’esercitazione della relativa sezione. Due giorni dopo il completamento della lezione, dalla pagina del corso puoi affrontare un altro caso a distanza e scegliere quando rivederlo.

Nel lettore, seleziona una frase e usa il menu contestuale oppure apri **Strumenti → Chiedi a Codex**. Puoi chiedere un solo indizio, far controllare il primo passaggio del tuo tentativo, porre una domanda libera, generare un esempio, una domanda correggibile o un nuovo simulatore a stati. Codex riceve il testo della scheda, la selezione, la domanda e i turni recenti della finestra del tutor. Sul sito ospitato puoi aprire la stessa selezione nel tutor avviato sul tuo computer, oppure copiare la richiesta.

**Crea un test** combina domande delle schede scelte e attività sui simulatori pertinenti. Puoi selezionare moduli, lezioni, sezioni e singole schede. Il test in corso conserva le risposte verificate, anche dopo un ricaricamento. Alla fine di una sezione puoi verificarti o proseguire.

**Progressi** permette di esportare o ripristinare i risultati. I dati restano nel browser e sono distinti per indirizzo e materia. Per passare tra il sito e la copia locale puoi esportarli e importarli. In **Fonti e materiali** puoi associare URL di videolezioni e trascrizioni TXT, VTT o SRT a ciascun blocco. Conserva l’anno e il titolo della registrazione nella trascrizione per ritrovare l’abbinamento.

## Aggiungere una materia

1. Crea in `dist/` un pacchetto JSON sul modello di `data-science.json`. Assegna un ID stabile al corso e a ciascuna lezione. I gruppi elencano gli ID delle lezioni. Ogni lezione contiene sezioni, ciascuna con una lista di schede. Ogni scheda richiede titolo, spiegazione, punti, esempio, minuti, riferimento alla fonte, pagine e quiz con alternative, indice della soluzione e motivazione.
   Ogni lezione può avere un testo di ingresso `opening` e un caso di ripasso `retrieval` con `prompt` ed `explanation`. Ogni sezione accetta una transizione `bridge` e un esercizio `exercise` con `prompt` e `solution`. La scheda può avere una `scene` con il testo iniziale `lead`, una `table`, la nota `counterexample`, una chiusura `reveal` e il copione `narration`. La lettura mostra il ragionamento completo. `prompt` nella vecchia scena serve solo a identificare eventuali ipotesi già salvate. I pacchetti precedenti restano leggibili.
2. Registra il pacchetto in `dist/courses.js`. Con più corsi compare il selettore della materia. I collegamenti diretti accettano `?course=ID`. Il catalogo delle fonti contiene URL e numero di pagine. In una copia collocata nella struttura del corso, i PDF di 01SQJYG sono letti dalla cartella Lectures. Le altre installazioni rimandano alle dispense ufficiali online.
3. Associa le schede ai simulatori per ID. Puoi estendere il registro di `dist/labs.js` con il modello, i controlli, un obiettivo verificabile e la sua spiegazione. Il campo `audio` è facoltativo. Puoi fornire MP3 con nome `<lezione>-<indice sezione>-<indice scheda>.mp3`, con indici da zero. Senza MP3 il lettore usa la sintesi del browser, quando disponibile.
4. Mantieni stabili ID e ordine delle schede già distribuite. Le chiavi di avanzamento e i nomi delle tracce usano questi identificatori. Se riordini i materiali, migra le chiavi prima della pubblicazione.

Il frontend è statico e non richiede una compilazione. Il server locale aggiunge le dispense e il tutor. Il pacchetto distribuito contiene spiegazioni ed esempi originali, riferimenti ai PDF ufficiali e voce sintetica. Le risorse che lo studente aggiunge dal browser fanno parte della sua copia dei progressi.
