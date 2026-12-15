# Documentazione tecnica – LLM AI World

## 1. Descrizione del progetto

LLM AI World è un sito web realizzato per un progetto di Educazione civica. Il suo scopo è accompagnare il visitatore alla scoperta dell'intelligenza artificiale, concentrandosi sui Large Language Models (LLM), sul loro funzionamento, sugli strumenti che possono utilizzare e sulle conseguenze del loro impiego nella società.

La navigazione è pensata come una discesa simbolica in otto livelli. Ogni sezione affronta un argomento specifico e combina spiegazioni testuali, schemi, elementi grafici e contenuti interattivi.

## 2. Tecnologie utilizzate

Il sito è stato sviluppato utilizzando tecnologie web di base:

- **HTML5:** definisce la struttura della pagina, i contenuti e le diverse sezioni.
- **CSS3:** gestisce colori, caratteri, spaziature, disposizione degli elementi, effetti grafici e adattamento agli schermi.
- **JavaScript:** gestisce le interazioni dell'utente e aggiorna dinamicamente gli elementi della pagina.
- **Google Fonts:** fornisce i caratteri Bricolage Grotesque e Literata.

Non sono necessari framework, compilatori, database o installazioni di pacchetti.

## 3. Organizzazione dei file

Il progetto è composto da tre file principali:

| File | Funzione |
|---|---|
| `index.html` | Contiene la struttura della pagina e tutti i contenuti. |
| `style.css` | Contiene le regole grafiche e il layout. |
| `script.js` | Contiene il codice che gestisce le interazioni. |

Sono inoltre presenti:

- `README.md`: presenta il progetto e spiega come avviarlo.
- `DOCUMENTAZIONE.md`: descrive il funzionamento tecnico e la struttura del sito.

Nel file HTML il foglio di stile è collegato tramite il tag `<link>`, mentre il codice JavaScript viene caricato tramite il tag `<script>`.

## 4. Struttura dei contenuti

La pagina è organizzata in otto sezioni principali, identificate nel codice HTML da elementi `<section>`.

### 4.1 Intelligenza artificiale

Introduce il concetto di intelligenza artificiale e il rapporto tra AI, Machine Learning, Deep Learning e AI generativa. Presenta inoltre alcune tappe dell'evoluzione dell'AI e il concetto di rete neurale.

### 4.2 Large Language Models

Spiega cosa sono i modelli linguistici di grandi dimensioni e introduce concetti fondamentali come token, context window, embeddings e parametri. Vengono presentate anche le capacità e i limiti di questi sistemi.

### 4.3 Transformer

Descrive l'architettura Transformer e alcuni dei suoi elementi principali: tokenizzazione, embedding, positional encoding, attention e self-attention. La sezione illustra inoltre il processo di generazione del testo e le fasi di addestramento e fine-tuning.

### 4.4 Strumenti e conoscenza esterna

Mostra come un modello possa utilizzare informazioni esterne e strumenti. Vengono affrontati il funzionamento delle API, il recupero di documenti, i vector database, il concetto di RAG e il protocollo MCP.

### 4.5 AI Agent

Approfondisce gli agenti basati su intelligenza artificiale. Presenta il ruolo del modello, la pianificazione delle attività, l'utilizzo degli strumenti, la memoria, le azioni e il feedback. Introduce anche i sistemi multi-agente.

### 4.6 Famiglie di modelli

Presenta alcune delle principali famiglie di modelli linguistici: GPT, Claude, Gemini, Llama, Mistral e DeepSeek, con collegamenti ai rispettivi siti ufficiali.

### 4.7 Etica e società

Analizza le conseguenze dell'intelligenza artificiale nella vita quotidiana. Gli argomenti comprendono pregiudizi, lavoro, affidabilità delle informazioni, privacy, autonomia personale, relazioni umane, ambiente e responsabilità.

### 4.8 Riflessione finale

Conclude il percorso con alcune domande che invitano il visitatore a riflettere su quali attività delegare all'AI, su chi beneficia di questa tecnologia e sul rischio di fidarsi eccessivamente delle risposte generate.

## 5. Funzionamento delle interazioni JavaScript

Il file `script.js` gestisce le principali interazioni presenti nella pagina.

### Selezione di pannelli e schemi

Gli elementi interattivi utilizzano attributi personalizzati come `data-group` e `data-target`.

Quando l'utente seleziona un elemento:

1. JavaScript individua gli elementi appartenenti allo stesso gruppo.
2. Aggiorna lo stato del pulsante selezionato tramite l'attributo `aria-pressed`.
3. Mostra il pannello collegato all'elemento selezionato.
4. Nasconde gli altri pannelli dello stesso gruppo.

All'apertura della pagina viene selezionato automaticamente il primo elemento di ciascun gruppo.

### Navigazione con tastiera

Gli schemi SVG interattivi vengono resi raggiungibili tramite il tasto Tab. L'attivazione può avvenire anche con i tasti Invio e Spazio, oltre che con il mouse.

### Filtri dei contenuti

Gli elementi che utilizzano l'attributo `data-filter` permettono di filtrare le famiglie di modelli mostrate nella pagina. Quando viene selezionato un filtro, JavaScript aggiorna gli elementi visibili e lo stato del pulsante attivo.

### Navigazione e scorrimento

