# IPC Guide — App di consultazione IPC/WHMA-A-620E

App web installabile su iPhone (PWA) per consultare lo standard **IPC/WHMA-A-620E**
*Requirements and Acceptance for Cable and Wire Harness Assemblies* (Ottobre 2022) con:

- 🔍 **Ricerca testuale** istantanea (codice sezione, parola chiave)
- 🎤 **Ricerca vocale** in italiano (dettatura del problema)
- 📷 **Fotocamera + OCR** (foto di un codice/etichetta → ricerca automatica)
- 📖 **Riferimento al manuale** completo: sezione + pagina + classe per ogni voce
- 📴 **Funziona offline** dopo la prima apertura

---

## 📊 Cosa contiene il database

L'app contiene **64 criteri** organizzati nei **11 capitoli** del manuale che hai caricato.
Per ogni criterio sono presenti:

- **Codice sezione** reale (es. `5.1.5`)
- **Titolo** in italiano + originale
- **Numero di pagina** del manuale (es. `5-13` = capitolo 5, pagina 13)
- **Categoria** (es. Crimpature, Splice, Connettorizzazione...)
- **Classi applicabili** [1, 2, 3]
- **Condizioni accettabili** (verde)
- **Difetti / non conformità** (rosso)
- **Note operative**

### Distribuzione per categoria

| Categoria | Criteri | Capitolo manuale |
|---|---:|---|
| 📋 Generale | 8 | Cap. 1 |
| 🔌 Conduttori | 5 | Cap. 3 |
| 🔥 Saldature | 8 | Cap. 4 |
| ⚓ Terminali | 6 | Cap. 4 (4.8.x) |
| 🗜️ Crimpature | 12 | Cap. 5 |
| ✂️ IDC | 2 | Cap. 6 |
| 〰️ Saldatura US | 2 | Cap. 7 |
| 🔗 Splice | 9 | Cap. 8 |
| 🔲 Connettorizzazione | 5 | Cap. 9 |
| 🧊 Stampaggio | 5 | Cap. 10 |
| 📐 Misure | 1 | Cap. 11 |
| 🧼 Pulizia | 1 | Cap. 4.2 |

---

## ⚠️ Importante: come leggere i contenuti

I **codici di sezione**, i **numeri di pagina**, le **classi** e i **titoli** sono **estratti
direttamente dall'indice del manuale che hai caricato**. Sono affidabili e ti portano sempre
al punto giusto del manuale stampato.

I **contenuti dei campi "accettabile" e "difetto"** sono **indicativi**: descrivono i principi
generali dello standard ma **non riproducono i criteri quantitativi precisi** (percentuali
esatte di trefoli danneggiati, dimensioni, tolleranze, classi specifiche per ogni voce).
Per quelli, **consultare sempre la pagina indicata** del manuale stampato.

In altre parole: l'app ti aiuta a **trovare velocemente la pagina e a ricordare i concetti chiave**,
ma il manuale resta la fonte di riferimento per le decisioni di accettazione.

---

## 📲 Come installare sull'iPhone

### Opzione consigliata — **Netlify Drop** (gratis, 30 secondi)
1. Vai su <https://app.netlify.com/drop>
2. Trascina la cartella `ipc-app` intera nel riquadro
3. Netlify ti dà un URL HTTPS tipo `https://random-name-12345.netlify.app`
4. Sul tuo iPhone apri quell'URL in **Safari**
5. Tocca il pulsante **Condividi** (quadrato con freccia ↑) in basso
6. Scorri e tocca **"Aggiungi a Home"**
7. Conferma con **Aggiungi**

A questo punto sulla home dell'iPhone compare l'icona "IPC Guide" e si apre come app
vera (a tutto schermo, senza barra Safari).

### Alternative
- **GitHub Pages**: carica i file in un repo, Settings → Pages → Branch `main` → Save
- **Vercel**: <https://vercel.com> → drag&drop → URL HTTPS

---

## 🧭 Come si usa

### Ricerca da tastiera
Scrivi nel campo in alto. Funziona con:
- Codici sezione: `5.1.5`, `4.8.6`, `9.2`
- Parole chiave italiane o inglesi: `crimp`, `birdcaging`, `solder cup`, `splice`, `strain relief`
- Tag o concetti: `classe 3`, `automotive`, `MIL-DTL`, `ferrule`

