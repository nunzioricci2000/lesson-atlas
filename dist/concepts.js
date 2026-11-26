// Course vocabulary. The first name in each language is the display label.
const atlasConcepts = {
  "transaction": {
    "names": {
      "it": [
        "Transazione",
        "transazioni"
      ],
      "en": [
        "Transaction",
        "transactions"
      ]
    },
    "brief": {
      "it": "Gruppo di operazioni che il sistema di gestione della base di dati tratta come un’unica unità di lavoro.",
      "en": "A group of operations that the database management system treats as one unit of work."
    },
    "detail": {
      "it": "Due client possono leggere lo stesso posto libero anche in due transazioni distinte. Per riservarlo, aggiorna solo una riga ancora libera, verifica di aver modificato esattamente una riga e conferma al cliente dopo il commit.",
      "en": "Two clients can both read the same seat as available, even inside separate transactions. Reserve it with an update conditional on the seat still being free, verify that exactly one row changed, and confirm to the client after commit."
    },
    "example": {
      "it": "Se la prenotazione coinvolge due risorse, verifica quali modifiche devono riuscire o essere annullate insieme.",
      "en": "When a booking touches two resources, establish which changes must succeed or roll back together."
    },
    "reference": "00-0-0"
  },
  "oltp": {
    "names": {
      "it": [
        "OLTP",
        "Online Transaction Processing"
      ],
      "en": [
        "OLTP",
        "Online Transaction Processing"
      ]
    },
    "brief": {
      "it": "OLTP (Online Transaction Processing) gestisce operazioni brevi sullo stato corrente del servizio, come prenotare un posto e registrare il pagamento.",
      "en": "OLTP (Online Transaction Processing) handles short operations on the service’s current state, such as booking a seat and recording a payment."
    },
    "reference": "00-0-0"
  },
  "olap": {
    "names": {
      "it": [
        "OLAP",
        "Online Analytical Processing"
      ],
      "en": [
        "OLAP",
        "Online Analytical Processing"
      ]
    },
    "brief": {
      "it": "OLAP (Online Analytical Processing) permette di esplorare misure aggregate lungo dimensioni come tempo, prodotto e regione.",
      "en": "OLAP (Online Analytical Processing) explores aggregate measures along dimensions such as time, product and region."
    },
    "detail": {
      "it": "Fissa la misura, la dimensione lungo cui confrontarla e il livello di dettaglio richiesto. Un roll-up passa a un livello più aggregato. Per conservare il significato della misura bisogna conoscere i dati necessari per ricomporla.",
      "en": "Specify the measure, the dimension to compare it across and the level of detail. A roll-up moves to a more aggregated level. Preserving the meaning of the measure requires knowing which inputs are needed to recompute it."
    },
    "example": {
      "it": "I ricavi giornalieri di ciascun negozio si possono sommare per regione. Per lo scontrino medio regionale servono anche i numeri di scontrini, così i negozi piccoli ricevono il peso corretto.",
      "en": "Daily store revenue can be summed by region. Computing the regional mean receipt value also requires receipt counts so that small stores receive the correct weight."
    },
    "reference": "00-0-1"
  },
  "commit": {
    "names": {
      "it": [
        "Commit"
      ],
      "en": [
        "Commit"
      ]
    },
    "brief": {
      "it": "Decisione che rende definitive le modifiche di una transazione secondo le garanzie del sistema.",
      "en": "The decision that makes a transaction’s changes final under the system’s guarantees."
    },
    "reference": "00-0-0"
  },
  "grain": {
    "names": {
      "it": [
        "Granularità",
        "grana"
      ],
      "en": [
        "Grain",
        "granularity"
      ]
    },
    "brief": {
      "it": "Significato di una singola osservazione: per esempio una richiesta HTTP (Hypertext Transfer Protocol) oppure il totale di un endpoint in un’ora.",
      "en": "What one observation represents, such as one HTTP (Hypertext Transfer Protocol) request or one hourly total for an endpoint."
    },
    "detail": {
      "it": "Nel laboratorio Oracle il fatto registra un gruppo di chiamate. COUNT(*) restituisce i gruppi, mentre SUM(NumberOfCalls) restituisce le chiamate.",
      "en": "In the Oracle lab, one fact row represents a group of calls. COUNT(*) returns the number of groups, whereas SUM(NumberOfCalls) returns the number of calls."
    },
    "example": {
      "it": "Un totale mensile può rispondere a una domanda annuale. Per ritrovare il giorno di picco servono dettagli andati persi nell’aggregazione.",
      "en": "A monthly total can support an annual question. Recovering the peak day requires detail discarded by the aggregation."
    },
    "reference": "00-1-1"
  },
  "measure": {
    "names": {
      "it": [
        "Misura",
        "misure"
      ],
      "en": [
        "Measure",
        "measures"
      ]
    },
    "brief": {
      "it": "Quantità osservata a una granularità dichiarata, con un’unità e una regola di aggregazione.",
      "en": "A quantity recorded at a stated grain, with a unit and an aggregation rule."
    },
    "reference": "00-1-1"
  },
  "dimension": {
    "names": {
      "it": [
        "Dimensione",
        "dimensioni"
      ],
      "en": [
        "Dimension",
        "dimensions"
      ]
    },
    "brief": {
      "it": "Attributo o insieme di attributi che dà contesto a una misura, come data, negozio o regione.",
      "en": "An attribute or set of attributes that supplies context for a measure, such as date, store or region."
    },
    "reference": "02-0-1"
  },
  "prediction": {
    "names": {
      "it": [
        "Previsione",
        "previsioni"
      ],
      "en": [
        "Prediction",
        "predictions"
      ]
    },
    "brief": {
      "it": "Stima di un esito sconosciuto a partire da informazioni disponibili nel momento della decisione.",
      "en": "An estimate of an unknown outcome using information available at decision time."
    },
    "reference": "00-1-0"
  },
  "weighted": {
    "names": {
      "it": [
        "Media pesata",
        "media ponderata"
      ],
      "en": [
        "Weighted mean",
        "weighted average"
      ]
    },
    "brief": {
      "it": "Media in cui ogni valore contribuisce in proporzione a un peso. Per un tasso aggregato i pesi sono le quote dei rispettivi denominatori.",
      "en": "An average in which each value contributes according to a weight. For a pooled rate, the weights are the groups’ shares of the denominator."
    },
    "detail": {
      "it": "Il tasso totale di errore è la somma dei tassi per categoria moltiplicati per le quote delle richieste. Tenere fissi i tassi e cambiare le quote basta a modificare il report.",
      "en": "The overall error rate sums category error rates weighted by request shares. Holding the rates fixed and changing the shares is enough to move the report."
    },
    "example": {
      "it": "Con errori all’1% e al 5%, passare dal 20% all’80% di letture porta il tasso atteso dal 4,2% all’1,8%. Per confrontare due versioni, applica gli stessi pesi a entrambe.",
      "en": "With error rates of 1% and 5%, moving from 20% to 80% reads takes the expected rate from 4.2% to 1.8%. To compare releases, apply the same weights to both."
    },
    "reference": "01-0-0"
  },
  "latency": {
    "names": {
      "it": [
        "Latenza"
      ],
      "en": [
        "Latency"
      ]
    },
    "brief": {
      "it": "Tempo trascorso tra due eventi specificati, per esempio tra la richiesta e la risposta del servizio.",
      "en": "The elapsed time between two specified events, such as sending a request and receiving its response."
    },
    "reference": "01-0-1"
  },
  "sampling": {
    "names": {
      "it": [
        "Campionamento",
        "campione"
      ],
      "en": [
        "Sampling",
        "sample"
      ]
    },
    "brief": {
      "it": "Il campionamento seleziona le osservazioni da una popolazione. Il campione è l’insieme effettivamente selezionato.",
      "en": "Sampling selects observations from a population. The sample is the set actually selected."
    },
    "reference": "01-1-0"
  },
  "bias": {
    "names": {
      "it": [
        "Bias",
        "distorsione di selezione"
      ],
      "en": [
        "Bias",
        "selection bias"
      ]
    },
    "brief": {
      "it": "Errore sistematico che può derivare dal modo in cui si selezionano, misurano o utilizzano i dati.",
      "en": "A systematic error arising from how data are selected, measured or used."
    },
    "reference": "01-2-0"
  },
  "confounding": {
    "names": {
      "it": [
        "Confondimento",
        "fattore confondente"
      ],
      "en": [
        "Confounding",
        "confounder"
      ]
    },
    "brief": {
      "it": "L’associazione tra esposizione ed esito può riflettere anche l’effetto di una causa comune. Per esempio, la complessità dei ticket influenza sia l’assegnazione al team senior sia il tempo di chiusura.",
      "en": "An association between an exposure and an outcome can partly reflect a common cause. For example, ticket complexity can affect both assignment to the senior team and resolution time."
    },
    "detail": {
      "it": "Quando una terza variabile influenza sia l’esposizione al trattamento sia l’esito, un confronto grezzo può attribuire al trattamento una differenza dovuta alla composizione dei gruppi. Distinguere i gruppi aiuta se la variabile rilevante è misurata e il confronto resta possibile.",
      "en": "When a third variable influences both treatment assignment and outcome, a crude comparison can attribute a difference in group composition to the treatment. Examining comparable groups can help if the relevant variable is measured and there is overlap."
    },
    "example": {
      "it": "Una nuova versione del servizio viene distribuita soprattutto su nodi poco carichi. Se quei nodi hanno già meno errori, il confronto complessivo tra le versioni mescola l’effetto del carico con quello del rilascio.",
      "en": "A new service version is deployed mostly on lightly loaded nodes. If those nodes already have fewer errors, an overall comparison mixes the effect of load with the effect of the release."
    },
    "reference": "01-2-0"
  },
  "warehouse": {
    "names": {
      "it": [
        "Data warehouse",
        "warehouse"
      ],
      "en": [
        "Data warehouse",
        "warehouse"
      ]
    },
    "brief": {
      "it": "Archivio integrato e storico progettato per interrogazioni analitiche su dati di più origini.",
      "en": "An integrated historical store designed for analytical queries across data sources."
    },
    "reference": "00-0-1"
  },
  "fact": {
    "names": {
      "it": [
        "Tabella dei fatti",
        "tabella di fatto",
        "fatto",
        "fatti"
      ],
      "en": [
        "Fact table",
        "fact"
      ]
    },
    "brief": {
      "it": "Ogni riga di una tabella dei fatti registra un evento o uno stato alla granularità dichiarata e lo collega alle dimensioni. Può contenere misure numeriche, come il ricavo di una vendita.",
      "en": "Each fact-table row records an event or state at the declared grain and links it to its dimensions. The row may hold numerical measures such as sales revenue."
    },
    "reference": "02-0-1"
  },
  "lineage": {
    "names": {
      "it": [
        "Data lineage",
        "lineage",
        "provenienza"
      ],
      "en": [
        "Data lineage",
        "lineage",
        "provenance"
      ]
    },
    "brief": {
      "it": "Traccia delle origini e delle trasformazioni che hanno prodotto un dato pubblicato.",
      "en": "The record of the sources and transformations that produced a published value."
    },
    "reference": "02-1-1"
  },
  "hierarchy": {
    "names": {
      "it": [
        "Gerarchia",
        "gerarchie"
      ],
      "en": [
        "Hierarchy",
        "hierarchies"
      ]
    },
    "brief": {
      "it": "Relazione fra livelli di una dimensione, per esempio città, regione e paese.",
      "en": "A relationship between levels of a dimension, such as city, region and country."
    },
    "reference": "03-0-1"
  },
  "additive": {
    "names": {
      "it": [
        "Additività",
        "additiva",
        "additive",
        "semiadditiva"
      ],
      "en": [
        "Additivity",
        "additive",
        "semi-additive"
      ]
    },
    "brief": {
      "it": "Una misura additiva si può sommare lungo tutte le dimensioni pertinenti. Una misura semiadditiva si somma solo lungo alcune, come le biciclette disponibili in più stazioni allo stesso istante.",
      "en": "An additive measure can be summed across all relevant dimensions. A semi-additive measure can be summed across only some of them, such as bike inventory at different stations at the same instant."
    },
    "reference": "03-0-2"
  },
  "key": {
    "names": {
      "it": [
        "Chiave",
        "chiavi"
      ],
      "en": [
        "Key",
        "keys"
      ]
    },
    "brief": {
      "it": "Attributo o combinazione di attributi che identifica un record nel dominio dichiarato, oppure lo collega tramite una chiave corrispondente.",
      "en": "An attribute or combination of attributes that identifies a record in a stated domain, or links it through a matching key."
    },
    "reference": "03-0-1"
  },
  "join": {
    "names": {
      "it": [
        "Join"
      ],
      "en": [
        "Join"
      ]
    },
    "brief": {
      "it": "Operazione che abbina righe di due relazioni secondo una condizione. La molteplicità degli abbinamenti determina la dimensione del risultato.",
      "en": "An operation matching rows from two relations under a condition. Match multiplicity determines the result size."
    },
    "detail": {
      "it": "Per ciascuna riga a sinistra conta quante righe a destra soddisfano la condizione. Due corrispondenze generano due righe del risultato, ciascuna con la misura originaria.",
      "en": "For each left row, count how many right rows meet the condition. Two matches generate two output rows, each carrying the original measure."
    },
    "example": {
      "it": "Una vendita da 80 euro collegata a due categorie può produrre una somma di 160. Una ripartizione richiede pesi oppure una domanda che ammetta il doppio conteggio.",
      "en": "An €80 sale linked to two categories can produce a €160 sum. Allocation needs weights or a question where counting the sale twice is appropriate."
    },
    "reference": "03-2-0"
  },
  "star": {
    "names": {
      "it": [
        "Schema a stella",
        "stella",
        "star schema"
      ],
      "en": [
        "Star schema"
      ]
    },
    "brief": {
      "it": "Modello con una tabella dei fatti collegata direttamente alle tabelle delle dimensioni.",
      "en": "A model with a fact table directly linked to dimension tables."
    },
    "reference": "03-2-0"
  },
  "scd": {
    "names": {
      "it": [
        "Dimensione a variazione lenta",
        "slowly changing dimension",
        "SCD",
        "storicizzazione"
      ],
      "en": [
        "Slowly changing dimension",
        "SCD",
        "versioned dimension"
      ]
    },
    "brief": {
      "it": "Una SCD (Slowly Changing Dimension) è una dimensione i cui attributi cambiano nel tempo. La strategia scelta può sovrascrivere il valore o conservare le versioni storiche.",
      "en": "An SCD (Slowly Changing Dimension) is a dimension whose attributes change over time. Its management policy can overwrite the value or retain historical versions."
    },
    "detail": {
      "it": "Una chiave surrogata per ciascuna versione del negozio permette alla vendita di puntare al distretto valido al momento dell’acquisto. Una join con la sola anagrafica corrente riscrive la storia del report.",
      "en": "A surrogate key for each store version lets a sale refer to the district valid at the time of purchase. Joining only to the current store record rewrites the historical report."
    },
    "example": {
      "it": "Sono possibili due domande legittime: ricavi secondo l’organizzazione di allora, oppure ricavi riclassificati secondo l’organizzazione di oggi. La scelta va esplicitata.",
      "en": "Both the historical organisation and a restatement under today’s organisation are legitimate reporting choices. State which one the report answers."
    },
    "reference": "02-0-0"
  },
  "aggregate": {
    "names": {
      "it": [
        "Aggregazione",
        "aggregazioni",
        "aggregato"
      ],
      "en": [
        "Aggregation",
        "aggregate",
        "aggregates"
      ]
    },
    "brief": {
      "it": "Riduzione di più osservazioni a un risultato per gruppo, ad esempio un conteggio o una somma.",
      "en": "Combining observations into one result per group, such as a count or a sum."
    },
    "reference": "00-0-1"
  },
  "pivot": {
    "names": {
      "it": [
        "Pivot"
      ],
      "en": [
        "Pivot"
      ]
    },
    "brief": {
      "it": "Rotazione della presentazione di un’analisi che sposta le dimensioni tra gli assi della vista.",
      "en": "A reorientation of an analytical view that moves dimensions between display axes."
    },
    "reference": "04-0-1"
  },
  "window": {
    "names": {
      "it": [
        "Funzione finestra",
        "finestra SQL",
        "frame",
        "finestra",
        "finestre"
      ],
      "en": [
        "Window function",
        "SQL window",
        "window frame"
      ]
    },
    "brief": {
      "it": "Una funzione finestra restituisce un valore per ogni riga in ingresso. Per un aggregato mobile, il frame delimita le righe della partizione che contribuiscono al risultato della riga corrente.",
      "en": "A window function returns one value per input row. For a moving aggregate, the window frame identifies the rows in the partition that contribute to the current row’s result."
    },
    "detail": {
      "it": "PARTITION BY suddivide le righe in gruppi. In sua assenza la partizione comprende tutte le righe in ingresso. ORDER BY stabilisce l’ordine quando serve. In un frame, ROWS conta righe nell’ordine stabilito, mentre RANGE usa i valori di ordinamento e tratta insieme le righe a pari valore.",
      "en": "PARTITION BY divides input rows into groups. Without it, all input rows form one partition. ORDER BY establishes an order when needed. In a frame, ROWS counts row positions, while RANGE uses the ordering values and treats peers together."
    },
    "example": {
      "it": "Se aprile è assente, le ultime tre righe fino a giugno possono includere marzo. L’assenza di una misura non dimostra che il suo valore sia zero.",
      "en": "If April is absent, the last three rows through June can include March. A missing measurement does not establish a value of zero."
    },
    "reference": "04-1-0"
  },
  "partition": {
    "names": {
      "it": [
        "Partizione",
        "partizioni"
      ],
      "en": [
        "Partition",
        "partitions"
      ]
    },
    "brief": {
      "it": "Sottoinsieme definito da una regola. In una finestra SQL, il calcolo riparte per ogni gruppo PARTITION BY.",
      "en": "A subset defined by a rule. In an SQL window, the calculation restarts within each PARTITION BY group."
    },
    "reference": "04-1-0"
  },
  "rank": {
    "names": {
      "it": [
        "Rango",
        "RANK",
        "DENSE_RANK"
      ],
      "en": [
        "Rank",
        "RANK",
        "DENSE_RANK"
      ]
    },
    "brief": {
      "it": "Posizione in un ordinamento. RANK lascia salti dopo un pareggio, DENSE_RANK assegna ranghi consecutivi ai valori distinti.",
      "en": "Position in an ordering. RANK leaves gaps after ties, while DENSE_RANK numbers distinct values consecutively."
    },
    "reference": "04-2-0"
  },
  "rollup": {
    "names": {
      "it": [
        "ROLLUP",
        "roll-up"
      ],
      "en": [
        "ROLLUP",
        "roll-up"
      ]
    },
    "brief": {
      "it": "Aggregazione verso livelli più generali. In SQL, ROLLUP produce i sottototali per i prefissi dell’elenco di raggruppamento.",
      "en": "Aggregation at coarser levels. In SQL, ROLLUP produces subtotals for prefixes of the grouping list."
    },
    "reference": "04-2-1"
  },
  "materialized": {
    "names": {
      "it": [
        "Vista materializzata",
        "viste materializzate"
      ],
      "en": [
        "Materialized view",
        "materialized views"
      ]
    },
    "brief": {
      "it": "Risultato di una query conservato fisicamente e aggiornato secondo una politica di refresh.",
      "en": "A physically stored query result updated according to a refresh policy."
    },
    "detail": {
      "it": "Materializzare un risultato sposta una parte del lavoro dalla lettura all’aggiornamento. Per riutilizzarlo servono dettaglio sufficiente e misure che si possano ricombinare.",
      "en": "Materialising a result moves some work from reading to refreshing. Reusing it requires sufficient detail and measures that can be recombined."
    },
    "example": {
      "it": "Per una media regionale conserva somma e conteggio dei gruppi. La media semplice delle medie dei negozi attribuisce a ogni negozio lo stesso peso.",
      "en": "For a regional mean, retain group sums and counts. An unweighted average of store means gives each store equal weight."
    },
    "reference": "05-0-0"
  },
  "workload": {
    "names": {
      "it": [
        "Carico di lavoro",
        "workload"
      ],
      "en": [
        "Workload"
      ]
    },
    "brief": {
      "it": "Insieme delle operazioni di un sistema, con frequenze, dimensioni e requisiti di risposta.",
      "en": "The set of operations a system handles, including their frequencies, sizes and response requirements."
    },
    "reference": "05-0-1"
  },
  "etl": {
    "names": {
      "it": [
        "ETL",
        "Extract, Transform, Load"
      ],
      "en": [
        "ETL",
        "Extract, Transform, Load"
      ]
    },
    "brief": {
      "it": "ETL (Extract, Transform, Load) identifica tre operazioni: estrarre dati dalle sorgenti, trasformarli e caricarli nella destinazione.",
      "en": "ETL (Extract, Transform, Load) extracts data from sources, transforms it and loads the result into its destination."
    },
    "reference": "02-1-1"
  },
  "snapshot": {
    "names": {
      "it": [
        "Snapshot"
      ],
      "en": [
        "Snapshot"
      ]
    },
    "brief": {
      "it": "Fotografia dello stato a un istante. Due snapshot possono coincidere anche quando nel frattempo sono avvenute modifiche.",
      "en": "A view of state at one instant. Two snapshots can match even if changes occurred between them."
    },
    "reference": "05-1-0"
  },
  "lake": {
    "names": {
      "it": [
        "Data lake",
        "lake"
      ],
      "en": [
        "Data lake"
      ]
    },
    "brief": {
      "it": "Archivio che conserva dati in formati diversi e consente di definirne la struttura al momento dell’uso.",
      "en": "A repository that holds data in different formats and can apply structure when the data are used."
    },
    "detail": {
      "it": "La zona di acquisizione conserva i valori ricevuti e i metadati per interpretarli. Una versione preparata applica controlli, unità e regole riproducibili.",
      "en": "The ingestion zone retains received values and the metadata needed to interpret them. A curated version applies reproducible checks, units and rules."
    },
    "example": {
      "it": "Archiviare un campo speed senza versione dello schema consente la lettura del numero, ma lascia ambigua la sua unità.",
      "en": "Storing a speed field without a schema version preserves the number while leaving its unit ambiguous."
    },
    "reference": "06-0-0"
  },
  "schema": {
    "names": {
      "it": [
        "Schema",
        "schema-on-read"
      ],
      "en": [
        "Schema",
        "schema-on-read"
      ]
    },
    "brief": {
      "it": "Uno schema descrive campi, tipi, relazioni e vincoli. Con lo schema-on-read la struttura viene applicata quando si interpretano i dati in lettura.",
      "en": "A schema describes fields, types, relationships and constraints. With schema-on-read, that structure is applied as the stored data are read and interpreted."
    },
    "reference": "06-0-1"
  },
  "timestamp": {
    "names": {
      "it": [
        "Timestamp",
        "marca temporale"
      ],
      "en": [
        "Timestamp"
      ]
    },
    "brief": {
      "it": "Valore che colloca un evento su una linea temporale. Occorre conoscere fuso, unità e fase a cui si riferisce.",
      "en": "A value that locates an event in time. Its time zone, unit and point of capture matter."
    },
    "reference": "01-0-1"
  },
  "mining": {
    "names": {
      "it": [
        "Data mining",
        "pattern mining"
      ],
      "en": [
        "Data mining",
        "pattern mining"
      ]
    },
    "brief": {
      "it": "Il data mining estrae regolarità dai dati. Fa parte del processo di scoperta della conoscenza, che comprende anche la preparazione dei dati e l’interpretazione dei risultati.",
      "en": "Data mining extracts patterns from data. It is one step in knowledge discovery, alongside data preparation and interpretation."
    },
    "reference": "01-1-1"
  },
  "feature": {
    "names": {
      "it": [
        "Feature",
        "attributo predittivo",
        "caratteristica"
      ],
      "en": [
        "Feature",
        "features",
        "predictor"
      ]
    },
    "brief": {
      "it": "Variabile osservata o derivata che descrive un caso, per esempio la latenza di una richiesta. Nella previsione si usano le feature disponibili quando occorre prendere la decisione.",
      "en": "An observed or derived variable describing a case, such as request latency. In a prediction task, features must be available when the decision is made."
    },
    "reference": "00-1-0"
  },
  "leakage": {
    "names": {
      "it": [
        "Data leakage",
        "leakage",
        "fuga di informazione"
      ],
      "en": [
        "Data leakage",
        "leakage"
      ]
    },
    "brief": {
      "it": "Uso di informazioni che il modello non potrebbe conoscere al momento operativo o che provengono dai dati di valutazione.",
      "en": "Using information unavailable at real prediction time or information leaked from the evaluation data."
    },
    "detail": {
      "it": "La separazione fra train e test deve rispettare l’unità che sarà nuova in produzione. Due misure quasi identiche della stessa macchina in entrambi gli insiemi possono gonfiare la prestazione.",
      "en": "The train/test split must respect which unit will be new in production. Near-identical readings from the same machine in both sets can inflate performance."
    },
    "example": {
      "it": "Anche la normalizzazione può trasmettere informazione: stima media e deviazione sul train e applica quei valori al test.",
      "en": "Even normalisation can leak information: estimate the mean and deviation on training data and apply those values to the test set."
    },
    "reference": "07-1-0"
  },
  "scale": {
    "names": {
      "it": [
        "Scala di misura",
        "scale di misura"
      ],
      "en": [
        "Measurement scale",
        "measurement scales"
      ]
    },
    "brief": {
      "it": "Regole che stabiliscono quali confronti e operazioni conservano significato sui valori di una variabile.",
      "en": "The rules that determine which comparisons and operations on a variable’s values are meaningful."
    },
    "reference": "08-0-0"
  },
  "scaling": {
    "names": {
      "it": [
        "Riscalamento delle feature",
        "standardizzazione",
        "normalizzazione",
        "riscalamento",
        "z-score",
        "riscalamento min–max"
      ],
      "en": [
        "Feature scaling",
        "standardisation",
        "standardization",
        "rescaling",
        "normalization",
        "normalisation",
        "z-score",
        "min–max scaling"
      ]
    },
    "brief": {
      "it": "Il riscalamento cambia la scala numerica di una feature. Lo z-score sottrae la media e divide per la deviazione standard. Il riscalamento min–max usa gli estremi. La normalizzazione a norma unitaria agisce invece sull’intero vettore.",
      "en": "Feature scaling changes a feature’s numerical scale. A z-score subtracts the mean and divides by the standard deviation. Min–max scaling uses the extrema. Unit-norm normalization rescales the whole vector."
    },
    "reference": "08-1-1"
  },
  "distance": {
    "names": {
      "it": [
        "Distanza",
        "distanze"
      ],
      "en": [
        "Distance",
        "distances"
      ]
    },
    "brief": {
      "it": "Quantità che misura quanto due osservazioni differiscono nella rappresentazione scelta.",
      "en": "A quantity measuring how far apart two observations are in the chosen representation."
    },
    "reference": "08-2-0"
  },
  "support": {
    "names": {
      "it": [
        "Supporto"
      ],
      "en": [
        "Support"
      ]
    },
    "brief": {
      "it": "Quota delle transazioni che contengono tutti gli elementi di un itemset. Il supporto assoluto è il numero di tali transazioni. Per una regola A → B si conta la presenza dell’unione di A e B.",
      "en": "The fraction of transactions containing every item in an itemset. Absolute support counts these transactions. For a rule A → B, count transactions containing the union of A and B."
    },
    "reference": "07-0-0"
  },
  "confidence": {
    "names": {
      "it": [
        "Confidenza"
      ],
      "en": [
        "Confidence"
      ]
    },
    "brief": {
      "it": "Per una regola A → B, è la quota delle transazioni contenenti A che contengono anche B. Se nessuna transazione contiene A, la confidenza empirica non è definita.",
      "en": "For a rule A → B, the fraction of transactions containing A that also contain B. If no transaction contains A, empirical confidence is undefined."
    },
    "reference": "09-0-0"
  },
  "lift": {
    "names": {
      "it": [
        "Lift"
      ],
      "en": [
        "Lift"
      ]
    },
    "brief": {
      "it": "Rapporto fra P(B dato A) e P(B), se i denominatori sono positivi. Uno è il riferimento di indipendenza.",
      "en": "The ratio of P(B given A) to P(B), when the denominators are positive. One is the independence baseline."
    },
    "detail": {
      "it": "Per carrelli con tè e miele dividi la frequenza del miele fra i carrelli con tè per la frequenza del miele fra tutti i carrelli. Un valore sotto uno indica minore frequenza nel gruppo con tè.",
      "en": "For tea and honey baskets, divide the honey frequency among tea baskets by the honey frequency among all baskets. A value below one indicates lower frequency in the tea group."
    },
    "example": {
      "it": "A confidenza 80%, un miele presente nel 20% dei carrelli dà lift 4. Se è presente nell’80%, il lift è 1. Il lift descrive un’associazione osservata.",
      "en": "At 80% confidence, honey in 20% of all baskets yields a lift of 4. If honey occurs in 80%, lift is 1. Lift describes an observed association."
    },
    "reference": "09-0-1"
  },
  "apriori": {
    "names": {
      "it": [
        "Apriori",
        "antimonotonia"
      ],
      "en": [
        "Apriori",
        "anti-monotonicity"
      ]
    },
    "brief": {
      "it": "Apriori cerca itemset frequenti sfruttando l’antimonotonia del supporto. Aggiungendo elementi a un insieme, il suo supporto può solo restare uguale o diminuire.",
      "en": "Apriori mines frequent itemsets using support anti-monotonicity. Adding items to a set can only maintain or decrease its support."
    },
    "detail": {
      "it": "Ogni transazione che contiene un insieme di elementi contiene anche ciascuno dei suoi sottoinsiemi. Il supporto può solo restare uguale o diminuire aggiungendo un elemento.",
      "en": "Any transaction containing an itemset also contains every subset of it. Support can only stay the same or decrease when an item is added."
    },
    "example": {
      "it": "Con supporto minimo 10, un insieme osservato 7 volte consente di scartare tutti i suoi sovrainsiemi. La confidenza di una regola segue una logica diversa.",
      "en": "With a minimum count of 10, an itemset seen 7 times lets you prune all its supersets. Rule confidence follows different logic."
    },
    "reference": "09-1-0"
  },
  "fpgrowth": {
    "names": {
      "it": [
        "FP-growth",
        "FP-tree",
        "Frequent Pattern Growth",
        "Frequent Pattern Tree"
      ],
      "en": [
        "FP-growth",
        "FP-tree",
        "Frequent Pattern Growth",
        "Frequent Pattern Tree"
      ]
    },
    "brief": {
      "it": "FP-growth (Frequent Pattern Growth) estrae insiemi di elementi frequenti da un FP-tree (Frequent Pattern Tree). L’albero comprime i prefissi comuni delle transazioni ordinate e ne conserva i conteggi.",
      "en": "FP-growth (Frequent Pattern Growth) mines frequent itemsets using an FP-tree (Frequent Pattern Tree). The tree stores common prefixes of ordered transactions together with their counts."
    },
    "reference": "09-1-1"
  },
  "closed": {
    "names": {
      "it": [
        "Itemset chiuso",
        "insieme chiuso",
        "insiemi chiusi"
      ],
      "en": [
        "Closed itemset",
        "closed set",
        "closed itemsets"
      ]
    },
    "brief": {
      "it": "Insieme che non ha un sovrainsieme proprio con lo stesso supporto.",
      "en": "An itemset with no proper superset having the same support."
    },
    "detail": {
      "it": "La chiusura di un itemset è il suo massimo sovrainsieme presente esattamente nelle stesse transazioni. Due itemset con conteggi uguali possono avere coperture diverse. Un itemset frequente è massimale quando nessun suo sovrainsieme proprio è frequente.",
      "en": "An itemset’s closure is its largest superset occurring in exactly the same transactions. Two itemsets with equal counts can cover different transactions. A frequent itemset is maximal when it has no frequent proper superset."
    },
    "example": {
      "it": "Aggiungere un elemento sempre presente assieme agli altri mantiene il conteggio. L’insieme di partenza allora non era chiuso.",
      "en": "Adding an item that always appears with the others preserves the count. The starting itemset was therefore not closed."
    },
    "reference": "09-2-0"
  },
  "classifier": {
    "names": {
      "it": [
        "Classificazione",
        "classificatore"
      ],
      "en": [
        "Classification",
        "classifier"
      ]
    },
    "brief": {
      "it": "Assegnazione di una classe a un’osservazione. Nell’apprendimento supervisionato il modello viene addestrato su esempi etichettati.",
      "en": "Assigning a class to an observation. In supervised learning the model is trained on labelled examples."
    },
    "reference": "01-1-1"
  },
  "entropy": {
    "names": {
      "it": [
        "Entropia",
        "information gain",
        "guadagno informativo"
      ],
      "en": [
        "Entropy",
        "information gain"
      ]
    },
    "brief": {
      "it": "L’entropia misura l’incertezza di una distribuzione di classi. Il guadagno informativo misura quanto uno split la riduce in media.",
      "en": "Entropy measures the uncertainty of a class distribution. Information gain measures its average reduction after a split."
    },
    "detail": {
      "it": "Per confrontare due split si pesa l’impurità di ciascun figlio con la sua quota di record e si confronta il risultato con il nodo padre.",
      "en": "To compare splits, weight each child’s impurity by its share of records and compare the result to the parent’s impurity."
    },
    "example": {
      "it": "Un ramo minuscolo perfettamente puro può cambiare poco l’impurità complessiva. La dimensione del ramo conta quanto la sua purezza.",
      "en": "A tiny perfectly pure branch may change overall impurity very little. Branch size matters alongside purity."
    },
    "reference": "10-0-1"
  },
  "ensemble": {
    "names": {
      "it": [
        "Ensemble",
        "bagging",
        "random forest"
      ],
      "en": [
        "Ensemble",
        "bagging",
        "random forest"
      ]
    },
    "brief": {
      "it": "Un ensemble combina più stimatori. Il bagging li addestra su campioni bootstrap e ne aggrega le previsioni. Una random forest introduce anche una selezione casuale delle feature candidate a ogni split degli alberi.",
      "en": "An ensemble combines multiple estimators. Bagging trains them on bootstrap samples and aggregates their predictions. A random forest also selects a random subset of candidate features at each tree split."
    },
    "detail": {
      "it": "Nel bagging ogni stimatore viene addestrato su un campione estratto con reinserimento. In una random forest, a ogni biforcazione dell’albero si valuta anche un sottoinsieme casuale delle feature. Le previsioni degli alberi vengono poi combinate.",
      "en": "In bagging each estimator is trained on a sample drawn with replacement. A random forest also considers a random subset of features at each tree split. The tree predictions are then combined."
    },
    "example": {
      "it": "Se tutti gli alberi classificano male gli stessi record per un sensore tarato male, aggiungere alberi può lasciare intatto l’errore. Per interpretare il voto conta anche quali osservazioni mettono in difficoltà ogni albero.",
      "en": "If all trees misclassify the same records because a sensor is miscalibrated, adding more trees may leave the error intact. To interpret the vote, examine which observations each tree struggles with."
    },
    "reference": "10-1-0"
  },
  "knn": {
    "names": {
      "it": [
        "k-NN",
        "kNN",
        "k-nearest neighbors"
      ],
      "en": [
        "k-NN",
        "kNN",
        "k-nearest neighbours",
        "k-nearest neighbors"
      ]
    },
    "brief": {
      "it": "Il metodo k-NN (k-Nearest Neighbors) predice un’uscita a partire dalle etichette o dai valori dei k esempi più vicini nella rappresentazione scelta.",
      "en": "The k-NN (k-Nearest Neighbors) method predicts an output using labels or values from the k nearest training examples in the chosen representation."
    },
    "reference": "10-1-1"
  },
  "svm": {
    "names": {
      "it": [
        "SVM",
        "support vector machine"
      ],
      "en": [
        "SVM",
        "support vector machine"
      ]
    },
    "brief": {
      "it": "Una SVM (Support Vector Machine) cerca una frontiera con margine ampio. Nel caso del margine morbido, il parametro di regolarizzazione controlla quanto costano le violazioni del margine.",
      "en": "An SVM (Support Vector Machine) seeks a decision boundary with a wide margin. In a soft-margin SVM, the regularization parameter controls the penalty for margin violations."
    },
    "detail": {
      "it": "In due dimensioni la frontiera di un classificatore lineare è una retta. Nel caso separabile, SVM cerca la retta che massimizza la distanza dal punto di addestramento più vicino. Con un margine morbido, il parametro C governa il costo delle violazioni.",
      "en": "In two dimensions the boundary of a linear classifier is a line. For separable data, an SVM seeks the line that maximizes the distance to the nearest training point. With a soft margin, C controls the penalty for violations."
    },
    "example": {
      "it": "Due separatori classificano correttamente gli stessi punti di addestramento. Se uno passa a un soffio da un punto, un piccolo errore di misura può cambiarne la classe. Il margine rende esplicita questa differenza.",
      "en": "Two separators classify the same training points correctly. If one passes very close to a point, a small measurement error can change its predicted class. The margin makes that difference explicit."
    },
    "reference": "10-1-2"
  },
  "cnn": {
    "names": {
      "it": [
        "Rete convoluzionale",
        "CNN",
        "convoluzione",
        "Convolutional Neural Network"
      ],
      "en": [
        "Convolutional network",
        "convolutional neural network",
        "CNN",
        "convolution"
      ]
    },
    "brief": {
      "it": "Una CNN (Convolutional Neural Network), o rete neurale convoluzionale, applica lo stesso filtro a più posizioni. I pesi condivisi permettono di riconoscere una struttura locale in punti diversi.",
      "en": "A CNN (Convolutional Neural Network) applies the same filter across positions. Shared weights let it detect similar local patterns in different places."
    },
    "detail": {
      "it": "Un filtro applica gli stessi pesi a un intorno di ogni posizione. In una serie temporale, la risposta indica in quali istanti compare una certa variazione locale. Strati successivi possono combinare le risposte su intervalli più ampi.",
      "en": "A filter applies the same weights to a neighborhood at each position. In a time series, its response indicates where a local change occurs. Later layers can combine responses over longer intervals."
    },
    "example": {
      "it": "Con passo uno, il filtro che calcola la differenza tra due campioni consecutivi risponde allo stesso salto di temperatura alle 8 e alle 9. Le due risposte si trovano in punti diversi della sequenza.",
      "en": "At stride one, a filter that subtracts consecutive samples responds to the same jump in temperature at 8 and at 9. The two responses occur at different positions in the sequence."
    },
    "reference": "10-1-3"
  },
  "recall": {
    "names": {
      "it": [
        "Recall",
        "sensibilità"
      ],
      "en": [
        "Recall",
        "sensitivity"
      ]
    },
    "brief": {
      "it": "Quota dei positivi reali rilevati dal modello: veri positivi diviso veri positivi più falsi negativi.",
      "en": "The share of actual positives detected: true positives divided by true positives plus false negatives."
    },
    "reference": "10-2-1"
  },
  "precision": {
    "names": {
      "it": [
        "Precision",
        "precisione"
      ],
      "en": [
        "Precision"
      ]
    },
    "brief": {
      "it": "Quota delle predizioni positive che sono corrette: veri positivi diviso tutti i positivi predetti.",
      "en": "The share of positive predictions that are correct: true positives divided by all predicted positives."
    },
    "reference": "10-2-1"
  },
  "cluster": {
    "names": {
      "it": [
        "Clustering",
        "cluster"
      ],
      "en": [
        "Clustering",
        "cluster",
        "clusters"
      ]
    },
    "brief": {
      "it": "Raggruppamento non supervisionato secondo una nozione di somiglianza, densità o struttura scelta dal metodo.",
      "en": "Unsupervised grouping according to a method’s notion of similarity, density or structure."
    },
    "reference": "01-1-1"
  },
  "kmeans": {
    "names": {
      "it": [
        "K-means",
        "centroide",
        "centroidi"
      ],
      "en": [
        "K-means",
        "centroid",
        "centroids"
      ]
    },
    "brief": {
      "it": "Il centroide è il vettore medio delle osservazioni assegnate a un gruppo. K-means alterna l’assegnazione al centroide più vicino e il ricalcolo dei centroidi per ridurre la somma delle distanze quadratiche entro i gruppi.",
      "en": "A centroid is the mean vector of the observations assigned to a cluster. K-means alternates assignment to the nearest centroid and updating the centroids to reduce the sum of squared within-cluster distances."
    },
    "detail": {
      "it": "Per un k fissato, l’assegnazione al centroide più vicino e il ricalcolo della media mirano a ridurre l’errore quadratico entro i gruppi. Il risultato può dipendere dall’inizializzazione.",
      "en": "For a fixed k, nearest-centroid assignment and mean recomputation aim to reduce within-cluster squared error. The result can depend on initialisation."
    },
    "example": {
      "it": "Aggiungere centroidi può ridurre il costo anche quando si divide un gruppo significativo. Un costo inferiore da solo non sceglie k.",
      "en": "Adding centroids can reduce cost by splitting a meaningful group. A lower cost alone does not select k."
    },
    "reference": "11-0-0"
  },
  "linkage": {
    "names": {
      "it": [
        "Linkage",
        "criterio di collegamento",
        "dendrogramma"
      ],
      "en": [
        "Linkage",
        "dendrogram"
      ]
    },
    "brief": {
      "it": "Nel clustering gerarchico il linkage definisce la distanza tra gruppi. Il dendrogramma rappresenta le fusioni e le rispettive altezze.",
      "en": "In hierarchical clustering, linkage defines inter-cluster distance. A dendrogram depicts the merges and their heights."
    },
    "detail": {
      "it": "Nel clustering gerarchico agglomerativo la scelta della coppia da unire dipende dal criterio di distanza tra gruppi. Single linkage usa la distanza minima fra coppie di punti, complete linkage la massima. Il dendrogramma registra l’ordine e il livello delle fusioni.",
      "en": "In agglomerative hierarchical clustering, the next pair to merge depends on how distance between groups is defined. Single linkage uses the smallest pairwise point distance and complete linkage uses the largest. The dendrogram records the order and levels of merges."
    },
    "example": {
      "it": "Due gruppi allungati si sfiorano alle estremità. La coppia più vicina può farli fondere presto con single linkage, anche se gli estremi opposti sono molto distanti.",
      "en": "Two elongated groups nearly touch at their tips. The closest pair can make them merge early under single linkage even though their far ends are a long way apart."
    },
    "reference": "11-1-0"
  },
  "dbscan": {
    "names": {
      "it": [
        "DBSCAN",
        "punto di bordo",
        "Density-Based Spatial Clustering of Applications with Noise"
      ],
      "en": [
        "DBSCAN",
        "border point",
        "Density-Based Spatial Clustering of Applications with Noise"
      ]
    },
    "brief": {
      "it": "DBSCAN (Density-Based Spatial Clustering of Applications with Noise) costruisce gruppi a partire da regioni dense. I punti abbastanza vicini a un nucleo possono entrare come punti di bordo, mentre gli altri restano rumore.",
      "en": "DBSCAN (Density-Based Spatial Clustering of Applications with Noise) builds clusters around dense regions. Points close enough to a core point can join as border points, while the remaining points are labeled noise."
    },
    "detail": {
      "it": "Il raggio e il numero minimo di punti definiscono i punti core. Un punto di bordo vicino a un core può entrare nel cluster, ma non può prolungare da solo una catena di espansione.",
      "en": "The radius and minimum count determine core points. A border point near a core point can join a cluster but cannot by itself extend the expansion chain."
    },
    "example": {
      "it": "Esplicita se il punto stesso viene contato nel vicinato. Cambiare questa convenzione può cambiare quali punti siano core.",
      "en": "State whether the point itself counts in its neighbourhood. Changing this convention can change which points are core."
    },
    "reference": "11-2-0"
  },
  "silhouette": {
    "names": {
      "it": [
        "Silhouette"
      ],
      "en": [
        "Silhouette"
      ]
    },
    "brief": {
      "it": "Per un punto si confrontano la distanza media dagli altri membri del suo gruppo e la più piccola distanza media verso un altro gruppo. Valori vicini a 1 indicano buona separazione, valori negativi segnalano un gruppo alternativo più vicino.",
      "en": "For a point, compare its average distance to the other members of its cluster with the smallest average distance to another cluster. Values near 1 indicate good separation, while negative values indicate a closer alternative cluster."
    },
    "reference": "11-2-1"
  },
  "dbms": {
    "names": {
      "it": [
        "DBMS",
        "Database Management System",
        "DBMSs"
      ],
      "en": [
        "DBMS",
        "Database Management System",
        "DBMSs"
      ]
    },
    "brief": {
      "it": "Un DBMS (Database Management System) è il software che gestisce una base di dati. Esegue le interrogazioni e coordina accesso fisico, concorrenza e recupero dai guasti.",
      "en": "A DBMS (Database Management System) manages a database. It executes queries and coordinates physical access, concurrency and recovery from failures."
    },
    "reference": "12-0-0"
  },
  "plan": {
    "names": {
      "it": [
        "Piano di esecuzione",
        "piano fisico",
        "execution plan"
      ],
      "en": [
        "Execution plan",
        "physical plan",
        "query plan"
      ]
    },
    "brief": {
      "it": "Scelta di operatori fisici e del loro ordine per produrre il risultato di una query.",
      "en": "A choice and ordering of physical operators used to produce the result of a query."
    },
    "reference": "12-0-0"
  },
  "acid": {
    "names": {
      "it": [
        "ACID",
        "atomicità",
        "atomicity",
        "Atomicity, Consistency, Isolation, Durability"
      ],
      "en": [
        "ACID",
        "atomicity",
        "Atomicity, Consistency, Isolation, Durability"
      ]
    },
    "brief": {
      "it": "ACID (Atomicity, Consistency, Isolation, Durability) riunisce quattro proprietà delle transazioni: atomicità, consistenza, isolamento e durabilità. L’atomicità garantisce che le modifiche di una transazione abbiano effetto tutte insieme.",
      "en": "ACID (Atomicity, Consistency, Isolation, Durability) groups four transaction guarantees. Atomicity makes all the changes of a transaction take effect together."
    },
    "reference": "12-1-0"
  },
  "buffer": {
    "names": {
      "it": [
        "Buffer pool",
        "buffer",
        "frame"
      ],
      "en": [
        "Buffer pool",
        "buffer",
        "frame"
      ]
    },
    "brief": {
      "it": "Il buffer pool mantiene pagine in memoria. Un frame è uno spazio capace di ospitare una pagina.",
      "en": "The buffer pool keeps pages in memory. A frame is a slot that can hold a page."
    },
    "detail": {
      "it": "Un frame può trattenere una pagina dopo che l’operatore la ha rilasciata. Un accesso successivo può trovarla in memoria senza una seconda lettura fisica.",
      "en": "A frame can retain a page after the operator releases it. A later request can find it in memory without another physical read."
    },
    "example": {
      "it": "Con due frame inizialmente vuoti, A, B, A richiede due letture da disco se nessun’altra operazione espelle A. Rilascio, modifica e scrittura su disco sono eventi distinti.",
      "en": "With two empty frames, A, B, A needs two disk reads if nothing else evicts A. Release, modification and flushing are distinct events."
    },
    "reference": "13-0-0"
  },
  "dirty": {
    "names": {
      "it": [
        "Pagina dirty",
        "dirty",
        "dirty page"
      ],
      "en": [
        "Dirty page",
        "dirty"
      ]
    },
    "brief": {
      "it": "Pagina del buffer che contiene modifiche non ancora riflesse nella corrispondente pagina persistente.",
      "en": "A buffer page containing changes not yet reflected in its persistent counterpart."
    },
    "reference": "13-0-1"
  },
  "steal": {
    "names": {
      "it": [
        "STEAL",
        "NO-STEAL"
      ],
      "en": [
        "STEAL",
        "NO-STEAL"
      ]
    },
    "brief": {
      "it": "Con STEAL una pagina con modifiche non confermate può essere scritta sul disco quando si riutilizza il frame. NO-STEAL lo vieta finché quelle modifiche restano non confermate.",
      "en": "STEAL allows a page with uncommitted changes to reach disk when its frame is reused. NO-STEAL prohibits that write while the changes remain uncommitted."
    },
    "reference": "13-1-1"
  },
  "force": {
    "names": {
      "it": [
        "NO-FORCE",
        "FORCE"
      ],
      "en": [
        "NO-FORCE",
        "FORCE"
      ]
    },
    "brief": {
      "it": "FORCE impone la scrittura delle pagine modificate al commit. NO-FORCE consente di differirla, con conseguenze per il redo.",
      "en": "FORCE requires changed data pages to be written at commit. NO-FORCE permits deferral, which can make redo necessary."
    },
    "reference": "13-1-0"
  },
  "index": {
    "names": {
      "it": [
        "Indice",
        "indici"
      ],
      "en": [
        "Index",
        "indexes",
        "indices"
      ]
    },
    "brief": {
      "it": "Struttura di accesso associata a una chiave che aiuta a trovare righe senza esaminare l’intero insieme dei dati.",
      "en": "An access structure on a key that can help locate rows without examining the entire dataset."
    },
    "reference": "05-0-1"
  },
  "btree": {
    "names": {
      "it": [
        "B+ tree",
        "B+-tree",
        "B+tree",
        "B⁺-tree",
        "B-tree"
      ],
      "en": [
        "B+ tree",
        "B+-tree",
        "B+tree",
        "B-tree"
      ]
    },
    "brief": {
      "it": "B-tree e B+ tree sono alberi di ricerca bilanciati. Nel B-tree le voci dati possono comparire anche nei nodi interni. Nel B+ tree sono nelle foglie ordinate, che si possono scorrere per una ricerca per intervallo.",
      "en": "B-trees and B+ trees are balanced search trees. A B-tree can store data entries in internal nodes. A B+ tree stores them in ordered leaves that can be traversed for a range scan."
    },
    "detail": {
      "it": "Una ricerca per intervallo scende prima alla foglia del limite inferiore, poi scorre le foglie ordinate fino al limite superiore. Il costo di accesso alle tuple dipende dai dati presenti nelle foglie.",
      "en": "A range lookup first descends to the lower-bound leaf, then scans ordered leaves up to the upper bound. Fetching table rows depends on which data the leaves contain."
    },
    "example": {
      "it": "Un indice che contiene tutti gli attributi richiesti può evitare accessi alle pagine dati. La struttura e le verifiche di visibilità dipendono dal motore.",
      "en": "An index containing all attributes required by the query can avoid fetching data pages. Structure and visibility checks depend on the engine."
    },
    "reference": "14-1-0"
  },
  "hash": {
    "names": {
      "it": [
        "Hash",
        "hashing"
      ],
      "en": [
        "Hash",
        "hashing"
      ]
    },
    "brief": {
      "it": "Funzione che mappa una chiave a un valore usato per individuare un bucket. È particolarmente utile per l’uguaglianza.",
      "en": "A function mapping a key to a value used to locate a bucket. It is especially useful for equality lookups."
    },
    "reference": "14-1-1"
  },
  "bitmap": {
    "names": {
      "it": [
        "Bitmap",
        "bitmap index"
      ],
      "en": [
        "Bitmap",
        "bitmap index"
      ]
    },
    "brief": {
      "it": "Vettore di bit che identifica righe con una proprietà e permette di combinare predicati tramite operazioni bit a bit.",
      "en": "A bit vector identifying rows with a property and allowing predicates to be combined using bitwise operations."
    },
    "detail": {
      "it": "Per un valore indicizzato, il bitmap indica le posizioni delle righe che lo possiedono. Le operazioni logiche fra bitmap possono combinare predicati prima di accedere ai record richiesti.",
      "en": "For an indexed value, the bitmap marks the positions of rows that contain it. Logical operations on bitmaps can combine predicates before fetching the requested records."
    },
    "example": {
      "it": "Per le stesse quattro righe, attivo = 1100 e regione Nord = 1010. L’AND dà 1000. La prima riga soddisfa entrambe le condizioni.",
      "en": "For the same four rows, active = 1100 and region North = 1010. Their AND is 1000. The first row satisfies both conditions."
    },
    "reference": "14-1-1"
  },
  "selectivity": {
    "names": {
      "it": [
        "Selettività"
      ],
      "en": [
        "Selectivity"
      ]
    },
    "brief": {
      "it": "Frazione di righe che soddisfano un predicato, rispetto alle righe considerate prima del filtro.",
      "en": "The fraction of input rows satisfying a predicate."
    },
    "detail": {
      "it": "Il costo dipende sia dalle righe trovate sia dalle pagine che bisogna raggiungere. Con un indice secondario, molte righe distanti possono generare molte letture sparse.",
      "en": "Cost depends on both matching rows and the pages to fetch. With a secondary index, many scattered rows can generate many random page accesses."
    },
    "example": {
      "it": "Per un valore molto frequente una scansione può costare meno del percorso indicizzato. Confronta stime e conteggi osservati sullo stesso predicato.",
      "en": "For a very frequent value, a scan may cost less than an index path. Compare estimates and observed counts for the same predicate."
    },
    "reference": "15-0-1"
  },
  "cardinality": {
    "names": {
      "it": [
        "Cardinalità"
      ],
      "en": [
        "Cardinality"
      ]
    },
    "brief": {
      "it": "Numero di elementi in un insieme. Per un operatore di query indica quante righe entrano o escono.",
      "en": "The number of elements in a set. For a query operator, it describes the number of input or output rows."
    },
    "detail": {
      "it": "In un piano la stima delle righe influenza l’ordine delle join, la memoria e la scelta dell’algoritmo fisico. Un errore in basso può propagarsi fino alla radice.",
      "en": "In a plan, estimated row counts influence join order, memory and physical algorithm choice. An early error can propagate up to the root."
    },
    "example": {
      "it": "Quando una join produce molte più righe del previsto, controlla prima le stime degli input e la molteplicità delle chiavi.",
      "en": "When a join produces many more rows than expected, check the input estimates and key multiplicity first."
    },
    "reference": "03-2-1"
  },
  "cover": {
    "names": {
      "it": [
        "Indice coprente",
        "index-only",
        "covering index"
      ],
      "en": [
        "Covering index",
        "index-only"
      ]
    },
    "brief": {
      "it": "Indice che contiene tutti gli attributi necessari a una determinata query; eventuali controlli aggiuntivi dipendono dal DBMS (Database Management System).",
      "en": "An index containing all attributes required by a given query; additional checks depend on the DBMS (Database Management System)."
    },
    "reference": "16-1-1"
  },
  "lock": {
    "names": {
      "it": [
        "Lock",
        "locking"
      ],
      "en": [
        "Lock",
        "locking",
        "locks"
      ]
    },
    "brief": {
      "it": "Meccanismo che regola gli accessi concorrenti a una risorsa mediante modalità compatibili o incompatibili.",
      "en": "A mechanism coordinating concurrent access to a resource through compatible or incompatible modes."
    },
    "reference": "12-0-1"
  },
  "serial": {
    "names": {
      "it": [
        "Serializzabilità",
        "schedule serializzabile"
      ],
      "en": [
        "Serializability",
        "serialisability",
        "serializable schedule"
      ]
    },
    "brief": {
      "it": "Proprietà di uno schedule concorrente equivalente, secondo il criterio scelto, a un’esecuzione seriale.",
      "en": "A property of an interleaved schedule equivalent, under the chosen criterion, to a serial execution."
    },
    "detail": {
      "it": "Per la serializzabilità per conflitto si crea un arco Ti → Tj se operazioni in conflitto sullo stesso dato impongono quell’ordine. Un grafo aciclico ammette un ordine seriale equivalente.",
      "en": "For conflict serializability, add an edge Ti → Tj when conflicting operations on the same item require that order. An acyclic graph admits an equivalent serial order."
    },
    "example": {
      "it": "Gli archi esprimono vincoli sull’ordine delle operazioni. Nel grafo delle attese descrivono invece chi è bloccato da chi.",
      "en": "The edges express ordering constraints between operations. In a wait-for graph they identify which transaction is blocked by which."
    },
    "reference": "17-0-0"
  },
  "twopl": {
    "names": {
      "it": [
        "Two-phase locking",
        "2PL"
      ],
      "en": [
        "Two-phase locking",
        "2PL"
      ]
    },
    "brief": {
      "it": "Il 2PL (Two-Phase Locking) regola l’acquisizione e il rilascio dei lock. Dopo il primo rilascio una transazione non può acquisire altri lock.",
      "en": "In 2PL (Two-Phase Locking), a transaction first acquires locks. Once it releases its first lock, it can only release locks it already holds."
    },
    "detail": {
      "it": "Nella fase crescente una transazione acquisisce lock. Dopo il primo rilascio entra nella fase decrescente e può soltanto rilasciarne. Il protocollo garantisce la serializzabilità per conflitto quando tutte le operazioni rilevanti rispettano il locking. Resta possibile un deadlock.",
      "en": "During the growing phase a transaction acquires locks. Its first release starts the shrinking phase, in which it may only release locks. The protocol ensures conflict serializability when all relevant operations use locking. Deadlock remains possible."
    },
    "example": {
      "it": "T1 ha il lock esclusivo su A e chiede B. T2 ha quello su B e chiede A. Entrambe rispettano ancora la fase crescente, ma nessuna può avanzare senza intervento.",
      "en": "T1 holds an exclusive lock on A and requests B. T2 holds B and requests A. Both are still following the growing-phase rule, yet neither can proceed without intervention."
    },
    "reference": "17-1-0"
  },
  "deadlock": {
    "names": {
      "it": [
        "Deadlock",
        "grafo delle attese"
      ],
      "en": [
        "Deadlock",
        "wait-for graph"
      ]
    },
    "brief": {
      "it": "Un deadlock si verifica quando un gruppo di transazioni è bloccato in un’attesa circolare. Nel grafo delle attese un arco T1 → T2 indica che T1 aspetta una risorsa detenuta da T2.",
      "en": "A deadlock occurs when a set of transactions is blocked by circular waits. In a wait-for graph, an edge T1 → T2 means T1 is waiting for a resource held by T2."
    },
    "reference": "17-1-2"
  },
  "wal": {
    "names": {
      "it": [
        "Write-ahead logging",
        "WAL"
      ],
      "en": [
        "Write-ahead logging",
        "WAL"
      ]
    },
    "brief": {
      "it": "Con il WAL (Write-Ahead Logging) il log necessario al recupero viene reso persistente prima delle pagine dati modificate cui si riferisce. Prima di confermare il commit al client viene resa durevole anche l’informazione di commit.",
      "en": "With WAL (Write-Ahead Logging), recovery log records reach durable storage before the corresponding modified data pages. The commit record is also made durable before the client receives confirmation."
    },
    "detail": {
      "it": "Se una pagina modificata raggiunge il disco, il record di log che permette di ricostruire o annullare la modifica deve essere già persistente. Al commit va reso durevole il log necessario prima dell’ack.",
      "en": "When a changed page reaches disk, the log record needed to reconstruct or undo the change must already be durable. At commit, the necessary log must be durable before acknowledgement."
    },
    "example": {
      "it": "Con NO-FORCE il commit può precedere il flush della pagina. Dopo un crash il redo riapplica la modifica se la versione persistente è arretrata.",
      "en": "With NO-FORCE, commit may precede the page flush. After a crash, redo can reapply the change if the durable page is behind."
    },
    "reference": "18-0-1"
  },
  "undo": {
    "names": {
      "it": [
        "Undo",
        "rollback"
      ],
      "en": [
        "Undo",
        "rollback"
      ]
    },
    "brief": {
      "it": "Annullamento degli effetti di un’operazione o di una transazione da scartare.",
      "en": "Reversing the effects of an operation or transaction that must be discarded."
    },
    "reference": "13-1-1"
  },
  "redo": {
    "names": {
      "it": [
        "Redo"
      ],
      "en": [
        "Redo"
      ]
    },
    "brief": {
      "it": "Riapplicazione di modifiche registrate nel log per ricostruire lo stato richiesto dal protocollo di recupero.",
      "en": "Reapplying logged changes to reconstruct the state required by the recovery protocol."
    },
    "reference": "13-1-0"
  },
  "checkpoint": {
    "names": {
      "it": [
        "Checkpoint"
      ],
      "en": [
        "Checkpoint"
      ]
    },
    "brief": {
      "it": "Punto registrato che riassume informazioni utili al recupero e delimita parte del lavoro di ricostruzione.",
      "en": "A recorded point summarising recovery information and bounding part of the reconstruction work."
    },
    "reference": "18-1-0"
  },
  "replica": {
    "names": {
      "it": [
        "Replica",
        "repliche",
        "replicazione"
      ],
      "en": [
        "Replica",
        "replicas",
        "replication"
      ]
    },
    "brief": {
      "it": "Copia di dati mantenuta su un altro nodo. Il ritardo di propagazione dipende dal protocollo di replica.",
      "en": "A copy of data maintained on another node. Propagation delay depends on the replication protocol."
    },
    "reference": "20-1-0"
  },
  "fragment": {
    "names": {
      "it": [
        "Frammentazione",
        "frammenti",
        "sharding",
        "shard"
      ],
      "en": [
        "Fragmentation",
        "fragments",
        "sharding",
        "shard"
      ]
    },
    "brief": {
      "it": "Distribuzione dei dati in sottoinsiemi. Lo sharding partiziona tipicamente i record fra nodi secondo una chiave.",
      "en": "Splitting data into subsets. Sharding typically partitions records across nodes according to a key."
    },
    "reference": "19-0-1"
  },
  "twopc": {
    "names": {
      "it": [
        "Two-phase commit",
        "2PC",
        "commit a due fasi"
      ],
      "en": [
        "Two-phase commit",
        "2PC"
      ]
    },
    "brief": {
      "it": "Il 2PC (Two-Phase Commit) coordina il commit distribuito. Una fase di preparazione raccoglie i voti dei partecipanti e una seconda fase comunica la decisione globale.",
      "en": "2PC (Two-Phase Commit) coordinates a distributed commit. A prepare phase collects the participants’ votes and a second phase communicates the global decision."
    },
    "detail": {
      "it": "Nella preparazione ogni partecipante dichiara se può rendere definitiva la propria parte. Dopo un sì deve conservare ciò che serve per rispettare la decisione globale del coordinatore.",
      "en": "During prepare, each participant states whether it can commit its part. After voting yes, it must retain what it needs to honour the coordinator’s global decision."
    },
    "example": {
      "it": "Se la decisione non è ancora nota, un partecipante READY non può abortire solo perché scade un timeout. In alcune condizioni il protocollo resta bloccato.",
      "en": "If the decision is unknown, a READY participant cannot abort merely because a timeout expires. Under some failures the protocol can block."
    },
    "reference": "19-0-0"
  },
  "throughput": {
    "names": {
      "it": [
        "Throughput"
      ],
      "en": [
        "Throughput"
      ]
    },
    "brief": {
      "it": "Numero di operazioni completate per unità di tempo per un carico dichiarato.",
      "en": "The number of operations completed per unit time under a stated workload."
    },
    "reference": "19-2-0"
  },
  "cap": {
    "names": {
      "it": [
        "CAP",
        "partizione di rete",
        "Consistency, Availability, Partition Tolerance"
      ],
      "en": [
        "CAP",
        "network partition",
        "Consistency, Availability, Partition Tolerance"
      ]
    },
    "brief": {
      "it": "CAP (Consistency, Availability, Partition Tolerance) collega consistenza, disponibilità e tolleranza alle partizioni. Durante una partizione di rete un servizio distribuito può dover sacrificare una risposta disponibile o la consistenza linearizzabile.",
      "en": "CAP (Consistency, Availability, Partition Tolerance) describes a trade-off during a network partition. A distributed service cannot always provide both an available response and linearizable consistency."
    },
    "detail": {
      "it": "Una replica isolata deve scegliere come trattare una richiesta che potrebbe dipendere da una scrittura avvenuta dall’altra parte. Rispondere con una vecchia versione e attendere la rete hanno garanzie diverse.",
      "en": "An isolated replica must handle a request that may depend on a write on the other side. Returning an older value and waiting for the network provide different guarantees."
    },
    "example": {
      "it": "Un token revocato sull’altro nodo rende osservabile il conflitto: accettarlo può violare una lettura linearizzabile, attendere può compromettere la disponibilità.",
      "en": "A token revoked on the other node makes the conflict observable: accepting it can violate a linearizable read, while waiting can compromise availability."
    },
    "reference": "20-1-0"
  },
  "eventual": {
    "names": {
      "it": [
        "Consistenza eventuale",
        "eventual consistency"
      ],
      "en": [
        "Eventual consistency"
      ]
    },
    "brief": {
      "it": "Garanzia di convergenza delle repliche quando cessano le nuove scritture e gli aggiornamenti possono propagarsi.",
      "en": "A guarantee that replicas converge once new writes stop and updates can propagate."
    },
    "reference": "20-1-1"
  },
  "mapreduce": {
    "names": {
      "it": [
        "MapReduce",
        "map-reduce"
      ],
      "en": [
        "MapReduce",
        "map-reduce"
      ]
    },
    "brief": {
      "it": "Modello che trasforma i record in coppie chiave-valore e combina i risultati di ciascuna chiave.",
      "en": "A model that transforms records into key-value pairs and combines the results for each key."
    },
    "detail": {
      "it": "Map emette coppie chiave-valore. Lo shuffle porta i valori della stessa chiave allo stesso gruppo logico. Reduce aggrega ciascun gruppo. La scelta della chiave determina quali record si incontrano e quanto lavoro finisce sullo stesso worker.",
      "en": "Map emits key–value pairs. The shuffle brings values with the same key into the same logical group. Reduce aggregates each group. The key determines which records meet and how much work is assigned to one worker."
    },
    "example": {
      "it": "Per contare le richieste per servizio, map emette (servizio, 1). Le somme locali possono ridurre il traffico intermedio. Se un servizio domina il carico, quella chiave resta importante per il bilanciamento.",
      "en": "To count requests by service, map emits (service, 1). Local sums can reduce intermediate traffic. If one service dominates the workload, that key still matters for load balancing."
    },
    "reference": "20-0-1"
  },
  "document": {
    "names": {
      "it": [
        "Documento",
        "documenti"
      ],
      "en": [
        "Document",
        "documents"
      ]
    },
    "brief": {
      "it": "Un documento riunisce campi e valori, anche annidati. MongoDB lo serializza in BSON (Binary JSON), un formato binario con tipi come date e identificatori di oggetto.",
      "en": "A document groups fields and values, including nested values. MongoDB serializes it as BSON (Binary JSON), a binary format with types such as dates and object identifiers."
    },
    "reference": "20-0-0"
  },
  "embedding": {
    "names": {
      "it": [
        "Documento incorporato",
        "embedding",
        "incorporamento"
      ],
      "en": [
        "Embedded document",
        "embedding"
      ]
    },
    "brief": {
      "it": "Nel modello documentale un oggetto figlio viene memorizzato dentro il documento padre, condividendone il confine di lettura e scrittura atomica.",
      "en": "In a document model, a child object is stored within its parent and shares its read and atomic write boundary."
    },
    "detail": {
      "it": "In MongoDB un aggregato che si legge e si modifica insieme può condividere un documento. La crescita dell’array, l’accesso indipendente ai figli e la duplicazione cambiano il compromesso.",
      "en": "In MongoDB an aggregate read and updated together can share a document. Array growth, independent child access and duplication change the trade-off."
    },
    "example": {
      "it": "Una pipeline con pochi stadi è un buon candidato. Per una cronologia senza limiti è necessario valutare crescita e paginazione.",
      "en": "A pipeline with few stages is a good candidate. An unbounded history calls for careful handling of growth and pagination."
    },
    "reference": "21-0-0"
  },
  "pipeline": {
    "names": {
      "it": [
        "Pipeline di aggregazione",
        "pipeline",
        "stadio"
      ],
      "en": [
        "Aggregation pipeline",
        "pipeline",
        "stage"
      ]
    },
    "brief": {
      "it": "Sequenza di stadi in cui l’uscita di un’operazione diventa l’ingresso della successiva.",
      "en": "A sequence of stages in which each operation’s output becomes the next operation’s input."
    },
    "reference": "21-1-1"
  },
  "inverted": {
    "names": {
      "it": [
        "Indice invertito",
        "indici invertiti",
        "posting list"
      ],
      "en": [
        "Inverted index",
        "posting list",
        "postings list"
      ]
    },
    "brief": {
      "it": "Un indice invertito associa ogni termine alla sua posting list, l’elenco dei documenti che lo contengono. La lista può riportare anche frequenze o posizioni nel testo.",
      "en": "An inverted index maps each term to its postings list, the list of documents containing it. Entries may also record term frequencies or positions in the text."
    },
    "detail": {
      "it": "L’analizzatore trasforma il testo in termini. Per ciascun termine l’indice memorizza i documenti che lo contengono ed eventualmente posizioni o frequenze utili alla ricerca.",
      "en": "An analyser turns text into terms. For each term the index stores the documents containing it and optionally positions or frequencies used at query time."
    },
    "example": {
      "it": "Per una congiunzione, intersecare due liste ordinate riduce il lavoro rispetto a rileggere tutti i documenti. Anche la query deve usare un’analisi compatibile.",
      "en": "For a conjunction, intersecting two sorted lists avoids rereading every document. Query analysis also needs to be compatible."
    },
    "reference": "22-0-0"
  },
  "token": {
    "names": {
      "it": [
        "Token",
        "tokenizzazione",
        "tokenizer"
      ],
      "en": [
        "Token",
        "tokenization",
        "tokenisation",
        "tokenizer"
      ]
    },
    "brief": {
      "it": "La tokenizzazione divide il testo in unità chiamate token. Il tokenizer esegue la segmentazione. L’analizzatore può poi filtrare o normalizzare i token prima dell’indicizzazione.",
      "en": "Tokenization splits text into units called tokens. The tokenizer performs this segmentation. An analyzer may then filter or normalize tokens before indexing."
    },
    "reference": "22-0-0"
  },
  "bm25": {
    "names": {
      "it": [
        "BM25",
        "Best Matching 25"
      ],
      "en": [
        "BM25",
        "Best Matching 25"
      ]
    },
    "brief": {
      "it": "BM25 (Best Matching 25) assegna un punteggio ai documenti usando le frequenze dei termini, la loro rarità nella collezione e la lunghezza del documento.",
      "en": "BM25 (Best Matching 25) scores documents using term frequencies, the rarity of each term in the collection and document length."
    },
    "detail": {
      "it": "La frequenza di un termine nel documento dà un contributo che cresce sempre più lentamente. La componente IDF dipende da quanti documenti nella collezione contengono il termine. BM25 tiene anche conto della lunghezza del documento rispetto alla lunghezza media.",
      "en": "The term’s within-document frequency makes a contribution that grows more slowly with each repetition. The IDF component depends on how many documents in the collection contain the term. BM25 also accounts for document length relative to the average."
    },
    "example": {
      "it": "In un archivio di segnalazioni, «errore» può comparire quasi ovunque e «deadlock» in pochi documenti. Se la query contiene entrambi, la corrispondenza con il termine raro può influire maggiormente sulla graduatoria.",
      "en": "In a collection of issue reports, “error” may occur almost everywhere and “deadlock” in only a few documents. For a query containing both, a match on the rare term can contribute more to the ranking."
    },
    "reference": "22-0-1"
  },
  "vector": {
    "names": {
      "it": [
        "Embedding vettoriale",
        "vettore denso",
        "ricerca vettoriale",
        "embedding"
      ],
      "en": [
        "Vector embedding",
        "dense vector",
        "vector search",
        "embedding"
      ]
    },
    "brief": {
      "it": "Un embedding rappresenta un elemento mediante coordinate, spesso apprese. Un vettore denso registra tutte le coordinate, anche se costruite a mano. La ricerca vettoriale recupera elementi vicini secondo la misura scelta.",
      "en": "An embedding represents an item using coordinates, often learned. A dense vector stores all coordinates, including hand-crafted ones. Vector search retrieves nearby items under a chosen similarity or distance measure."
    },
    "reference": "22-1-1",
    "otherChapters": [
      "10"
    ]
  },
  "version": {
    "names": {
      "it": [
        "Controllo ottimistico di concorrenza",
        "controllo di versione",
        "versione ottimistica"
      ],
      "en": [
        "Optimistic concurrency control",
        "version check"
      ]
    },
    "brief": {
      "it": "Controllo che verifica se la versione letta è ancora valida prima di applicare una modifica concorrente.",
      "en": "A check that verifies a previously read version still holds before applying a concurrent update."
    },
    "reference": "22-2-1"
  },
  "checksum": {
    "names": {
      "it": [
        "Checksum"
      ],
      "en": [
        "Checksum"
      ]
    },
    "brief": {
      "it": "Valore calcolato dal contenuto per rilevare modifiche o alcuni errori di trasmissione e memorizzazione.",
      "en": "A value computed from contents to detect changes or certain storage and transmission errors."
    },
    "reference": "18-1-1"
  },
  "sql": {
    "names": {
      "it": [
        "SQL",
        "Structured Query Language"
      ],
      "en": [
        "SQL",
        "Structured Query Language"
      ]
    },
    "brief": {
      "it": "SQL (Structured Query Language) è un linguaggio dichiarativo per definire, interrogare e modificare dati relazionali. Il motore sceglie un piano fisico per ottenere il risultato richiesto.",
      "en": "SQL (Structured Query Language) is a declarative language for defining, querying and changing relational data. The engine chooses a physical plan to produce the requested result."
    },
    "reference": "12-0-0"
  },
  "cube": {
    "names": {
      "it": [
        "Cubo",
        "ipercubo"
      ],
      "en": [
        "Data cube",
        "cube"
      ]
    },
    "brief": {
      "it": "Vista multidimensionale di misure organizzate per combinazioni di valori delle dimensioni.",
      "en": "A multidimensional view arranging measures by combinations of dimension values."
    },
    "reference": "04-0-0"
  },
  "cdc": {
    "names": {
      "it": [
        "Change data capture",
        "CDC"
      ],
      "en": [
        "Change data capture",
        "CDC"
      ]
    },
    "brief": {
      "it": "La CDC (Change Data Capture) rileva inserimenti, modifiche e cancellazioni alla sorgente affinché possano essere propagati ai sistemi a valle.",
      "en": "CDC (Change Data Capture) records inserts, updates and deletions at the source so that downstream systems can apply the changes."
    },
    "reference": "05-1-0"
  },
  "metadata": {
    "names": {
      "it": [
        "Metadati",
        "metadato"
      ],
      "en": [
        "Metadata"
      ]
    },
    "brief": {
      "it": "Informazioni che descrivono dati, come unità, provenienza, formato o periodo di validità.",
      "en": "Information describing data, such as units, origin, format or validity period."
    },
    "reference": "02-1-0"
  },
  "training": {
    "names": {
      "it": [
        "Training set",
        "dati di addestramento",
        "insieme di addestramento"
      ],
      "en": [
        "Training set",
        "training data"
      ]
    },
    "brief": {
      "it": "Insieme di esempi usato per stimare i parametri di un modello.",
      "en": "The examples used to estimate a model’s parameters."
    },
    "reference": "10-0-0"
  },
  "supportvec": {
    "names": {
      "it": [
        "Margine",
        "margine di separazione"
      ],
      "en": [
        "Decision margin",
        "separating margin"
      ]
    },
    "brief": {
      "it": "Nel caso linearmente separabile, il margine geometrico è la minima distanza perpendicolare dei punti di training dall’iperpiano che li separa. Una SVM (Support Vector Machine) a margine rigido massimizza questa distanza.",
      "en": "For linearly separable data, the geometric margin is the minimum perpendicular distance from a training point to the separating hyperplane. A hard-margin SVM (Support Vector Machine) maximizes that distance."
    },
    "reference": "10-1-2"
  },
  "idempotent": {
    "names": {
      "it": [
        "Idempotenza",
        "idempotente"
      ],
      "en": [
        "Idempotence",
        "idempotent",
        "idempotency"
      ]
    },
    "brief": {
      "it": "Proprietà di un’operazione la cui ripetizione produce lo stesso stato finale di una singola applicazione.",
      "en": "The property that repeating an operation leaves the same final state as applying it once."
    },
    "reference": "18-0-0"
  },
  "phantom": {
    "names": {
      "it": [
        "Phantom",
        "lettura fantasma"
      ],
      "en": [
        "Phantom",
        "phantom read"
      ]
    },
    "brief": {
      "it": "Fenomeno per cui ripetere una lettura con lo stesso predicato può far comparire o sparire righe per effetto di un’altra transazione.",
      "en": "A phenomenon where repeating a predicate read can reveal newly matching or missing rows because of another transaction."
    },
    "reference": "17-1-1"
  },
  "throughjoin": {
    "names": {
      "it": [
        "Nested loop",
        "nested-loop"
      ],
      "en": [
        "Nested loop",
        "nested-loop"
      ]
    },
    "brief": {
      "it": "Algoritmo di join che cerca le corrispondenze sul lato interno per ogni riga del lato esterno.",
      "en": "A join algorithm that looks for matches on the inner side for each row from the outer side."
    },
    "reference": "15-1-0"
  },
  "hint": {
    "names": {
      "it": [
        "Hint"
      ],
      "en": [
        "Hint"
      ]
    },
    "brief": {
      "it": "Indicazione fornita all’ottimizzatore per influenzare il piano. L’effetto va verificato sul carico reale.",
      "en": "A directive intended to influence the optimiser’s plan. Its effect must be checked against the actual workload."
    },
    "reference": "15-2-1"
  },
  "filter": {
    "names": {
      "it": [
        "Predicato",
        "predicati"
      ],
      "en": [
        "Predicate",
        "predicates"
      ]
    },
    "brief": {
      "it": "Condizione che specifica quali righe soddisfano un filtro o come possono essere abbinate in una join.",
      "en": "A condition specifying which rows pass a filter or which rows may be paired in a join."
    },
    "reference": "15-0-0"
  },
  "nosql": {
    "names": {
      "it": [
        "NoSQL",
        "Not Only SQL"
      ],
      "en": [
        "NoSQL",
        "Not Only SQL"
      ]
    },
    "brief": {
      "it": "NoSQL viene spesso interpretato come Not Only SQL, dove SQL sta per Structured Query Language. Comprende sistemi con modelli come documenti, grafi e coppie chiave-valore. Il nome da solo non stabilisce quali garanzie offra un singolo prodotto.",
      "en": "NoSQL is often interpreted as Not Only SQL, where SQL stands for Structured Query Language. It covers systems with models such as documents, graphs and key–value pairs. The name alone does not specify which guarantees a product offers."
    },
    "reference": "20-0-0"
  },
  "isolation": {
    "names": {
      "it": [
        "Isolamento"
      ],
      "en": [
        "Isolation"
      ]
    },
    "brief": {
      "it": "Proprietà che limita quali effetti delle transazioni concorrenti possono essere osservati da un’altra transazione.",
      "en": "The property limiting which effects of concurrent transactions another transaction may observe."
    },
    "reference": "12-1-1"
  },
  "durability": {
    "names": {
      "it": [
        "Durabilità",
        "persistenza del commit"
      ],
      "en": [
        "Durability"
      ]
    },
    "brief": {
      "it": "Garanzia che un commit riconosciuto sopravviva ai guasti previsti dal modello del sistema.",
      "en": "The guarantee that an acknowledged commit survives failures covered by the system’s failure model."
    },
    "reference": "12-1-1"
  },
  "hdfs": {
    "names": {
      "it": [
        "HDFS",
        "Hadoop Distributed File System"
      ],
      "en": [
        "HDFS",
        "Hadoop Distributed File System"
      ]
    },
    "brief": {
      "it": "HDFS (Hadoop Distributed File System) è il file system distribuito di Hadoop. Suddivide i file in blocchi distribuiti su più nodi e può replicarli per tollerare i guasti.",
      "en": "HDFS (Hadoop Distributed File System) is Hadoop’s distributed file system. It splits files into blocks across nodes and can replicate blocks for fault tolerance."
    },
    "reference": "20-2-0"
  },
  "standard": {
    "names": {
      "it": [
        "Deviazione standard"
      ],
      "en": [
        "Standard deviation"
      ]
    },
    "brief": {
      "it": "Radice quadrata della varianza. Misura la dispersione dei valori intorno alla media ed è espressa nelle stesse unità delle osservazioni.",
      "en": "The square root of the variance. It measures how widely values vary around the mean and is expressed in the same units as the observations."
    },
    "reference": "08-1-1"
  },
  "heap": {
    "names": {
      "it": [
        "File heap",
        "heap file"
      ],
      "en": [
        "Heap file",
        "heap-organized file"
      ]
    },
    "brief": {
      "it": "File in cui i record non sono disposti secondo l’ordine di una chiave di ricerca.",
      "en": "A file whose records are not stored in search-key order."
    },
    "reference": "14-0-0"
  },
  "histogram": {
    "names": {
      "it": [
        "Istogramma",
        "istogrammi"
      ],
      "en": [
        "Histogram",
        "histograms"
      ]
    },
    "brief": {
      "it": "Riepilogo della distribuzione dei valori in intervalli, utilizzabile dal DBMS (Database Management System) per stimare cardinalità e selettività.",
      "en": "A summary of a value distribution in bins that the DBMS (Database Management System) can use to estimate cardinality and selectivity."
    },
    "reference": "15-0-1"
  },
  "jaccard": {
    "names": {
      "it": [
        "Jaccard"
      ],
      "en": [
        "Jaccard"
      ]
    },
    "brief": {
      "it": "Per due insiemi, dimensione dell’intersezione divisa per la dimensione dell’unione, quando l’unione è non vuota.",
      "en": "For two sets, the size of the intersection divided by the size of the union, when the union is nonempty."
    },
    "reference": "08-2-1"
  },
  "supportcount": {
    "names": {
      "it": [
        "Falso positivo",
        "falso negativo",
        "FP",
        "FN"
      ],
      "en": [
        "False positive",
        "false negative",
        "false positives",
        "false negatives",
        "FP",
        "FN"
      ]
    },
    "brief": {
      "it": "FP (False Positive) indica un falso positivo, cioè un caso negativo classificato come positivo. FN (False Negative) indica un falso negativo, un caso positivo classificato come negativo.",
      "en": "FP (False Positive) means an actual negative classified as positive. FN (False Negative) means an actual positive classified as negative."
    },
    "reference": "10-2-1"
  },
  "refresh": {
    "names": {
      "it": [
        "Refresh",
        "refresh incrementale",
        "refresh completo"
      ],
      "en": [
        "Refresh"
      ]
    },
    "brief": {
      "it": "Ricalcolo completo o incrementale di una vista materializzata per incorporare le modifiche delle sorgenti.",
      "en": "A full or incremental update of a materialised view to incorporate source changes."
    },
    "reference": "05-0-0"
  },
  "cache": {
    "names": {
      "it": [
        "Cache"
      ],
      "en": [
        "Cache"
      ]
    },
    "brief": {
      "it": "Memoria che mantiene copie di dati o risultati per ridurre il costo degli accessi successivi.",
      "en": "Storage that retains copies of data or results to reduce the cost of later accesses."
    },
    "reference": "12-0-1"
  },
  "scan": {
    "names": {
      "it": [
        "Scansione sequenziale",
        "full scan",
        "table scan"
      ],
      "en": [
        "Sequential scan",
        "full scan",
        "table scan"
      ]
    },
    "brief": {
      "it": "Accesso che visita sistematicamente le pagine di una relazione per trovare le righe richieste.",
      "en": "An access method that systematically visits a relation’s pages to find the requested rows."
    },
    "reference": "14-0-0"
  },
  "graph": {
    "names": {
      "it": [
        "Grafo",
        "grafi"
      ],
      "en": [
        "Graph",
        "graphs"
      ]
    },
    "brief": {
      "it": "Insieme di nodi e archi. Il significato di un arco dipende dal modello, per esempio dipendenza o attesa.",
      "en": "A set of nodes and edges. An edge’s meaning depends on the model, for example a dependency or wait."
    },
    "reference": "17-0-1"
  },
  "parallel": {
    "names": {
      "it": [
        "Parallelismo"
      ],
      "en": [
        "Parallelism"
      ]
    },
    "brief": {
      "it": "Esecuzione simultanea di parti di lavoro, all’interno di una singola richiesta o fra richieste distinte.",
      "en": "Simultaneous execution within one request or across separate requests."
    },
    "reference": "19-2-0"
  },
  "embeddingvec": {
    "names": {
      "it": [
        "Coseno",
        "similarità coseno"
      ],
      "en": [
        "Cosine similarity",
        "cosine"
      ]
    },
    "brief": {
      "it": "Prodotto scalare normalizzato per le norme dei due vettori non nulli. Misura l’allineamento delle direzioni.",
      "en": "The dot product divided by the product of the two nonzero vector norms. It measures directional alignment."
    },
    "reference": "08-2-1"
  },
  "pca": {
    "names": {
      "it": [
        "PCA",
        "analisi delle componenti principali",
        "Principal Component Analysis"
      ],
      "en": [
        "PCA",
        "principal component analysis"
      ]
    },
    "brief": {
      "it": "La PCA (Principal Component Analysis), o analisi delle componenti principali, proietta i dati centrati su direzioni ortogonali ordinate per varianza. Le prime componenti permettono di descrivere i dati con meno coordinate.",
      "en": "PCA (Principal Component Analysis) projects centered data onto orthogonal directions ordered by variance. Keeping leading components represents observations with fewer coordinates."
    },
    "reference": "08-1-0"
  },
  "rolap": {
    "names": {
      "it": [
        "ROLAP",
        "OLAP relazionale",
        "Relational Online Analytical Processing"
      ],
      "en": [
        "ROLAP",
        "relational OLAP",
        "Relational Online Analytical Processing"
      ]
    },
    "brief": {
      "it": "Nel ROLAP (Relational Online Analytical Processing) fatti e dimensioni sono rappresentati con tabelle relazionali. Un totale per mese e regione si può calcolare con join e aggregazioni.",
      "en": "ROLAP (Relational Online Analytical Processing) represents facts and dimensions with relational tables. Joins and aggregations can produce a total by month and region."
    },
    "reference": "02-1-0"
  },
  "molap": {
    "names": {
      "it": [
        "MOLAP",
        "OLAP multidimensionale",
        "Multidimensional Online Analytical Processing"
      ],
      "en": [
        "MOLAP",
        "multidimensional OLAP",
        "Multidimensional Online Analytical Processing"
      ]
    },
    "brief": {
      "it": "Il MOLAP (Multidimensional Online Analytical Processing) usa strutture multidimensionali. Il motore può precalcolare aggregati del cubo, come il totale per mese e regione.",
      "en": "MOLAP (Multidimensional Online Analytical Processing) uses multidimensional structures. The engine can precompute cube aggregates, such as totals by month and region."
    },
    "reference": "02-1-0"
  },
  "naivebayes": {
    "names": {
      "it": [
        "Naïve Bayes",
        "Naive Bayes",
        "classificatore bayesiano ingenuo"
      ],
      "en": [
        "Naïve Bayes",
        "naive Bayes"
      ]
    },
    "brief": {
      "it": "Famiglia di classificatori probabilistici che combina la probabilità a priori di ogni classe con il contributo dei singoli attributi, assumendoli indipendenti una volta nota la classe.",
      "en": "A family of probabilistic classifiers that combines each class’s prior probability with evidence from individual features, treating those features as independent once the class is known."
    },
    "reference": "10-1-1"
  },
  "sse": {
    "names": {
      "it": [
        "SSE",
        "somma dei quadrati delle distanze",
        "Sum of Squared Errors"
      ],
      "en": [
        "SSE",
        "within-cluster sum of squares",
        "sum of squared errors"
      ]
    },
    "brief": {
      "it": "In K-means la SSE (Sum of Squared Errors) somma, per ogni punto, il quadrato della distanza dal centroide assegnato. A parità di dati e scala, un valore più piccolo indica gruppi più compatti.",
      "en": "In K-means, SSE (Sum of Squared Errors) adds up each point’s squared distance to its assigned centroid. A lower value indicates more compact groups on the same data and scale."
    },
    "reference": "11-0-1"
  },
  "lru": {
    "names": {
      "it": [
        "LRU",
        "Least Recently Used"
      ],
      "en": [
        "LRU",
        "least recently used"
      ]
    },
    "brief": {
      "it": "Con la politica LRU (Least Recently Used) viene sostituita, tra le pagine idonee, quella il cui ultimo accesso è più lontano nel tempo.",
      "en": "LRU (Least Recently Used) selects the eligible page whose most recent access was furthest in the past."
    },
    "reference": "13-0-0"
  },
  "rowid": {
    "names": {
      "it": [
        "ROWID",
        "Row Identifier",
        "ROWIDs"
      ],
      "en": [
        "ROWID",
        "ROWIDs",
        "Row Identifier"
      ]
    },
    "brief": {
      "it": "In Oracle il ROWID (Row Identifier) permette di individuare una riga. In una tabella heap tipica identifica, tra l’altro, file, blocco e posizione nel blocco.",
      "en": "In Oracle a ROWID (Row Identifier) locates a row. For a typical heap table it identifies the file, block and position of the row within the block."
    },
    "reference": "15-2-0"
  },
  "ndv": {
    "names": {
      "it": [
        "NDV",
        "numero di valori distinti",
        "Number of Distinct Values"
      ],
      "en": [
        "NDV",
        "number of distinct values"
      ]
    },
    "brief": {
      "it": "La NDV (Number of Distinct Values) conta i valori distinti in una colonna. Se tutti hanno la stessa frequenza e non ci sono valori nulli, la selettività di un confronto di uguaglianza su uno di essi è 1/NDV.",
      "en": "NDV (Number of Distinct Values) counts the different values in a column. If they are equally frequent and there are no nulls, the selectivity of equality with one of those values is 1/NDV."
    },
    "reference": "15-0-1"
  },
  "kdd": {
    "names": {
      "it": [
        "KDD",
        "scoperta della conoscenza",
        "Knowledge Discovery in Databases"
      ],
      "en": [
        "KDD",
        "knowledge discovery in databases"
      ]
    },
    "brief": {
      "it": "La KDD (Knowledge Discovery in Databases) è il processo di scoperta di conoscenza dai dati. Comprende selezione, preparazione, estrazione di regolarità con il data mining e interpretazione dei risultati.",
      "en": "KDD (Knowledge Discovery in Databases) is the process of discovering useful knowledge in data. It includes selection, preparation, mining for patterns and interpretation of results."
    },
    "reference": "07-0-1"
  },
  "gini": {
    "names": {
      "it": [
        "Impurità di Gini",
        "indice di Gini",
        "Gini"
      ],
      "en": [
        "Gini impurity",
        "Gini"
      ]
    },
    "brief": {
      "it": "Misura quanto sono mescolate le classi in un nodo di un albero. Si calcola sottraendo da 1 la somma dei quadrati delle proporzioni di classe. Vale zero se tutti i casi appartengono alla stessa classe.",
      "en": "Measures how mixed the classes are in a tree node. Subtract the sum of squared class proportions from 1. Impurity is zero when every case belongs to the same class."
    },
    "reference": "10-0-1"
  },
  "minpts": {
    "names": {
      "it": [
        "MinPts"
      ],
      "en": [
        "MinPts",
        "min_samples"
      ]
    },
    "brief": {
      "it": "In DBSCAN, MinPts (Minimum Points) è il numero minimo di punti che devono trovarsi nel vicinato di raggio ε perché un punto sia core. Nella convenzione usata nel corso, il conteggio include il punto stesso.",
      "en": "In DBSCAN, MinPts (Minimum Points) is the minimum number of points in the ε-neighborhood needed for a point to qualify as a core point. Here the count includes the point itself."
    },
    "reference": "11-2-0"
  },
  "bson": {
    "names": {
      "it": [
        "BSON",
        "Binary JSON"
      ],
      "en": [
        "BSON",
        "binary JSON"
      ]
    },
    "brief": {
      "it": "BSON (Binary JSON, da JavaScript Object Notation) è il formato binario con cui MongoDB rappresenta i documenti. Conserva campi con nome e tipo, compresi date, array e documenti annidati.",
      "en": "BSON (Binary JSON, from JavaScript Object Notation) is the binary format MongoDB uses to represent documents. It preserves named, typed fields including dates, arrays and nested documents."
    },
    "reference": "21-0-0"
  },
  "activation": {
    "names": {
      "it": [
        "Mappa di attivazione",
        "mappe di attivazione"
      ],
      "en": [
        "Activation map",
        "activation maps"
      ]
    },
    "brief": {
      "it": "Per un filtro, la mappa dispone le sue risposte secondo le posizioni dell’ingresso. Una risposta alta indica che l’intorno in quel punto attiva il filtro.",
      "en": "For one filter, the map arranges its responses by input position. A high response indicates that the neighborhood at that location activates the filter."
    },
    "reference": "10-1-3"
  },
  "rnn": {
    "names": {
      "it": [
        "Rete ricorrente",
        "rete neurale ricorrente",
        "RNN",
        "Recurrent Neural Network"
      ],
      "en": [
        "Recurrent network",
        "recurrent neural network",
        "RNN"
      ]
    },
    "brief": {
      "it": "Una RNN (Recurrent Neural Network), o rete neurale ricorrente, aggiorna uno stato a ogni passo usando l’ingresso corrente e lo stato precedente. Scambiare l’ordine di due ingressi può cambiare l’esito.",
      "en": "An RNN (Recurrent Neural Network) updates its state at each step from the current input and previous state. Reordering the same inputs can change the outcome."
    },
    "reference": "10-1-3"
  },
  "autoencoder": {
    "names": {
      "it": [
        "Autoencoder",
        "auto-encoder"
      ],
      "en": [
        "Autoencoder",
        "auto-encoder"
      ]
    },
    "brief": {
      "it": "Rete con un encoder che trasforma l’ingresso in un codice e un decoder che tenta di ricostruirlo. L’errore di ricostruzione guida l’addestramento.",
      "en": "A network with an encoder that maps an input to a code and a decoder that tries to reconstruct it. Reconstruction error guides training."
    },
    "reference": "10-1-3"
  },
  "neuron": {
    "names": {
      "it": [
        "Neurone",
        "neuroni"
      ],
      "en": [
        "Neuron",
        "neurons"
      ]
    },
    "brief": {
      "it": "Unità che combina gli ingressi con pesi e un termine di bias e applica al risultato una funzione di attivazione.",
      "en": "A unit that combines inputs with weights and a bias term, then applies an activation function to the result."
    },
    "reference": "10-1-2"
  },
  "pin": {
    "names": {
      "it": [
        "Pin di una pagina",
        "pin count",
        "fix",
        "unfix"
      ],
      "en": [
        "Page pin",
        "pin count",
        "pinned",
        "unpinning",
        "fix",
        "unfix"
      ]
    },
    "brief": {
      "it": "Un pin mantiene una pagina nel buffer mentre un’operazione la usa. Con fix si ottiene il riferimento alla pagina e si incrementa il contatore. Unfix lo decrementa. A zero la pagina può essere scelta per la sostituzione.",
      "en": "A pin keeps a page in the buffer while an operation uses it. Fix obtains a reference to the page and increments its count. Unfix decrements it. At zero the page can be chosen for replacement."
    },
    "reference": "13-0-0"
  },
  "dirtybit": {
    "names": {
      "it": [
        "Dirty bit",
        "bit di modifica"
      ],
      "en": [
        "Dirty bit",
        "dirty flag"
      ]
    },
    "brief": {
      "it": "Flag che indica se la copia di una pagina in memoria contiene modifiche ancora da propagare al file dati. Il contatore dei pin registra separatamente gli utilizzatori della pagina.",
      "en": "A flag indicating whether an in-memory page has changes still to be written to the data file. The pin count tracks the page’s users separately."
    },
    "reference": "13-0-1"
  },
  "idf": {
    "names": {
      "it": [
        "IDF",
        "Inverse Document Frequency",
        "frequenza inversa dei documenti"
      ],
      "en": [
        "IDF",
        "Inverse Document Frequency"
      ]
    },
    "reference": "22-1-0",
    "brief": {
      "it": "L’IDF (Inverse Document Frequency) misura la rarità di un termine nella collezione in base al numero di documenti che lo contengono. Un termine presente quasi ovunque distingue poco i documenti tra loro.",
      "en": "IDF (Inverse Document Frequency) measures a term’s rarity across a collection using the number of documents that contain it. A term that occurs almost everywhere offers little help distinguishing documents."
    }
  },
  "yarn": {
    "names": {
      "it": [
        "YARN",
        "Yet Another Resource Negotiator"
      ],
      "en": [
        "YARN",
        "Yet Another Resource Negotiator"
      ]
    },
    "reference": "20-2-0",
    "brief": {
      "it": "YARN (Yet Another Resource Negotiator) assegna alle applicazioni le risorse di calcolo del cluster Hadoop. Un job può restare in coda anche quando c’è spazio libero per archiviare i dati.",
      "en": "YARN (Yet Another Resource Negotiator) allocates compute resources to applications on a Hadoop cluster. A job can remain queued even when storage space is available."
    }
  },
  "api": {
    "names": {
      "it": [
        "API",
        "Application Programming Interface",
        "APIs",
        "interfaccia di programmazione delle applicazioni"
      ],
      "en": [
        "API",
        "Application Programming Interface",
        "APIs"
      ]
    },
    "reference": "01-0-0",
    "brief": {
      "it": "Un’API (Application Programming Interface) è un’interfaccia con cui un programma richiede un’operazione a un altro componente. Il contratto ne specifica ingressi, risultati ed errori.",
      "en": "An API (Application Programming Interface) lets a program request operations from another component through a contract specifying inputs, outputs and errors."
    }
  },
  "csv": {
    "names": {
      "it": [
        "CSV",
        "Comma-Separated Values",
        "valori separati da virgole"
      ],
      "en": [
        "CSV",
        "Comma-Separated Values"
      ]
    },
    "reference": "06-0-0",
    "brief": {
      "it": "Un file CSV (Comma-Separated Values) rappresenta righe di una tabella come record di testo con campi separati da delimitatori. Per importarlo correttamente occorre conoscere la convenzione usata per separatori e virgolette.",
      "en": "A CSV (Comma-Separated Values) file represents table rows as text records with delimited fields. Correct import requires knowing the delimiter and quoting conventions."
    }
  },
  "json": {
    "names": {
      "it": [
        "JSON",
        "JavaScript Object Notation"
      ],
      "en": [
        "JSON",
        "JavaScript Object Notation"
      ]
    },
    "reference": "06-0-1",
    "brief": {
      "it": "JSON (JavaScript Object Notation) è un formato testuale per scambiare valori, oggetti e array. Il nome di un campo non basta a stabilire il significato o l’unità dei suoi valori.",
      "en": "JSON (JavaScript Object Notation) is a text format for exchanging values, objects and arrays. A field name alone does not determine its meaning or measurement unit."
    }
  },
  "gps": {
    "names": {
      "it": [
        "GPS",
        "Global Positioning System"
      ],
      "en": [
        "GPS",
        "Global Positioning System"
      ]
    },
    "reference": "06-0-0",
    "brief": {
      "it": "Il GPS (Global Positioning System) è un sistema di navigazione satellitare che permette a un ricevitore di stimare posizione e tempo. Nel corso i suoi campioni sono osservazioni della traiettoria di un veicolo.",
      "en": "GPS (Global Positioning System) is a satellite navigation system that lets a receiver estimate position and time. In the course, its samples are observations of a vehicle’s trajectory."
    }
  },
  "sku": {
    "names": {
      "it": [
        "SKU",
        "Stock Keeping Unit",
        "SKUs"
      ],
      "en": [
        "SKU",
        "Stock Keeping Unit",
        "SKUs"
      ]
    },
    "reference": "09-2-1",
    "brief": {
      "it": "Una SKU (Stock Keeping Unit) distingue una specifica variante di prodotto gestita a magazzino. Due confezioni di miele di formato diverso possono avere due codici distinti anche se appartengono alla stessa categoria.",
      "en": "A SKU (Stock Keeping Unit) identifies a particular product variant in inventory. Two package sizes of honey can have different stock codes in the same product category."
    }
  },
  "relu": {
    "names": {
      "it": [
        "ReLU",
        "Rectified Linear Unit",
        "unità lineare rettificata"
      ],
      "en": [
        "ReLU",
        "Rectified Linear Unit"
      ]
    },
    "reference": "10-1-2",
    "brief": {
      "it": "La ReLU (Rectified Linear Unit) è la funzione di attivazione che restituisce il maggiore tra zero e l’ingresso. Se l’ingresso è −1, l’uscita è zero.",
      "en": "ReLU (Rectified Linear Unit) is the activation function that returns the larger of zero and its input. An input of −1 produces an output of zero."
    }
  },
  "ram": {
    "names": {
      "it": [
        "RAM",
        "Random Access Memory",
        "memoria ad accesso diretto"
      ],
      "en": [
        "RAM",
        "Random Access Memory"
      ]
    },
    "reference": "13-0-0",
    "brief": {
      "it": "La RAM (Random Access Memory) è memoria di lavoro ad accesso diretto. Nel caso del corso i frame in RAM ospitano le pagine del database durante l’esecuzione e sono volatili.",
      "en": "RAM (Random Access Memory) provides directly addressable working memory. In the course example, RAM holds volatile buffer frames for database pages during execution."
    }
  },
  "ssd": {
    "names": {
      "it": [
        "SSD",
        "Solid-State Drive",
        "SSDs",
        "unità a stato solido"
      ],
      "en": [
        "SSD",
        "Solid-State Drive",
        "SSDs"
      ]
    },
    "reference": "13-0-0",
    "brief": {
      "it": "Un SSD (Solid-State Drive) è un’unità di archiviazione a stato solido. Nell’esempio del buffer, le pagine persistenti si trovano su questa unità e vengono caricate in memoria quando servono.",
      "en": "An SSD (Solid-State Drive) is a persistent storage device that uses solid-state memory. In the buffer example, it holds the database pages that are fetched into working memory on demand."
    }
  },
  "io": {
    "names": {
      "it": [
        "I/O",
        "ingresso/uscita"
      ],
      "en": [
        "I/O"
      ]
    },
    "reference": "12-0-1",
    "brief": {
      "it": "I/O (Input/Output) indica operazioni di ingresso e uscita. Nell’esempio del database comprende i trasferimenti di pagine tra memoria e dispositivo di archiviazione.",
      "en": "I/O (Input/Output) refers to input and output operations. In the database example it includes page transfers between memory and the storage device."
    }
  },
  "gpu": {
    "names": {
      "it": [
        "GPU",
        "Graphics Processing Unit",
        "GPUs",
        "unità di elaborazione grafica"
      ],
      "en": [
        "GPU",
        "Graphics Processing Unit",
        "GPUs"
      ]
    },
    "reference": "00-0-0",
    "brief": {
      "it": "Una GPU (Graphics Processing Unit) è un processore adatto a eseguire molti calcoli in parallelo. Nell’esercizio le ore di utilizzo misurano la capacità assegnata ai clienti del servizio.",
      "en": "A GPU (Graphics Processing Unit) is a processor designed for many calculations in parallel. In the exercise, allocation time measures capacity assigned to customers of a service."
    }
  },
  "tpch": {
    "names": {
      "it": [
        "TPC-H",
        "Transaction Processing Performance Council Benchmark H",
        "TPC–H"
      ],
      "en": [
        "TPC-H",
        "Transaction Processing Performance Council Benchmark H"
      ]
    },
    "reference": "19-2-1",
    "brief": {
      "it": "TPC-H (Transaction Processing Performance Council Benchmark H) è un benchmark per sistemi di supporto alle decisioni. Definisce dati, interrogazioni e regole di misura con cui confrontare l’esecuzione di un carico analitico.",
      "en": "TPC-H (Transaction Processing Performance Council Benchmark H) is a decision-support benchmark. It defines data, queries and measurement rules for comparing system behavior on an analytical workload."
    }
  },
  "identifier": {
    "names": {
      "it": [
        "Identificatore",
        "ID",
        "IDs",
        "identificatori"
      ],
      "en": [
        "Identifier",
        "ID",
        "IDs"
      ]
    },
    "reference": "03-0-1",
    "brief": {
      "it": "Un ID (Identifier) è un identificatore che distingue un’entità entro un dato contesto. Due negozi con lo stesso nome possono avere identificatori diversi.",
      "en": "An ID (Identifier) distinguishes an entity within a particular context. Two stores with the same name can have different identifiers."
    }
  },
  "http": {
    "names": {
      "it": [
        "HTTP",
        "Hypertext Transfer Protocol"
      ],
      "en": [
        "HTTP",
        "Hypertext Transfer Protocol"
      ]
    },
    "reference": "00-1-1",
    "brief": {
      "it": "HTTP (Hypertext Transfer Protocol) è un protocollo di comunicazione del Web basato su richieste e risposte. Il log di un servizio può conservare una riga per ogni richiesta ricevuta.",
      "en": "HTTP (Hypertext Transfer Protocol) is a request–response protocol used on the web. A service log may record one row per request received."
    }
  },
  "utc": {
    "names": {
      "it": [
        "UTC",
        "Coordinated Universal Time",
        "tempo universale coordinato"
      ],
      "en": [
        "UTC",
        "Coordinated Universal Time"
      ]
    },
    "reference": "06-1-0",
    "brief": {
      "it": "UTC (Coordinated Universal Time), il tempo universale coordinato, è un riferimento temporale comune. Due ore registrate con scarti diversi vanno ricondotte allo stesso riferimento prima di calcolare un ritardo.",
      "en": "UTC (Coordinated Universal Time) is a shared time reference. Convert timestamps with different offsets to the same reference before computing a delay."
    }
  },
  "gigabyte": {
    "names": {
      "it": [
        "Gigabyte",
        "GB"
      ],
      "en": [
        "Gigabyte",
        "GB"
      ]
    },
    "reference": "00-1-1",
    "brief": {
      "it": "GB è il simbolo del gigabyte, pari a un miliardo di byte. Esprime una quantità di dati o una capacità. Per descrivere una velocità di trasferimento occorre anche un intervallo di tempo.",
      "en": "GB is the symbol for gigabyte, equal to one billion bytes. It expresses a data quantity or capacity. A transfer rate also needs a time interval."
    }
  },
  "vat": {
    "names": {
      "it": [
        "IVA",
        "Imposta sul valore aggiunto",
        "VAT",
        "Value Added Tax"
      ],
      "en": [
        "VAT",
        "IVA",
        "Imposta sul valore aggiunto",
        "Value Added Tax"
      ]
    },
    "reference": "02-1-1",
    "brief": {
      "it": "L’IVA (Imposta sul valore aggiunto), in inglese VAT (Value Added Tax), è un’imposta sui consumi. Nel report dei ricavi occorre dichiarare se gli importi la comprendono per poter confrontare i totali.",
      "en": "VAT (Value Added Tax), called IVA (Imposta sul valore aggiunto) in Italian, is a consumption tax. A revenue report should state whether its figures include the tax so totals can be compared."
    }
  },
  "avgsql": {
    "names": {
      "it": [
        "AVG"
      ],
      "en": [
        "AVG"
      ]
    },
    "reference": "16-1-1",
    "brief": {
      "it": "La funzione SQL AVG (Average) calcola la media aritmetica dei valori non nulli dell’espressione. Se le righe rappresentano gruppi di dimensioni diverse, la media delle medie può dare un risultato diverso dalla media di tutte le osservazioni.",
      "en": "The SQL function AVG (Average) returns the arithmetic mean of non-null input values. With groups of different sizes, averaging group means can differ from averaging all observations."
    }
  }
};