La pagina utilizza elementi di navigazione e indicatori aggiornati tramite JavaScript, in modo da aiutare il visitatore a orientarsi durante il percorso.

## 6. Grafica e adattamento agli schermi

Il file `style.css` definisce l'aspetto visivo del sito.

In particolare gestisce:

- palette di colori e sfondi delle sezioni;
- caratteri e dimensioni del testo;
- larghezza massima dei contenuti;
- spaziature e disposizione degli elementi;
- forme decorative tra una sezione e l'altra;
- comportamento del layout sui diversi schermi;
- effetti di scorrimento e animazioni.

Sono utilizzate anche regole CSS per adattare la presentazione alle dimensioni del dispositivo e per rispettare, dove previsto, la preferenza dell'utente per la riduzione delle animazioni.

## 7. Avvio in locale

Per visualizzare il progetto sul proprio computer:

1. Scaricare il repository da GitHub oppure clonarlo con Git.
2. Aprire la cartella del progetto.
3. Aprire `index.html` con un browser aggiornato.

È possibile anche aprire la cartella con Visual Studio Code e utilizzare l'estensione Live Server.

Non è richiesto un server backend: il sito funziona interamente nel browser.

## 8. Pubblicazione online con GitHub Pages

GitHub Pages permette di pubblicare gratuitamente questo progetto perché è composto da file statici.

Procedura:

1. Aprire il repository GitHub.
2. Selezionare **Settings**.
3. Aprire la voce **Pages** nel menu laterale.
4. In **Build and deployment**, scegliere **Deploy from a branch**.
5. Selezionare il branch `main`.
6. Selezionare la cartella `/(root)`.
7. Premere **Save** e attendere il completamento della pubblicazione.

L'indirizzo del sito sarà:

https://lorand245.github.io/LLM_ED-CIVICA/

Perché la pubblicazione funzioni, il file iniziale deve rimanere nella cartella principale del repository e chiamarsi `index.html`. Le modifiche successive caricate su `main` verranno pubblicate automaticamente.

## 9. Possibili sviluppi futuri

Il progetto può essere ampliato in futuro con:

- ulteriori esempi pratici sull'utilizzo degli LLM;
- nuove animazioni e schemi interattivi;
- approfondimenti sulle applicazioni dell'intelligenza artificiale;
- una sezione con fonti e materiali di approfondimento;
- miglioramenti ulteriori all'accessibilità e alla navigazione.

## 10. Autori

**Ceresoli Ettore e Androni Lorenzo**  
Classe **5Bi**

Progetto realizzato per Educazione civica.


## 11. Organizzazione del lavoro e utilizzo di Git

Lo sviluppo è stato organizzato utilizzando Git e GitHub, così da suddividere le attività, lavorare su parti diverse del progetto e integrare successivamente le modifiche nel branch principale.

### 11.1 Gestione dei branch

Durante lo sviluppo sono stati utilizzati i seguenti branch:

- `main`: contiene la versione principale e completa del sito.
- `feature/struttura-html-css`: dedicato allo sviluppo della struttura delle pagine e alla loro presentazione grafica.
- `feature/interazioni-javascript`: dedicato alle funzionalità interattive realizzate con JavaScript.
- `docs/istruzioni-progetto`: dedicato alla documentazione e alle istruzioni del progetto.

Il lavoro è stato organizzato creando branch separati per le diverse attività. Una volta completate le modifiche, i branch sono stati integrati nel branch `main) tramite operazioni di merge. In questo modo la versione principale ha raccolto il lavoro svolto nelle diverse parti del progetto. Anche gli aggiornamenti successivi alla documentazione sono stati registrati con commit su `main`.

### 11.2 Suddivisione delle attività tra i componenti del gruppo

Il lavoro è stato suddiviso in modo equilibrato, con una partecipazione di entrambi i componenti alle fasi di progettazione, sviluppo e verifica.

| Componente | Attività principali |
|---|---|
| **Androni Lorenzo** | Progettazione della struttura dei contenuti; sviluppo e organizzazione delle sezioni HTML; contributo alla definizione dello stile grafico; verifica della struttura e dei collegamenti tra le sezioni; partecipazione all'integrazione dei branch e al controllo finale. |
| **Ceresoli Ettore** | Ricerca e organizzazione dei contenuti sugli argomenti trattati; sviluppo degli stili CSS e della disposizione degli elementi; realizzazione e verifica delle interazioni JavaScript; contributo alla documentazione; partecipazione all'integrazione dei branch e al controllo finale. |

La suddivisione rappresenta una ripartizione equilibrata del lavoro: entrambi hanno partecipato alle decisioni progettuali, allo sviluppo e alla verifica del risultato, confrontandosi durante le diverse fasi.

### 11.3 Vantaggi del metodo di lavoro

L'utilizzo dei branch ha permesso di:

- separare le attività e mantenere più ordinato il repository;
- sviluppare funzionalità diverse senza modificare continuamente il branch principale;
- integrare le modifiche completate attraverso i merge;
- mantenere una cronologia delle modifiche grazie ai commit;
- collaborare in modo più organizzato e controllare il risultato prima della pubblicazione.

Al termine dello sviluppo, la versione aggiornata del progetto è stata mantenuta su `main` e pubblicata tramite GitHub Pages.