### Ricerca vocale 🎤
Tocca il microfono in alto. iOS chiederà l'autorizzazione la prima volta.
Detta in italiano: *"trefoli rotti"* → l'app cerca automaticamente.

### Scansione da foto 📷
Tocca il pulsante fotocamera:
- **Scatta** → apre la fotocamera posteriore
- **Carica** → scegli una foto dalla libreria

L'app esegue OCR (Tesseract.js, italiano + inglese) sul testo nell'immagine,
riconosce eventuali codici IPC e propone una ricerca.

Casi d'uso:
- Foto di un'etichetta del cablaggio con codice sezione
- Foto di una pagina del manuale → estrae le keyword
- Foto di un appunto scritto a mano → estrae le parole

### Risultati
Tocca una card per espanderla. Vedrai:
- **📖 Riferimento manuale**: sezione + pagina + classi applicabili
- **✓ Condizioni accettabili** (verde)
- **✗ Difetti / Non conformità** (rosso)
- **ℹ Note operative** (blu)

---

## 🔧 Come aggiungere o correggere criteri

Tutti i dati sono in **`data.js`** — un file di testo che puoi aprire con qualsiasi
editor. Aggiungi nuovi criteri copiando uno dei blocchi esistenti:

```javascript
{
  id: 999,                          // numero univoco
  codice: "5.1.5",                  // codice sezione del manuale
  titolo: "Titolo breve",
  categoria: "Crimpature",          // raggruppamento
  classe: [1, 2, 3],                // classi IPC applicabili
  pagina: "5-13",                   // formato "capitolo-pagina"
  sezione: "5.1.5 Conductor Brush", // riferimento esteso
  tags: ["parola1", "parola2"],     // termini di ricerca aggiuntivi
  accettabile: [
    "Prima condizione accettabile",
    "Seconda condizione..."
  ],
  difetto: [
    "Primo difetto",
    "Secondo difetto..."
  ],
  note: "Note operative facoltative"
}
```

Dopo aver modificato `data.js`, **ricarica l'app sul telefono** (chiudila dal multitasking
e riaprila). Se hai pubblicato su Netlify/Vercel, ricarica la cartella aggiornata.

---

## 📦 Contenuto del pacchetto

```
ipc-app/
├── index.html       ← interfaccia + logica (HTML/CSS/JS in un file)
├── data.js          ← database dei 64 criteri (questo lo modifichi tu)
├── manifest.json    ← configurazione PWA (nome, icone, colori)
├── sw.js            ← service worker per uso offline
├── icon-192.png     ← icona schermata home iPhone
└── icon-512.png     ← icona ad alta risoluzione
```

Tutti i file sono statici: niente backend, niente database, niente account.

---

## 🔐 Privacy e limiti tecnici

- **Niente cloud**: tutto resta sul telefono. Le foto per OCR non vengono inviate da
  nessuna parte — Tesseract.js gira interamente nel browser.
- **Riconoscimento vocale**: usa il sistema iOS, può richiedere connessione ad Apple per
  la trascrizione.
- **Tesseract.js**: alla prima esecuzione scarica ~3 MB di dati linguistici (ita+eng).
  Dopo viene messa in cache dal service worker e funziona offline.
- **iOS Safari**: ricerca vocale richiede iOS ≥ 14.5. Fotocamera richiede HTTPS
  (l'installazione locale via `file://` non basta — serve Netlify/Vercel).

---

## 🐛 Problemi comuni

| Problema | Soluzione |
|---|---|
| "Aggiungi a Home" non compare | Devi usare Safari, non Chrome. URL HTTPS obbligatorio. |
| Microfono non funziona | Impostazioni iOS → Safari → Microfono → Consenti. |
| Fotocamera non si apre | Serve HTTPS. Pubblica su Netlify e riprova. |
| OCR lento la prima volta | Sta scaricando i dati linguistici (~3 MB). Dalla seconda è veloce. |
| L'app non si aggiorna | Chiudi dal multitasking e riapri. O Safari → Cancella cronologia. |

---

## 🚀 Prossimi step possibili

1. **Affinare i contenuti** dei criteri con i dettagli quantitativi del tuo manuale
   (percentuali, classi specifiche, tolleranze esatte)
2. **Aggiungere checklist guidate** per tipologia di assemblaggio
3. **Aggiungere foto allegate** ai criteri (es. esempi di crimp buoni/cattivi)
4. **Esportare report di ispezione** dalla app come PDF o email

Fammi sapere quando vuoi procedere con uno di questi.