// Original technical names used for a first introduction in either language.
const atlasAcronyms = {
  "OLTP": {"id": "oltp", "expansion": "Online Transaction Processing"},
  "OLAP": {"id": "olap", "expansion": "Online Analytical Processing"},
  "SCD": {"id": "scd", "expansion": "Slowly Changing Dimension"},
  "ETL": {"id": "etl", "expansion": "Extract, Transform, Load"},
  "FP-growth": {"id": "fpgrowth", "expansion": "Frequent Pattern Growth"},
  "FP-tree": {"id": "fpgrowth", "expansion": "Frequent Pattern Tree"},
  "k-NN": {"id": "knn", "expansion": "k-Nearest Neighbors"},
  "SVM": {"id": "svm", "expansion": "Support Vector Machine"},
  "CNN": {"id": "cnn", "expansion": "Convolutional Neural Network"},
  "DBSCAN": {"id": "dbscan", "expansion": "Density-Based Spatial Clustering of Applications with Noise"},
  "DBMS": {"id": "dbms", "expansion": "Database Management System"},
  "ACID": {"id": "acid", "expansion": "Atomicity, Consistency, Isolation, Durability"},
  "2PL": {"id": "twopl", "expansion": "Two-Phase Locking"},
  "WAL": {"id": "wal", "expansion": "Write-Ahead Logging"},
  "2PC": {"id": "twopc", "expansion": "Two-Phase Commit"},
  "CAP": {"id": "cap", "expansion": "Consistency, Availability, Partition Tolerance"},
  "BM25": {"id": "bm25", "expansion": "Best Matching 25"},
  "IDF": {"id": "idf", "expansion": "Inverse Document Frequency"},
  "SQL": {"id": "sql", "expansion": "Structured Query Language"},
  "CDC": {"id": "cdc", "expansion": "Change Data Capture"},
  "NoSQL": {"id": "nosql", "expansion": "Not Only SQL"},
  "HDFS": {"id": "hdfs", "expansion": "Hadoop Distributed File System"},
  "YARN": {"id": "yarn", "expansion": "Yet Another Resource Negotiator"},
  "PCA": {"id": "pca", "expansion": "Principal Component Analysis"},
  "ROLAP": {"id": "rolap", "expansion": "Relational Online Analytical Processing"},
  "MOLAP": {"id": "molap", "expansion": "Multidimensional Online Analytical Processing"},
  "SSE": {"id": "sse", "expansion": "Sum of Squared Errors"},
  "LRU": {"id": "lru", "expansion": "Least Recently Used"},
  "ROWID": {"id": "rowid", "expansion": "Row Identifier"},
  "NDV": {"id": "ndv", "expansion": "Number of Distinct Values"},
  "KDD": {"id": "kdd", "expansion": "Knowledge Discovery in Databases"},
  "MinPts": {"id": "minpts", "expansion": "Minimum Points"},
  "BSON": {"id": "bson", "expansion": "Binary JSON"},
  "RNN": {"id": "rnn", "expansion": "Recurrent Neural Network"},
  "FP": {"id": "supportcount", "expansion": "False Positive"},
  "FN": {"id": "supportcount", "expansion": "False Negative"},
  "API": {"id": "api", "expansion": "Application Programming Interface"},
  "CSV": {"id": "csv", "expansion": "Comma-Separated Values"},
  "JSON": {"id": "json", "expansion": "JavaScript Object Notation"},
  "GPS": {"id": "gps", "expansion": "Global Positioning System"},
  "SKU": {"id": "sku", "expansion": "Stock Keeping Unit"},
  "ReLU": {"id": "relu", "expansion": "Rectified Linear Unit"},
  "RAM": {"id": "ram", "expansion": "Random Access Memory"},
  "SSD": {"id": "ssd", "expansion": "Solid-State Drive"},
  "I/O": {"id": "io", "expansion": "Input/Output"},
  "GPU": {"id": "gpu", "expansion": "Graphics Processing Unit"},
  "TPC-H": {"id": "tpch", "expansion": "Transaction Processing Performance Council Benchmark H"},
  "ID": {"id": "identifier", "expansion": "Identifier"},
  "HTTP": {"id": "http", "expansion": "Hypertext Transfer Protocol"},
  "UTC": {"id": "utc", "expansion": "Coordinated Universal Time"},
  "GB": {"id": "gigabyte", "expansion": "Gigabyte"},
  "IVA": {"id": "vat", "expansion": "Imposta sul valore aggiunto"},
  "VAT": {"id": "vat", "expansion": "Value Added Tax"},
  "AVG": {"id": "avgsql", "expansion": "Average"},
  "DBMSs": {"id": "dbms", "expansion": "Database Management Systems", "canonical": "DBMS"},
  "SKUs": {"id": "sku", "expansion": "Stock Keeping Units", "canonical": "SKU"},
  "ROWIDs": {"id": "rowid", "expansion": "Row Identifiers", "canonical": "ROWID"},
  "IDs": {"id": "identifier", "expansion": "Identifiers", "canonical": "ID"},
  "GPUs": {"id": "gpu", "expansion": "Graphics Processing Units", "canonical": "GPU"},
  "APIs": {"id": "api", "expansion": "Application Programming Interfaces", "canonical": "API"},
  "SSDs": {"id": "ssd", "expansion": "Solid-State Drives", "canonical": "SSD"},
  "kNN": {"id": "knn", "expansion": "k-Nearest Neighbors", "canonical": "k-NN"},
};

