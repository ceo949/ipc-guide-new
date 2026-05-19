// Database delle procedure IPC/WHMA-A-620E
// "Requirements and Acceptance for Cable and Wire Harness Assemblies" — Ottobre 2022
//
// Struttura ricavata dall'indice REALE del manuale dell'utente.
// I numeri di pagina e i codici di sezione corrispondono al manuale stampato
// (formato "capitolo-pagina", es. 5-13 = capitolo 5, pagina 13).
//
// IMPORTANTE: i contenuti dei campi "accettabile" e "difetto" sono indicativi e
// basati sulla conoscenza generale dello standard IPC/WHMA-A-620. Per i criteri
// quantitativi precisi (percentuali, tolleranze, classi) consultare SEMPRE la
// pagina indicata del manuale stampato. Le tre classi IPC sono:
//   Classe 1 = General Electronic Products
//   Classe 2 = Dedicated Service Electronic Products
//   Classe 3 = High Performance / Harsh Environment Products

window.IPC_DATABASE = [
  // ==================== CAPITOLO 1 - GENERAL ====================
  { id: 101, codice: "1.1", titolo: "Scope (Campo di applicazione)", categoria: "Generale", classe: [1,2,3], pagina: "1-1", sezione: "1.1 Scope",
    tags: ["scope", "campo applicazione", "ambito", "wire harness", "cable"],
    accettabile: ["Standard applicabile ad assemblaggi di cavi e cablaggi (wire harness)", "Copre lavorazioni, ispezione e accettabilità"],
    difetto: ["Applicazione fuori dal campo dichiarato dal contratto"],
    note: "L'edizione E (ottobre 2022) sostituisce le edizioni precedenti A→D." },

  { id: 102, codice: "1.3", titolo: "Classification (Classi di prodotto)", categoria: "Generale", classe: [1,2,3], pagina: "1-1", sezione: "1.3 Classification",
    tags: ["classe", "class 1", "class 2", "class 3", "classificazione", "ambiente"],
    accettabile: ["Classe 1: General Electronic Products (prodotti elettronici generici)", "Classe 2: Dedicated Service Electronic Products (servizio dedicato, alta affidabilità auspicata ma non critica)", "Classe 3: High Performance Electronic Products (prestazioni elevate, missione critica, ambienti severi)"],
    difetto: ["Classe non dichiarata nei documenti di progetto"],
    note: "La classe va sempre dichiarata sul disegno o nei documenti contrattuali." },

  { id: 103, codice: "1.5.1.1", titolo: "Acceptable (Definizione di accettabile)", categoria: "Generale", classe: [1,2,3], pagina: "1-2", sezione: "1.5.1.1 Acceptable",
    tags: ["accettabile", "acceptable", "ispezione", "criteri"],
    accettabile: ["Caratteristica che soddisfa i requisiti della classe di destinazione"], difetto: [],
    note: "Una condizione 'Acceptable' non necessariamente è perfetta, ma soddisfa lo standard." },

  { id: 104, codice: "1.5.1.2", titolo: "Defect (Definizione di difetto)", categoria: "Generale", classe: [1,2,3], pagina: "1-2", sezione: "1.5.1.2 Defect",
    tags: ["defect", "difetto", "non conforme", "scarto"], accettabile: [],
    difetto: ["Una condizione di 'Defect' richiede rework, repair o scarto", "Mai accettabile per la classe di destinazione"],
    note: "La sezione 1.5.1.2.1 definisce la 'Disposition' del difetto (rework/repair/scrap)." },

  { id: 105, codice: "1.5.1.3", titolo: "Process Indicator", categoria: "Generale", classe: [1,2,3], pagina: "1-2", sezione: "1.5.1.3 Process Indicator",
    tags: ["process indicator", "spia processo", "indicatore", "trend"],
    accettabile: ["Condizione accettabile per la classe ma che indica una deriva del processo", "Va monitorata per azioni preventive (SPC)"],
    difetto: ["Trend ripetuto di Process Indicator senza azione correttiva"],
    note: "I Process Indicator sono spie da segnalare al controllo processo, non scarti." },

  { id: 106, codice: "1.12.2.2", titolo: "Magnification Aids (Ingrandimento ispezione)", categoria: "Generale", classe: [1,2,3], pagina: "1-5", sezione: "1.12.2.2 Magnification Aids",
    tags: ["ingrandimento", "magnification", "lente", "microscopio"],
    accettabile: ["Classe 1: ispezione tipicamente a vista naturale", "Classe 2: ingrandimento ~4x raccomandato per ispezione dettagliata", "Classe 3: ingrandimento ~10x per ispezione dettagliata; verifica a ~4x"],
    difetto: ["Uso di strumenti non calibrati o non idonei"],
    note: "L'ingrandimento di verifica è generalmente inferiore a quello di ispezione. Vedi tabella sezione 1.12.2.2 per i valori esatti." },

  { id: 107, codice: "1.14", titolo: "ESD Protection (Protezione scariche elettrostatiche)", categoria: "Generale", classe: [1,2,3], pagina: "1-6", sezione: "1.14 Electrostatic Discharge (ESD) Protection",
    tags: ["esd", "scarica elettrostatica", "protezione", "bracciale", "tappetino"],
    accettabile: ["Programma ESD attivo conforme ANSI/ESD S20.20", "Postazioni ESD verificate e documentate", "Materiali ESD-safe per componenti sensibili"],
    difetto: ["Manipolazione componenti sensibili senza protezione ESD", "Bracciale o tappetino non funzionanti/non collegati"],
    note: "Per cablaggi con componenti elettronici sensibili la protezione ESD è obbligatoria." },

  { id: 108, codice: "1.18", titolo: "Rework / Repair (Rilavorazione e riparazione)", categoria: "Generale", classe: [1,2,3], pagina: "1-7", sezione: "1.18 Rework/Repair",
    tags: ["rework", "repair", "rilavorazione", "riparazione", "pulizia post"],
    accettabile: ["Rework: ripristino della conformità senza alterare il design", "Repair: ripristino funzionale con possibile deviazione dal design (richiede approvazione)", "Pulizia post-rework/repair documentata"],
    difetto: ["Repair non autorizzata dal cliente", "Riparazione che compromette affidabilità classe 3"],
    note: "Repair richiede sempre approvazione contrattuale (deviation/waiver)." },

  // ==================== CAPITOLO 3 - WIRES ====================
  { id: 301, codice: "3.1", titolo: "Stripping (Spelatura) — Generale", categoria: "Conduttori", classe: [1,2,3], pagina: "3-1", sezione: "3.1 Stripping",
    tags: ["stripping", "spelatura", "isolante", "conduttore", "lunghezza"],
    accettabile: ["Isolante rimosso pulitamente, senza danneggiare i trefoli", "Lunghezza di stripping conforme al disegno o al pull test del processo", "Nessun residuo di isolante sul conduttore"],
    difetto: ["Trefoli tagliati, nicked o assottigliati durante la spelatura", "Lunghezza di stripping fuori tolleranza", "Residui di isolante che impediscono buona terminazione"],
    note: "Lo stripping può essere termico, meccanico o laser. Verificare regolazione utensile." },

  { id: 302, codice: "3.2", titolo: "Strand Damage and End Cuts (Danno ai trefoli)", categoria: "Conduttori", classe: [1,2,3], pagina: "3-2", sezione: "3.2 Strand Damage and End Cuts",
    tags: ["trefoli", "strand", "nick", "danno", "tagli", "end cut"],
    accettabile: ["Classe 1: piccoli nick/graffi tollerati (consultare tabella sezione 3.2)", "Classe 2: limiti più stretti su numero trefoli danneggiati", "Classe 3: limiti molto stretti; trefoli intatti per AWG critici"],
    difetto: ["Numero di trefoli tagliati superiore a quanto previsto per la classe", "Riduzione sezione conduttiva oltre i limiti", "Trefoli mancanti"],
    note: "I criteri quantitativi dipendono da AWG e classe. Tabelle dettagliate al cap. 3.2." },

  { id: 303, codice: "3.3", titolo: "Conductor Deformation / Birdcaging", categoria: "Conduttori", classe: [1,2,3], pagina: "3-4", sezione: "3.3 Conductor Deformation/Birdcaging",
    tags: ["birdcaging", "deformazione", "gabbia", "trefoli aperti", "conduttore"],
    accettabile: ["Trefoli compatti, paralleli, leggera apertura tollerata", "Birdcaging entro limiti definiti dal disegno"],
    difetto: ["Birdcaging eccessivo: trefoli divaricati a 'gabbia'", "Conduttore non più inseribile nel terminale/contatto previsto", "Aumento del diametro oltre il diametro del conduttore originale + tolleranza"],
    note: "Causa tipica: stripping con utensile non regolato o operazione di untwisting eccessiva." },

  { id: 304, codice: "3.4", titolo: "Twisting of Wires (Twistatura)", categoria: "Conduttori", classe: [1,2,3], pagina: "3-6", sezione: "3.4 Twisting of Wires",
    tags: ["twist", "twistatura", "passo", "lay length", "coppia attorcigliata"],
    accettabile: ["Passo di twistatura conforme al disegno o al riferimento del cavo", "Twistatura uniforme su tutta la lunghezza", "Estremità non untwisted oltre il limite ammesso"],
    difetto: ["Passo irregolare o assente nella zona di untwisting", "Untwisting eccessivo che compromette EMI/integrità del segnale"],
    note: "Critico per cavi twisted-pair (es. bus dati, RS-485). Vedi anche 3.3 per birdcaging." },

  { id: 305, codice: "3.5", titolo: "Insulation Damage — Stripping", categoria: "Conduttori", classe: [1,2,3], pagina: "3-7", sezione: "3.5 Insulation Damage - Stripping",
    tags: ["isolante", "insulation", "danno", "bruciatura", "fusione"],
    accettabile: ["Isolante integro adiacente alla zona di stripping", "Piccole tracce di pressione utensile tollerate se non espongono il conduttore"],
    difetto: ["Isolante bruciato (stripping termico mal calibrato)", "Isolante fessurato o tagliato circonferenzialmente", "Esposizione del conduttore oltre l'area di stripping"],
    note: "Stripping termico → controllare temperatura lama. Stripping meccanico → verificare gauge." },

  // ==================== CAPITOLO 4 - SOLDERED TERMINATIONS ====================
  { id: 401, codice: "4.1.1.1", titolo: "Solder (Lega saldante)", categoria: "Saldature", classe: [1,2,3], pagina: "4-1", sezione: "4.1.1.1 Solder",
    tags: ["lega", "solder", "SAC305", "SnPb", "stagno piombo", "lead-free"],
    accettabile: ["Lega conforme a J-STD-006 e al contratto", "Lega documentata e tracciabile", "Composizione SnPb o lead-free coerente con il processo"],
    difetto: ["Uso di leghe non specificate o miste senza autorizzazione", "Mancanza tracciabilità della lega"],
    note: "Vedi 4.1.1.1.1 per il mantenimento della purezza della lega (Solder Purity Maintenance)." },

  { id: 402, codice: "4.1.1.4", titolo: "Solderability (Saldabilità)", categoria: "Saldature", classe: [1,2,3], pagina: "4-4", sezione: "4.1.1.4 Solderability",
    tags: ["solderability", "saldabilità", "wetting", "dewetting", "non-wetting"],
    accettabile: ["Wetting completo della superficie da saldare", "Angolo di contatto basso e profilo concavo del fillet"],
    difetto: ["Non-wetting: la lega non aderisce alla superficie", "Dewetting: la lega aderisce poi si ritira lasciando aree scoperte", "Ossidazione visibile della superficie da saldare"],
    note: "Verificare shelf-life dei componenti. Storage in atmosfera controllata per >12 mesi." },

  { id: 403, codice: "4.1.2", titolo: "Gold Removal (Rimozione dell'oro)", categoria: "Saldature", classe: [2,3], pagina: "4-4", sezione: "4.1.2 Gold Removal",
    tags: ["oro", "gold", "embrittlement", "fragilizzazione", "double tinning"],
    accettabile: ["Classe 2/3: oro rimosso da terminali per pre-tinning", "Tecnica del 'double tinning' o 'dynamic solder pot'"],
    difetto: ["Saldatura su superfici dorate senza rimozione preliminare (classe 2 e 3)", "Concentrazione di oro nella giunzione > 3% (causa fragilizzazione)"],
    note: "L'oro >3% in massa nella saldatura crea gold-tin intermetallics fragili. Critico per classe 3." },

  { id: 404, codice: "4.2.2.2", titolo: "Flux Residue (Residui di flussante)", categoria: "Pulizia", classe: [1,2,3], pagina: "4-6", sezione: "4.2.2.2 Flux Residue",
    tags: ["flussante residuo", "flux residue", "alone", "biancastro", "cristalli"],
    accettabile: ["Cleaning Required: nessun residuo visibile se richiesta pulizia", "No-Clean Process: residui ammessi se compatibili con processo dichiarato"],
    difetto: ["Residui visibili dopo processo di pulizia richiesto", "Residui attivi che possono corrodere conduttori", "Residui che interferiscono con coating successivo"],
    note: "Test di contaminazione ionica secondo IPC-TM-650 2.3.25 per classe 3." },

  { id: 405, codice: "4.3", titolo: "Solder Connection — Caratteristiche generali", categoria: "Saldature", classe: [1,2,3], pagina: "4-7", sezione: "4.3 Solder Connection",
    tags: ["giunzione", "saldatura", "wetting", "fillet", "concavo"],
    accettabile: ["Wetting completo su tutte le superfici da saldare", "Profilo del fillet liscio, concavo o piatto", "Aspetto lucido (SnPb) o satinato (SAC305 lead-free)", "Contorni della saldatura ben definiti"],
    difetto: ["Profilo convesso indica saldatura eccessiva o non wetting", "Aspetto granuloso o disturbato (cold joint)", "Esposizione di metallo base"],
    note: "La sezione 4.3.2 elenca tutte le anomalie di saldatura." },

  { id: 406, codice: "4.4", titolo: "Wire/Lead Preparation — Tinning", categoria: "Saldature", classe: [1,2,3], pagina: "4-11", sezione: "4.4 Wire/Lead Preparation, Tinning",
    tags: ["tinning", "pre-stagnatura", "lead", "filo", "wicking", "risalita"],
    accettabile: ["Pre-stagnatura uniforme su tutta la lunghezza prevista", "Wicking (risalita lega) entro limite massimo definito dal disegno", "Trefoli ancora visibili sotto la lega sottile"],
    difetto: ["Wicking oltre il limite (riduce flessibilità del cavo)", "Pre-stagnatura eccessiva (gocce, sbavature)", "Trefoli completamente nascosti dalla lega (rischio rotture)"],
    note: "Il pre-tinning è generalmente raccomandato ma le quantità sono critiche." },

  { id: 407, codice: "4.5.1", titolo: "Wire Insulation Clearance (Distanza isolante-saldatura)", categoria: "Saldature", classe: [1,2,3], pagina: "4-13", sezione: "4.5.1 Clearance",
    tags: ["isolante", "clearance", "distanza", "gap", "terminale"],
    accettabile: ["Isolante separato dalla giunzione di saldatura", "Distanza visibile fra terminazione e isolante (no clearance = no inspection)", "Tipicamente 1× diametro filo o conforme al disegno"],
    difetto: ["Isolante a contatto con la zona di saldatura (rischio degrado termico)", "Distanza eccessiva (conduttore esposto su lunghezza eccessiva → rischio cortocircuito)"],
    note: "Trade-off: troppo poco = no ispezione; troppo = conduttore esposto." },

  { id: 408, codice: "4.5.2", titolo: "Postsolder Damage (Danno isolante post-saldatura)", categoria: "Saldature", classe: [1,2,3], pagina: "4-15", sezione: "4.5.2 Postsolder Damage",
    tags: ["isolante", "danno", "post saldatura", "bruciato", "fuso"],
    accettabile: ["Isolante integro dopo l'operazione di saldatura"],
    difetto: ["Isolante fuso, bruciato, scolorito dalla saldatura", "Distorsione termica permanente dell'isolante"],
    note: "Causa: tempo di saldatura eccessivo o saldatore troppo caldo." },

  { id: 409, codice: "4.6", titolo: "Insulation Sleeving (Manicotti di isolamento)", categoria: "Saldature", classe: [1,2,3], pagina: "4-16", sezione: "4.6 Insulation Sleeving",
    tags: ["sleeving", "manicotto", "termorestringente", "heat shrink", "isolante"],
    accettabile: ["Sleeve copre la giunzione e i conduttori esposti", "Restringimento uniforme senza bolle o buchi", "Sovrapposizione con isolante del filo conforme al disegno"],
    difetto: ["Sleeve non completamente restretto", "Bolle, fori, bruciature nel materiale", "Posizione errata (giunzione non coperta)"],
    note: "Per ambienti severi usare sleeve con adesivo interno (dual-wall)." },

  { id: 410, codice: "4.8.1", titolo: "Terminali Turret e Straight Pin", categoria: "Terminali", classe: [1,2,3], pagina: "4-22", sezione: "4.8.1 Turrets and Straight Pins",
    tags: ["turret", "straight pin", "terminale", "torretta", "wrap"],
    accettabile: ["Filo avvolto 180°-270° intorno al post", "Fili sovrapposti senza incrocio", "Saldatura riempie l'avvolgimento"],
    difetto: ["Avvolgimento < 180° (insufficiente)", "Avvolgimento > 360° (eccessivo)", "Fili che si toccano fra loro creando potenziale corto", "Saldatura non riempie l'avvolgimento"],
    note: "Classico terminale a torretta usato in elettronica avionica." },

  { id: 411, codice: "4.8.2", titolo: "Terminali Bifurcated", categoria: "Terminali", classe: [1,2,3], pagina: "4-25", sezione: "4.8.2 Bifurcated",
    tags: ["bifurcated", "biforcato", "terminale", "side route", "bottom route"],
    accettabile: ["Side Route: filo dal lato, avvolgimento 180°-270°", "Bottom/Top Route: filo dal basso/alto, contatto entrambi i posti", "Staked/Constrained: filo bloccato meccanicamente prima della saldatura", "Saldatura riempie lo spazio tra i due posti"],
    difetto: ["Filo non in contatto con entrambi i posti (bottom/top route)", "Avvolgimento insufficiente (side route)", "Saldatura discontinua o vuoti"],
    note: "Terminale a due posti (bifurcato). Tre modalità di routing del filo." },

  { id: 412, codice: "4.8.3", titolo: "Terminali Slotted (Fessurati)", categoria: "Terminali", classe: [1,2,3], pagina: "4-32", sezione: "4.8.3 Slotted",
    tags: ["slotted", "fessura", "fessurato", "terminale"],
    accettabile: ["Filo posizionato nella fessura del terminale", "Saldatura riempie completamente la fessura", "Filo visibile sotto la saldatura"],
    difetto: ["Filo fuori dalla fessura", "Riempimento incompleto di lega", "Filo sollevato sopra il bordo del terminale"],
    note: "Tipologia usata in commutatori e relé." },

  { id: 413, codice: "4.8.4", titolo: "Terminali Pierced/Perforated/Punched (Forati)", categoria: "Terminali", classe: [1,2,3], pagina: "4-34", sezione: "4.8.4 Pierced/Perforated/Punched",
    tags: ["pierced", "perforated", "punched", "forato", "occhiello"],
    accettabile: ["Filo passa attraverso il foro", "Filo ripiegato secondo il disegno (opzionale)", "Saldatura riempie il foro e bagna il filo"],
    difetto: ["Filo non passa attraverso il foro", "Saldatura insufficiente nel foro", "Wetting incompleto"],
    note: "Terminali con foro/occhiello/perforazione per passaggio filo." },

  { id: 414, codice: "4.8.5", titolo: "Terminali Hook (a uncino)", categoria: "Terminali", classe: [1,2,3], pagina: "4-37", sezione: "4.8.5 Hook",
    tags: ["hook", "uncino", "gancio", "terminale"],
    accettabile: ["Filo agganciato all'uncino con almeno 180° di avvolgimento", "Filo in contatto con il terminale per tutto l'avvolgimento", "Saldatura riempie l'avvolgimento"],
    difetto: ["Avvolgimento insufficiente", "Filo non in contatto con l'uncino", "Saldatura discontinua"],
    note: "Comune in transformer winding e componenti audio." },

  { id: 415, codice: "4.8.6", titolo: "Terminali Cup (a coppa) / Solder Cup", categoria: "Terminali", classe: [1,2,3], pagina: "4-40", sezione: "4.8.6 Cup",
    tags: ["solder cup", "cup", "coppa", "connettore", "circolare"],
    accettabile: ["Filo inserito a fondo nella coppa", "Coppa riempita di lega senza vuoti visibili", "Wetting visibile fra filo, lega e coppa", "Possibile piccolo menisco concavo all'imboccatura"],
    difetto: ["Filo non inserito a fondo (gap visibile)", "Coppa parzialmente vuota", "Lega che fuoriesce sulla parte esterna della coppa", "Wicking eccessivo sul filo prima della coppa"],
    note: "Classico di connettori cilindrici (es. MIL-DTL-38999, Cannon)." },

  // ==================== CAPITOLO 5 - CRIMP TERMINATIONS ====================
  { id: 501, codice: "5.1", titolo: "Crimp stampato a barile aperto (Open Barrel)", categoria: "Crimpature", classe: [1,2,3], pagina: "5-3", sezione: "5.1 Stamped and Formed - Open Barrel",
    tags: ["crimp", "crimpatura", "open barrel", "stampato", "B-crimp", "F-crimp"],
    accettabile: ["Forma B o F del crimp regolare e simmetrica", "Conduttore e isolante crimpati in zone separate (insulation support + conductor crimp)", "Nessuna fessura sul barrel dopo la crimpatura"],
    difetto: ["Crimp asimmetrico o storto", "Barrel rotto o fessurato", "Conduttore parzialmente fuori dal crimp"],
    note: "Lo standard 5.1 contiene 7 sottosezioni dettagliate (5.1.1-5.1.7) per ciascun aspetto." },

  { id: 502, codice: "5.1.1", titolo: "Insulation Support (Supporto isolante)", categoria: "Crimpature", classe: [1,2,3], pagina: "5-4", sezione: "5.1.1 Insulation Support",
    tags: ["insulation support", "supporto isolante", "insulation grip"],
    accettabile: ["Isolante trattenuto dal supporto senza schiacciamento eccessivo", "Isolante non lacerato", "Inspection Window visibile fra isolante e crimp conduttore"],
    difetto: ["Isolante schiacciato fino al conduttore", "Isolante non trattenuto (slitta sotto trazione)", "Isolante lacerato dal supporto"],
    note: "L'inspection window permette di verificare visivamente la posizione corretta del conduttore." },

  { id: 503, codice: "5.1.2", titolo: "Insulation Clearance (no insulation support)", categoria: "Crimpature", classe: [1,2,3], pagina: "5-8", sezione: "5.1.2 Insulation Clearance if No Support Crimp",
    tags: ["clearance", "no support", "isolante", "distanza"],
    accettabile: ["Quando manca insulation support: piccola distanza fra fine isolante e crimp conduttore", "Tipicamente 0.1-1 mm"],
    difetto: ["Isolante intrappolato nel crimp conduttore", "Distanza eccessiva (conduttore esposto)"],
    note: "Su terminali senza insulation support la distanza è critica." },

  { id: 504, codice: "5.1.3", titolo: "Conductor Crimp (Crimp del conduttore)", categoria: "Crimpature", classe: [1,2,3], pagina: "5-9", sezione: "5.1.3 Conductor Crimp",
    tags: ["conductor crimp", "crimp conduttore", "altezza", "crimp height"],
    accettabile: ["Conductor crimp con altezza/larghezza conforme alle specifiche utensile", "Crimp simmetrico, lembi del barrel in contatto al centro", "Tutti i trefoli compresi nel crimp"],
    difetto: ["Crimp sotto o sovra-pressione (altezza fuori tolleranza)", "Lembi non in contatto", "Trefoli esclusi dal crimp"],
    note: "Pull test e crimp height sono i controlli quotidiani." },

  { id: 505, codice: "5.1.4", titolo: "Crimp Bellmouth (Imboccatura crimp)", categoria: "Crimpature", classe: [1,2,3], pagina: "5-11", sezione: "5.1.4 Crimp Bellmouth",
    tags: ["bellmouth", "imboccatura", "campana", "transizione"],
    accettabile: ["Bellmouth presente sul lato di ingresso del conduttore", "Diametro/svasatura uniforme", "Senza spigoli vivi che possano tagliare i trefoli sotto vibrazione"],
    difetto: ["Bellmouth assente (rischio taglio dei trefoli per concentrazione stress)", "Bellmouth solo su un lato del crimp", "Bellmouth eccessivo che riduce zona di crimping efficace"],
    note: "Lato opposto al bellmouth: tipicamente nessuno svaso (lato carrier)." },

  { id: 506, codice: "5.1.5", titolo: "Conductor Brush (Brush conduttore)", categoria: "Crimpature", classe: [1,2,3], pagina: "5-13", sezione: "5.1.5 Conductor Brush",
    tags: ["brush", "trefoli", "sporgenza", "estremità"],
    accettabile: ["Brush dei trefoli visibile oltre il crimp (lato opposto a inserzione)", "Lunghezza brush tipicamente 0.5-2× diametro conduttore", "Trefoli ben confinati, non divaricati"],
    difetto: ["Brush assente (trefoli flush o ritirati nel crimp)", "Brush troppo lungo (rischio corto verso terminali adiacenti)", "Trefoli divaricati o piegati indietro"],
    note: "Il brush conferma che tutti i trefoli arrivano fino alla fine del crimp." },

  { id: 507, codice: "5.1.6", titolo: "Carrier Cutoff Tab", categoria: "Crimpature", classe: [1,2,3], pagina: "5-15", sezione: "5.1.6 Carrier Cutoff Tab",
    tags: ["carrier", "cutoff", "tab", "linguetta", "reel"],
    accettabile: ["Tab di taglio breve, non superiore al limite definito", "Taglio pulito senza bave taglienti"],
    difetto: ["Tab eccessivamente lungo (rischio interferenza meccanica)", "Bave taglienti dopo il taglio", "Tab piegato in modo da causare cortocircuiti"],
    note: "Residuo del carrier di laminazione del terminale." },

  { id: 508, codice: "5.1.7", titolo: "Individual Wire Seal (Guarnizione filo)", categoria: "Crimpature", classe: [1,2,3], pagina: "5-16", sezione: "5.1.7 Individual Wire Seal",
    tags: ["seal", "guarnizione", "tenuta", "ip", "automotive"],
    accettabile: ["Seal correttamente posizionato sull'isolante del filo", "Compresso uniformemente dal terminale", "Senza tagli o estrusioni eccessive"],
    difetto: ["Seal mancante o disallineato", "Seal lacerato o estruso oltre il limite", "Seal compresso in modo asimmetrico (perdita tenuta IP)"],
    note: "Critico per connettori sealed (IP67/IP68). Comuni in automotive." },

  { id: 509, codice: "5.2", titolo: "Crimp stampato a barile chiuso (Closed Barrel)", categoria: "Crimpature", classe: [1,2,3], pagina: "5-18", sezione: "5.2 Stamped and Formed - Closed Barrel",
    tags: ["closed barrel", "barrel chiuso", "tubolare", "preisolato"],
    accettabile: ["Crimp ottagonale o esagonale simmetrico", "Bellmouth presente", "Conductor crimp con altezza corretta", "Insulation support presente se previsto"],
    difetto: ["Barrel rotto o fessurato", "Crimp asimmetrico (forma a 'banana')", "Conduttore non visibile attraverso eventuale finestra di ispezione"],
    note: "Esempi: terminali ad anello, a forchetta, faston preisolati." },

  { id: 510, codice: "5.3", titolo: "Machined Contacts (Contatti torniti MIL/aerospace)", categoria: "Crimpature", classe: [1,2,3], pagina: "5-24", sezione: "5.3 Machined Contacts",
    tags: ["machined", "tornito", "milspec", "mil-dtl-38999", "circolare"],
    accettabile: ["Insulation Clearance corretta", "Conductor inserito a fondo nel barrel", "Crimping conforme a specifiche utensile (numero impressioni)", "CMA buildup adeguato"],
    difetto: ["Conductor non inserito a fondo (visibile in inspection hole)", "Crimp impressioni < numero richiesto (tipicamente 4 o 8 indents)", "Posizionamento errato del crimp sull'asse"],
    note: "Contatti macchina-utensile usati in connettori militari/aerospaziali. CMA = Circular Mil Area." },

  { id: 511, codice: "5.3.5", titolo: "CMA Buildup (Stratificazione fili nel contatto)", categoria: "Crimpature", classe: [1,2,3], pagina: "5-31", sezione: "5.3.5 CMA Buildup",
    tags: ["cma", "circular mil area", "buildup", "multipli", "fili"],
    accettabile: ["Numero fili e sezione totale entro CMA del contatto", "Fili distribuiti uniformemente nel barrel", "Tutti i trefoli compresi"],
    difetto: ["Sezione totale fili > CMA contatto", "Sezione totale fili << CMA (crimp insufficiente)", "Fili non distribuiti uniformemente"],
    note: "Tabelle CMA in manuali costruttore contatti (Amphenol, Souriau, ITT Cannon)." },

  { id: 512, codice: "5.4", titolo: "Termination Ferrule Crimp (Puntalino/Boccola)", categoria: "Crimpature", classe: [1,2,3], pagina: "5-33", sezione: "5.4 Termination Ferrule Crimp",
    tags: ["ferrule", "boccola", "puntalino", "preisolato"],
    accettabile: ["Boccola crimpata con utensile dedicato (esagonale o quadrata)", "Trefoli compresi nella boccola fino al fondo", "Isolante boccola integro"],
    difetto: ["Trefoli che escono dal lato anteriore della boccola", "Boccola schiacciata in modo asimmetrico", "Crimp inadeguato (slittamento sotto trazione)"],
    note: "Ferrule = puntalino per fili flessibili in morsettiere e PLC. Mai usare pinza universale!" },

  // ==================== CAPITOLO 6 - IDC ====================
  { id: 601, codice: "6.1", titolo: "IDC Mass Termination — Cavo flat (piattina)", categoria: "IDC", classe: [1,2,3], pagina: "6-2", sezione: "6.1 Mass Termination, Flat Cable",
    tags: ["idc", "insulation displacement", "flat cable", "piattina", "ribbon"],
    accettabile: ["End cutting pulito", "Notching corretto se previsto", "Ground plane removed se richiesto", "Connector position conforme", "Skew e lateral position entro tolleranza", "Retention adeguata"],
    difetto: ["Conduttori non penetrati dalle lame IDC", "Connector skew (sghembo) oltre il limite", "Cavo non completamente inserito", "Strain relief assente"],
    note: "Tipico per cavi ribbon (es. 26 vie, 40 vie). Sezioni 6.1.1-6.1.6 dettagliano ogni aspetto." },

  { id: 602, codice: "6.2", titolo: "IDC Discrete Wire Termination", categoria: "IDC", classe: [1,2,3], pagina: "6-10", sezione: "6.2 Discrete Wire Termination",
    tags: ["idc", "discrete wire", "morsettiera", "wago", "scotchlok"],
    accettabile: ["Posizione filo corretta nella fessura IDC", "Overhang/extension entro limite", "Insulation crimp adeguato", "Nessun danno nell'area di connessione"],
    difetto: ["Conduttore non in contatto con le lame IDC", "Isolante intrappolato nel contatto IDC", "Filo troppo sottile o troppo grosso per il range IDC"],
    note: "Sezioni 6.2.6-6.2.10 dettagliano: End, Pass-through, Wiremount, Sub-D, Modulari RJ." },

  // ==================== CAPITOLO 7 - ULTRASONIC WELDING ====================
  { id: 701, codice: "7.1", titolo: "Ultrasonic Welding — Insulation Clearance", categoria: "Saldatura US", classe: [1,2,3], pagina: "7-1", sezione: "7.1 Insulation Clearance",
    tags: ["ultrasonic", "saldatura ultrasuoni", "weld", "clearance"],
    accettabile: ["Isolante separato dalla zona di saldatura", "Distanza visibile fra isolante e nugget", "Trefoli prima del nugget non danneggiati"],
    difetto: ["Isolante a contatto con la zona saldata", "Isolante intrappolato nel nugget"],
    note: "Saldatura a ultrasuoni: tecnica solid-state senza lega. Comune in automotive (massa, bus 12V)." },

  { id: 702, codice: "7.2", titolo: "Ultrasonic Welding — Weld Nugget", categoria: "Saldatura US", classe: [1,2,3], pagina: "7-3", sezione: "7.2 Weld Nugget",
    tags: ["nugget", "saldatura", "ultrasonic", "compatto"],
    accettabile: ["Nugget compatto, dimensioni conformi al disegno", "Trefoli fusi insieme metallurgicamente", "Forma a 'mattoncino' regolare"],
    difetto: ["Nugget poroso o con vuoti", "Trefoli non saldati (cold weld)", "Nugget di dimensioni fuori tolleranza", "Crepe visibili"],
    note: "I parametri di saldatura (energia, ampiezza, pressione) sono critici. Pull test periodico obbligatorio." },

  // ==================== CAPITOLO 8 - SPLICES ====================
  { id: 801, codice: "8.1.1", titolo: "Splice Soldered — Mesh", categoria: "Splice", classe: [1,2,3], pagina: "8-2", sezione: "8.1.1 Mesh",
    tags: ["splice", "mesh", "intrecciato", "giunzione"],
    accettabile: ["Trefoli dei conduttori intrecciati a forma di rete", "Saldatura riempie l'intreccio senza vuoti", "Wetting completo"],
    difetto: ["Intreccio insufficiente (pochi giri)", "Saldatura discontinua", "Trefoli aperti dopo la saldatura"],
    note: "Tecnica robusta ma laboriosa, usata in aerospaziale." },

  { id: 802, codice: "8.1.2", titolo: "Splice Soldered — Wrap", categoria: "Splice", classe: [1,2,3], pagina: "8-3", sezione: "8.1.2 Wrap",
    tags: ["splice", "wrap", "avvolto", "giunzione"],
    accettabile: ["Trefoli di un conduttore avvolti attorno all'altro", "Avvolgimento di almeno 3 giri completi (tipico)", "Saldatura completa"],
    difetto: ["Numero di giri insufficiente", "Avvolgimento lasco", "Saldatura insufficiente"], note: "" },

  { id: 803, codice: "8.1.3", titolo: "Splice Soldered — Hook", categoria: "Splice", classe: [1,2,3], pagina: "8-4", sezione: "8.1.3 Hook",
    tags: ["splice", "hook", "uncino", "gancio"],
    accettabile: ["Trefoli piegati a uncino e agganciati fra loro", "Saldatura riempie l'uncino"],
    difetto: ["Uncini non agganciati", "Saldatura incompleta"], note: "" },

  { id: 804, codice: "8.1.4", titolo: "Splice Soldered — Lap (Sovrapposizione)", categoria: "Splice", classe: [1,2,3], pagina: "8-5", sezione: "8.1.4 Lap",
    tags: ["splice", "lap", "sovrapposizione", "parallelo"],
    accettabile: ["Conduttori sovrapposti su lunghezza definita", "Saldatura uniforme su tutta la sovrapposizione", "Anche con 2 o più conduttori (8.1.4.1)", "Eventuale insulation opening (window) entro limite (8.1.4.2)"],
    difetto: ["Sovrapposizione insufficiente", "Saldatura discontinua", "Window troppo ampia (rischio meccanico)"],
    note: "Tecnica più semplice. Adatta a multi-conductor splice." },

  { id: 805, codice: "8.1.5", titolo: "Heat Shrinkable Solder Devices (Solder Sleeve)", categoria: "Splice", classe: [1,2,3], pagina: "8-8", sezione: "8.1.5 Heat Shrinkable Solder Devices",
    tags: ["solder sleeve", "raychem", "termorestringente", "preforma"],
    accettabile: ["Preforma di lega fusa completamente", "Anello di colore (indicatore termico) cambiato", "Tubo termorestringente uniformemente ridotto", "Wetting visibile attraverso il tubo trasparente"],
    difetto: ["Preforma non fusa (riscaldamento insufficiente)", "Lega fusa ma indicatore non attivato", "Tubo bruciato o non ridotto", "Wetting incompleto visibile"],
    note: "Esempi: Raychem SolderSleeve, TE D-150. Riscaldamento con pistola ad aria calda calibrata." },

  { id: 806, codice: "8.2.1", titolo: "Crimped Splice — Barrel", categoria: "Splice", classe: [1,2,3], pagina: "8-10", sezione: "8.2.1 Barrel",
    tags: ["splice", "crimp", "barrel", "manicotto"],
    accettabile: ["Conduttori inseriti fino al fondo del barrel", "Crimp simmetrico e uniforme", "Insulation opening (window) entro limite"],
    difetto: ["Conduttore non inserito completamente", "Crimp deformato", "Window eccessiva"],
    note: "Splice cilindrico crimpato. Comune in automotive." },

  { id: 807, codice: "8.2.4", titolo: "Wire In-Line Junction Devices (Jiffy Junctions)", categoria: "Splice", classe: [1,2,3], pagina: "8-18", sezione: "8.2.4 Wire In-Line Junction Devices",
    tags: ["jiffy", "in-line", "junction", "scotchlok", "3M"],
    accettabile: ["Lame IDC penetrate completamente nell'isolante", "Conduttori non danneggiati", "Coperchio chiuso correttamente", "Gel/grasso (se sigillato) presente"],
    difetto: ["Coperchio non chiuso a fondo", "Conduttori non in posizione", "Gel fuoriuscito o assente"],
    note: "Es: Scotchlok 3M, terminali rapidi per riparazioni automotive." },

  { id: 808, codice: "8.3", titolo: "Ultrasonic Weld Splices", categoria: "Splice", classe: [1,2,3], pagina: "8-19", sezione: "8.3 Ultrasonic Weld Splices",
    tags: ["splice", "ultrasonic", "us weld"],
    accettabile: ["Nugget compatto, dimensioni conformi", "Trefoli fusi metallurgicamente", "Forma a 'mattoncino' regolare"],
    difetto: ["Cold weld (trefoli non saldati)", "Nugget poroso", "Crepe"],
    note: "Vedi anche cap. 7 per saldatura US su singolo conduttore." },

  { id: 809, codice: "8.4", titolo: "Sleeving Over Splices", categoria: "Splice", classe: [1,2,3], pagina: "8-20", sezione: "8.4 Sleeving Over Splices",
    tags: ["sleeve", "manicotto", "splice", "isolamento"],
    accettabile: ["Sleeve copre completamente la giunzione", "Sovrapposizione su isolante conforme", "Restringimento uniforme"],
    difetto: ["Sleeve troppo corto", "Restringimento parziale", "Bolle/buchi"],
    note: "Per ambienti severi: sleeve dual-wall con adesivo interno." },

  // ==================== CAPITOLO 9 - CONNECTORIZATION ====================
  { id: 901, codice: "9.1", titolo: "Hardware Mounting (Montaggio hardware connettore)", categoria: "Connettorizzazione", classe: [1,2,3], pagina: "9-1", sezione: "9.1 Hardware Mounting",
    tags: ["hardware", "montaggio", "jackpost", "jackscrew", "retaining clip"],
    accettabile: ["Jackpost: altezza conforme (9.1.1)", "Jackscrew: protrusione corretta (9.1.2)", "Retaining clip installati correttamente (9.1.3)", "Connettore allineato all'asse (9.1.4)"],
    difetto: ["Jackscrew troppo lunghi (interferenza con cavi)", "Retaining clip mancanti o non agganciati", "Connettore disallineato"],
    note: "Critico per connettori multipin (Sub-D, MIL-DTL-38999)." },

  { id: 902, codice: "9.2", titolo: "Strain Relief (Sollievo trazione)", categoria: "Connettorizzazione", classe: [1,2,3], pagina: "9-5", sezione: "9.2 Strain Relief",
    tags: ["strain relief", "scarico trazione", "clamp", "wire dress"],
    accettabile: ["Clamp fit corretto: isolante esterno del cavo trattenuto, conduttori non sotto stress", "Wire dress: cavi accompagnati senza piegature brusche", "Straight approach o side approach come da disegno"],
    difetto: ["Clamp che taglia o lacera la guaina esterna", "Strain relief assente o non funzionante (trazione trasmessa ai contatti)", "Cavi sotto tensione meccanica permanente"],
    note: "Test di pull strength per verifica. Limiti tipicamente in tabella secondo AWG." },

  { id: 903, codice: "9.3", titolo: "Sleeving and Boots", categoria: "Connettorizzazione", classe: [1,2,3], pagina: "9-9", sezione: "9.3 Sleeving and Boots",
    tags: ["boot", "sleeve", "back shell", "cuffia", "ambiente"],
    accettabile: ["Posizione corretta del boot", "Bonding con il connettore conforme: adesione o crimp esterno"],
    difetto: ["Boot disassiato o spostato", "Adesione insufficiente (gap visibile fra boot e connettore)", "Bonding crimp che danneggia connettore"],
    note: "I boot riducono ingresso di umidità e proteggono meccanicamente la backshell." },

  { id: 904, codice: "9.4", titolo: "Connector Damage (Danno al connettore)", categoria: "Connettorizzazione", classe: [1,2,3], pagina: "9-13", sezione: "9.4 Connector Damage",
    tags: ["connettore", "danno", "graffio", "deformazione", "hard face", "soft face"],
    accettabile: ["Piccoli graffi tollerati su superfici non critiche", "Hard face: mating surface metallica, limiti su graffi/dent", "Soft face: rear seal area, limiti su tagli/estrusioni del materiale elastomerico", "Contacts: contatti non deformati, non ossidati"],
    difetto: ["Crepe visibili nel guscio", "Mating surface deformata che compromette accoppiamento", "Seal danneggiato (perdita IP)", "Contatti piegati, scoloriti, ossidati"],
    note: "Hard face = parte metallica del connettore; Soft face = guarnizione/gel di tenuta." },

  { id: 905, codice: "9.5", titolo: "Installazione contatti e sealing plugs", categoria: "Connettorizzazione", classe: [1,2,3], pagina: "9-17", sezione: "9.5 Installation of Contacts and Sealing Plugs",
    tags: ["contact", "contatto", "sealing plug", "tappo", "inserimento", "click"],
    accettabile: ["Contatto inserito fino a sentire il click di ritenzione", "Tutti i fori senza contatto chiusi con sealing plug", "Verifica retention con apposito tool"],
    difetto: ["Contatto non in posizione finale (può uscire all'accoppiamento)", "Sealing plug mancante (perdita tenuta IP)", "Sealing plug di dimensione errata"],
    note: "Tool di inserimento dedicato per ogni famiglia contatti (es. M81969 per MIL-DTL-38999)." },

  // ==================== CAPITOLO 10 - OVER-MOLDING / POTTING ====================
  { id: 1001, codice: "10.1.1", titolo: "Over-Molding — Mold Fill (Riempimento stampo)", categoria: "Stampaggio", classe: [1,2,3], pagina: "10-2", sezione: "10.1.1 Mold Fill",
    tags: ["overmolding", "stampaggio", "mold fill", "inner", "outer", "riempimento"],
    accettabile: ["Inner fill: primo stampaggio completo intorno alle terminazioni", "Outer fill: stampaggio esterno completo", "Allineamento inner/outer entro tolleranza", "Aderenza al cavo conforme", "Cracks/flow lines/knit lines assenti o minimi", "Color conforme alla specifica"],
    difetto: ["Vuoti interni visibili (sezionando o trasparenti)", "Cricche o linee di flusso/saldatura prominenti", "Disallineamento inner/outer eccessivo", "Colore non conforme"],
    note: "Comune in cavi automotive, USB, jack audio. Material tipici: PVC, TPE, TPU." },

  { id: 1002, codice: "10.1.2", titolo: "Over-Molding — Blow Through", categoria: "Stampaggio", classe: [1,2,3], pagina: "10-15", sezione: "10.1.2 Blow Through",
    tags: ["blow through", "bava", "soffiatura", "overmolding"],
    accettabile: ["Nessuna soffiatura del materiale verso aree non destinate (es. dentro il connettore)"],
    difetto: ["Materiale plastico entrato nei contatti del connettore", "Bave interne (richiede pulizia o scarto)"],
    note: "Causa: pressione di iniezione troppo alta o stampo non perfettamente chiuso." },

  { id: 1003, codice: "10.1.4", titolo: "Over-Molding — Flashing (Bava)", categoria: "Stampaggio", classe: [1,2,3], pagina: "10-19", sezione: "10.1.4 Flashing",
    tags: ["flash", "bava", "flashing", "linea separazione"],
    accettabile: ["Bava lungo linee di separazione stampo entro tolleranza dimensionale", "Bava non interferisce con accoppiamento connettore"],
    difetto: ["Bava eccessiva che richiede rimozione", "Bava nell'area di mating del connettore"],
    note: "Causa: stampo usurato o forza di chiusura insufficiente." },

  { id: 1004, codice: "10.1.5", titolo: "Over-Molding — Danno isolante/guaina", categoria: "Stampaggio", classe: [1,2,3], pagina: "10-21", sezione: "10.1.5 Wire Insulation, Jacket or Sleeving Damage",
    tags: ["danno", "isolante", "guaina", "calore", "overmolding"],
    accettabile: ["Isolante e guaina integri sotto la zona di overmolding", "Nessuna deformazione termica visibile"],
    difetto: ["Guaina fusa o deformata dal calore di iniezione", "Isolante interno danneggiato", "Cavo schiacciato dallo stampo"],
    note: "Verificare profilo termico dello stampaggio e compatibilità materiali." },

  { id: 1005, codice: "10.2", titolo: "Potting (Resinatura termoset)", categoria: "Stampaggio", classe: [1,2,3], pagina: "10-23", sezione: "10.2 Potting (Thermoset Molding)",
    tags: ["potting", "resina", "termoset", "epossidica", "poliuretanica"],
    accettabile: ["Filling: resina riempie completamente la cavità senza vuoti", "Fit to wire/cable: aderenza al cavo senza gap", "Curing: polimerizzazione completa"],
    difetto: ["Vuoti o bolle nella resina (rischio in pressione/vuoto)", "Gap fra resina e cavo (ingresso umidità)", "Resina non polimerizzata (appiccicosa o molle)"],
    note: "Tipico in connettori subacquei, militari. Resine: epossidiche (rigide), poliuretaniche (semi-rigide)." },

  // ==================== CAPITOLO 11 - MEASURING ====================
  { id: 1101, codice: "11.0", titolo: "Measuring Cable Assemblies and Wires", categoria: "Misure", classe: [1,2,3], pagina: "11-1", sezione: "11.0 Measuring Cable Assemblies and Wires",
    tags: ["misura", "lunghezza", "tolleranza", "dimensionale", "calibro"],
    accettabile: ["Misure lunghezze conformi al disegno", "Tolleranze rispettate sui breakout, sui legacci, sulle posizioni connettori", "Strumenti di misura calibrati"],
    difetto: ["Lunghezza cavo fuori tolleranza", "Breakout in posizione errata", "Misure effettuate con strumenti scaduti di calibrazione"],
    note: "Fixtures di misura (form board) raccomandati per cablaggi complessi." }
];

// Mappa categoria → emoji per UI
window.IPC_CATEGORIE = {
  "Generale": "📋",
  "Conduttori": "🔌",
  "Saldature": "🔥",
  "Terminali": "⚓",
  "Crimpature": "🗜️",
  "IDC": "✂️",
  "Saldatura US": "〰️",
  "Splice": "🔗",
  "Connettorizzazione": "🔲",
  "Stampaggio": "🧊",
  "Misure": "📐",
  "Pulizia": "🧼"
};
