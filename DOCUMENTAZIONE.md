# Documentazione tecnica – LLM AI World

## 1. Presentazione

LLM AI World è un sito web realizzato per un progetto di Educazione civica. Il percorso spiega l'intelligenza artificiale, i Large Language Models, le tecnologie alla base del loro funzionamento, gli strumenti esterni che possono utilizzare e le conseguenze del loro impiego nella società.

La navigazione è costruita come una discesa simbolica. La pagina iniziale introduce il tema; seguono sette sezioni tematiche, ciascuna con testi, esempi, schemi e componenti interattivi.

**Sito online:** https://lorand245.github.io/LLM_ED-CIVICA/  
**Repository:** https://github.com/LorAnd245/LLM_ED-CIVICA

## 2. Tecnologie

Il progetto utilizza tecnologie web standard:

- **HTML5:** struttura della pagina, contenuti, sezioni, pulsanti e schemi SVG.
- **CSS3:** palette cromatica, tipografia, layout, componenti grafici, effetti e media query.
- **JavaScript:** gestione degli eventi, pannelli, filtri, tokenizzatore, navigazione e grafica generata.
- **Google Fonts:** caratteri Bricolage Grotesque e Literata.

Non sono presenti framework JavaScript, dipendenze da installare, database o servizi backend. Il sito viene eseguito direttamente nel browser.

## 3. Organizzazione dei file

| File | Contenuto |
|---|---|
| `index.html` | Struttura della pagina, testi, sezioni, pulsanti e diagrammi SVG. |
| `style.css` | Aspetto grafico, colori, dimensioni, disposizione e adattamento agli schermi. |
| `script.js` | Logica delle interazioni e generazione degli elementi dinamici. |
| `README.md` | Presentazione del progetto e istruzioni rapide. |
| `DOCUMENTAZIONE.md` | Questa documentazione tecnica. |

Il foglio CSS è collegato nell'elemento `head` tramite `link`; lo script JavaScript è caricato alla fine del `body`.

## 4. Organizzazione dei contenuti

La pagina contiene una sezione introduttiva e sette aree di approfondimento.

### 4.1 Intelligenza artificiale

Introduce AI, Machine Learning, Deep Learning e AI generativa. Presenta alcune tappe storiche e un esempio grafico di rete neurale.

### 4.2 Large Language Models

Spiega cosa sono gli LLM e introduce token, context window, embeddings e parametri. Descrive anche capacità e limiti, comprese le allucinazioni.

### 4.3 Dentro il Transformer

Descrive l'architettura Transformer e i suoi elementi: tokenizzazione, embedding, positional encoding, attention e self-attention. Approfondisce inoltre addestramento, fine-tuning e generazione del testo.

### 4.4 Strumenti e conoscenza esterna

Presenta il collegamento tra modelli e fonti esterne attraverso API, recupero dei documenti, vector database, RAG e protocollo MCP.

### 4.5 AI Agent

Descrive gli agenti AI, la pianificazione, l'utilizzo degli strumenti, la memoria, le azioni, il feedback e la collaborazione tra più agenti.

### 4.6 Famiglie di modelli

Propone una panoramica delle famiglie GPT, Claude, Gemini, Llama, Mistral e DeepSeek. I contenuti includono collegamenti ai siti di riferimento e strumenti di filtro.

### 4.7 Etica e società

Affronta pregiudizi, lavoro, veridicità delle informazioni, privacy, pensiero autonomo, relazioni umane, impatto ambientale e responsabilità. La sezione termina con domande di riflessione.

## 5. Funzionamento di JavaScript

Il file `script.js` gestisce cinque gruppi principali di funzionalità.

### 5.1 Gestione dei pannelli

La funzione `mostra(pulsante)` utilizza gli attributi personalizzati `data-group` e `data-target`.

Quando viene selezionato un elemento:
1. individua gli elementi appartenenti allo stesso gruppo;
2. aggiorna l'attributo `aria-pressed`;
3. mostra il pannello collegato all'elemento selezionato;
4. nasconde gli altri pannelli del gruppo.