// Stable slide IDs keep terminology attached to the same reading in either language.
const atlasSlideKeywords = {
  "00-0-0": [
    "oltp",
    "transaction",
    "commit"
  ],
  "00-0-1": [
    "olap",
    "aggregate",
    "warehouse"
  ],
  "00-1-0": [
    "prediction",
    "feature"
  ],
  "00-1-1": [
    "grain",
    "measure"
  ],
  "01-0-0": [
    "weighted",
    "measure"
  ],
  "01-0-1": [
    "latency",
    "timestamp"
  ],
  "01-1-0": [
    "sampling",
    "aggregate"
  ],
  "01-1-1": [
    "mining",
    "classifier",
    "cluster"
  ],
  "01-2-0": [
    "confounding",
    "bias"
  ],
  "01-2-1": [
    "sampling",
    "bias"
  ],
  "02-0-0": [
    "warehouse",
    "scd"
  ],
  "02-0-1": [
    "fact",
    "dimension",
    "grain"
  ],
  "02-1-0": [
    "dimension",
    "metadata"
  ],
  "02-1-1": [
    "lineage",
    "etl"
  ],
  "03-0-0": [
    "grain",
    "measure",
    "fact"
  ],
  "03-0-1": [
    "key",
    "hierarchy"
  ],
  "03-0-2": [
    "weighted",
    "additive"
  ],
  "03-1-0": [
    "additive",
    "measure"
  ],
  "03-1-1": [
    "scd",
    "dimension"
  ],
  "03-2-0": [
    "star",
    "join",
    "hierarchy"
  ],
  "03-2-1": [
    "join",
    "cardinality"
  ],
  "04-0-0": [
    "cube",
    "hierarchy",
    "aggregate"
  ],
  "04-0-1": [
    "pivot",
    "cube"
  ],
  "04-1-0": [
    "window",
    "partition"
  ],
  "04-1-1": [
    "window",
    "grain"
  ],
  "04-1-2": [
    "window",
    "aggregate",
    "partition"
  ],
  "04-2-0": [
    "rank",
    "window"
  ],
  "04-2-1": [
    "rollup",
    "aggregate"
  ],
  "05-0-0": [
    "materialized",
    "refresh"
  ],
  "05-0-1": [
    "workload",
    "index"
  ],
  "05-1-0": [
    "cdc",
    "snapshot"
  ],
  "05-1-1": [
    "etl",
    "key"
  ],
  "05-1-2": [
    "fact",
    "dimension",
    "etl"
  ],
  "06-0-0": [
    "lake",
    "grain"
  ],
  "06-0-1": [
    "schema",
    "metadata"
  ],
  "06-1-0": [
    "timestamp",
    "join"
  ],
  "06-1-1": [
    "lineage",
    "lake",
    "metadata"
  ],
  "07-0-0": [
    "mining",
    "support"
  ],
  "07-0-1": [
    "kdd",
    "feature"
  ],
  "07-1-0": [
    "leakage",
    "prediction"
  ],
  "07-1-1": [
    "grain",
    "cluster",
    "classifier"
  ],
  "08-0-0": [
    "scale",
    "measure"
  ],
  "08-0-1": [
    "grain",
    "aggregate"
  ],
  "08-1-0": [
    "sampling",
    "bias"
  ],
  "08-1-1": [
    "scaling",
    "standard"
  ],
  "08-2-0": [
    "distance",
    "scaling"
  ],
  "08-2-1": [
    "jaccard",
    "embeddingvec",
    "distance"
  ],
  "09-0-0": [
    "confidence",
    "support"
  ],
  "09-0-1": [
    "lift",
    "confidence"
  ],
  "09-1-0": [
    "apriori",
    "support"
  ],
  "09-1-1": [
    "fpgrowth",
    "support"
  ],
  "09-2-0": [
    "closed",
    "support"
  ],
  "09-2-1": [
    "hierarchy",
    "support"
  ],
  "10-0-0": [
    "classifier",
    "training",
    "feature"
  ],
  "10-0-1": [
    "gini",
    "classifier"
  ],
  "10-1-0": [
    "ensemble",
    "classifier"
  ],
  "10-1-1": [
    "knn",
    "distance"
  ],
  "10-1-2": [
    "svm",
    "supportvec"
  ],
  "10-1-3": [
    "cnn",
    "feature"
  ],
  "10-2-0": [
    "leakage",
    "sampling"
  ],
  "10-2-1": [
    "precision",
    "recall",
    "supportcount"
  ],
  "11-0-0": [
    "kmeans",
    "cluster"
  ],
  "11-0-1": [
    "kmeans",
    "distance"
  ],
  "11-1-0": [
    "linkage",
    "distance"
  ],
  "11-1-1": [
    "linkage",
    "cluster"
  ],
  "11-2-0": [
    "dbscan",
    "cluster"
  ],
  "11-2-1": [
    "silhouette",
    "distance"
  ],
  "12-0-0": [
    "sql",
    "plan",
    "dbms"
  ],
  "12-0-1": [
    "cache",
    "lock"
  ],
  "12-1-0": [
    "transaction",
    "acid",
    "commit"
  ],
  "12-1-1": [
    "isolation",
    "durability"
  ],
  "13-0-0": [
    "buffer",
    "cache"
  ],
  "13-0-1": [
    "dirty",
    "buffer"
  ],
  "13-1-0": [
    "force",
    "redo"
  ],
  "13-1-1": [
    "steal",
    "undo"
  ],
  "14-0-0": [
    "heap",
    "scan",
    "index"
  ],
  "14-0-1": [
    "index",
    "heap"
  ],
  "14-1-0": [
    "btree",
    "index"
  ],
  "14-1-1": [
    "hash",
    "bitmap"
  ],
  "15-0-0": [
    "filter",
    "join"
  ],
  "15-0-1": [
    "selectivity",
    "histogram"
  ],
  "15-1-0": [
    "throughjoin",
    "join"
  ],
  "15-1-1": [
    "cardinality",
    "plan"
  ],
  "15-2-0": [
    "index",
    "plan"
  ],
  "15-2-1": [
    "hint",
    "workload"
  ],
  "16-0-0": [
    "workload",
    "index"
  ],
  "16-0-1": [
    "selectivity",
    "scan"
  ],
  "16-1-0": [
    "aggregate",
    "join"
  ],
  "16-1-1": [
    "cover",
    "index"
  ],
  "17-0-0": [
    "serial",
    "transaction"
  ],
  "17-0-1": [
    "serial",
    "graph"
  ],
  "17-1-0": [
    "twopl",
    "lock"
  ],
  "17-1-1": [
    "phantom",
    "lock"
  ],
  "17-1-2": [
    "deadlock",
    "lock"
  ],
  "18-0-0": [
    "idempotent",
    "redo"
  ],
  "18-0-1": [
    "wal",
    "durability"
  ],
  "18-1-0": [
    "checkpoint",
    "undo",
    "redo"
  ],
  "18-1-1": [
    "checkpoint",
    "snapshot"
  ],
  "18-1-2": [
    "wal",
    "redo"
  ],
  "19-0-0": [
    "twopc",
    "transaction"
  ],
  "19-0-1": [
    "fragment",
    "key"
  ],
  "19-1-0": [
    "twopc",
    "commit"
  ],
  "19-1-1": [
    "twopc",
    "durability"
  ],
  "19-2-0": [
    "parallel",
    "throughput"
  ],
  "19-2-1": [
    "workload",
    "latency",
    "throughput"
  ],
  "20-0-0": [
    "nosql",
    "document",
    "graph"
  ],
  "20-0-1": [
    "mapreduce",
    "weighted"
  ],
  "20-1-0": [
    "cap",
    "replica"
  ],
  "20-1-1": [
    "eventual",
    "replica"
  ],
  "20-2-0": [
    "hdfs",
    "parallel"
  ],
  "20-2-1": [
    "transaction",
    "idempotent"
  ],
  "21-0-0": [
    "document",
    "embedding"
  ],
  "21-0-1": [
    "document",
    "cardinality"
  ],
  "21-1-0": [
    "filter",
    "key"
  ],
  "21-1-1": [
    "pipeline",
    "filter"
  ],
  "22-0-0": [
    "inverted",
    "token"
  ],
  "22-0-1": [
    "filter",
    "bm25"
  ],
  "22-1-0": [
    "bm25",
    "token"
  ],
  "22-1-1": [
    "vector",
    "embeddingvec"
  ],
  "22-2-0": [
    "fragment",
    "replica"
  ],
  "22-2-1": [
    "version",
    "idempotent"
  ]
};