All'avvio viene selezionato il primo elemento di ciascun gruppo, così da mostrare subito un contenuto iniziale.

### 5.2 Accessibilità degli schemi SVG

Gli elementi SVG con `data-target` vengono impostati come controlli tramite `role="button"` e `tabIndex`. In questo modo sono raggiungibili con Tab e attivabili con Invio o Spazio. La gestione degli eventi consente di utilizzare gli schemi anche senza mouse.

### 5.3 Filtro delle famiglie di modelli

I pulsanti con attributo `data-filter` filtrano gli articoli della sezione dedicata ai modelli. JavaScript aggiorna `aria-pressed` e nasconde gli articoli che non corrispondono al filtro selezionato. Il filtro iniziale è “Tutte”.

### 5.4 Tokenizzatore dimostrativo

L'evento `input` sull'elemento `#ti` legge il testo inserito, lo limita a 140 caratteri e lo divide con un'espressione regolare in frammenti dimostrativi. Ogni frammento viene creato come elemento `span`, colorato e inserito nel contenitore `#tkw`. Il contatore `#tc` mostra il numero di frammenti.

Si tratta di una simulazione didattica semplificata: non riproduce il tokenizer reale di uno specifico modello.

### 5.5 Navigazione, profondità e rete neurale

Lo script legge le sezioni presenti in `main` e crea automaticamente un punto di navigazione per ciascuna. Durante lo scorrimento calcola la sezione attiva, aggiorna il punto corrispondente e modifica l'indicatore di profondità.

Nella sezione dedicata all'intelligenza artificiale, la rete neurale viene disegnata dinamicamente in SVG. Il codice definisce quattro strati con 3, 5, 5 e 2 nodi, calcola le coordinate e genera le linee che collegano ogni strato a quello successivo.

## 6. Grafica e adattamento ai dispositivi

Il file `style.css` definisce:

- palette e colori specifici per le sezioni;
- caratteri, dimensioni e gerarchie dei testi;
- larghezza massima e spaziatura dei contenuti;
- griglie e componenti per schemi, esempi e schede;
- onde decorative tra le sezioni;
- indicatori di navigazione e profondità;
- stati di hover e focus;
- media query per adattare il layout agli schermi più piccoli;
- rispetto della preferenza `prefers-reduced-motion` per lo scorrimento animato.

Sono inoltre considerate le safe area dei dispositivi tramite le variabili CSS legate a `env(safe-area-inset-*)`.

## 7. Avvio in locale

Non è necessario installare nulla.

1. Scaricare o clonare la repository.
2. Aprire la cartella del progetto.
3. Aprire `index.html` con un browser aggiornato.

Per lo sviluppo è possibile aprire la cartella in Visual Studio Code e utilizzare Live Server. Non è necessario avviare un backend.

## 8. Pubblicazione con GitHub Pages

Il sito è composto da file statici e può quindi essere pubblicato con GitHub Pages.

La configurazione del repository utilizza:
- sorgente: **Deploy from a branch**;
- branch: `main`;
- cartella: `/(root)`.

Il file `index.html` deve rimanere nella cartella principale, insieme a `style.css` e `script.js`. Dopo un push su `main`, GitHub Actions avvia il processo di build e deployment. La versione pubblicata può richiedere alcuni minuti per aggiornarsi.

Indirizzo pubblico: https://lorand245.github.io/LLM_ED-CIVICA/

## 9. Versionamento e collaborazione

Il progetto è gestito con Git e GitHub. Durante lo sviluppo il lavoro è stato organizzato in branch dedicati alle diverse parti, successivamente integrati nel branch principale tramite merge. Il branch `main` contiene la versione di riferimento del progetto.

L'utilizzo di Git permette di mantenere la cronologia delle modifiche, separare le attività e integrare il lavoro prima della pubblicazione.

## 10. Autori

**Ceresoli Ettore e Androni Lorenzo**  
Classe **5Bi**

Progetto realizzato per Educazione civica.
