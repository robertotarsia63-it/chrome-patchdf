# Chrome-PatchDF  
Estensione Chrome che permette di applicare patch testuali sopra un PDF per correggere rapidamente piccole parti del documento prima della stampa.  
Le modifiche sono **solo visive**: il contenuto originale del PDF non viene alterato.

---

## ✨ Funzionalità principali

- Caricamento di un PDF direttamente dal popup dell’estensione  
- Possibilità di aggiungere “patch” bianche che coprono il testo originale  
- Inserimento di testo correttivo sopra la patch  
- Spostamento e ridimensionamento delle patch  
- Esportazione del PDF modificato per la **sola stampa**  
- Tutte le operazioni avvengono **in locale**, senza upload verso server esterni

---

## ⚠️ Limitazioni tecniche

Chrome-PatchDF **non modifica realmente il contenuto del PDF**.  
Le patch sono elementi grafici sovrapposti, utili per:

- correggere una data  
- sistemare un nome  
- modificare un numero  
- fare piccole correzioni al volo  

Non è adatto per:

- inviare documenti digitali come se fossero originali  
- apportare modifiche ufficiali o legalmente valide  
- manipolare documenti certificati o firmati digitalmente  

---

## 🛑 Disclaimer legale

Questo progetto è fornito **esclusivamente a scopo didattico e dimostrativo**.

L’autore **non si assume alcuna responsabilità** per:

- l’uso improprio dell’estensione  
- eventuali danni, perdite o conseguenze derivanti dall’utilizzo  
- modifiche a documenti che richiedono validità legale o ufficiale  

Utilizzando l’estensione, l’utente dichiara di aver compreso che:

- le modifiche sono solo visive  
- il PDF originale non viene realmente alterato  
- il documento risultante non deve essere utilizzato come documento ufficiale o autentico  

---

## 📦 Struttura del progetto

chrome-patchdf/
├── libs/
│    ├── pdf.mjs
│    ├── pdf.worker.mjs
│    └── pdf-lib.min.js
├── background.js
├── editor.html
├── editor.js
├── popup.html
├── popup.js
├── icon.png
├── manifest.json
└── README.md


---

## 🔧 Installazione (modalità sviluppatore)

1. Apri **chrome://extensions/**
2. Attiva **Modalità sviluppatore**
3. Clicca **Carica estensione non pacchettizzata**
4. Seleziona la cartella del progetto

---

## 🧩 Manifest

L’estensione utilizza **Manifest V3** con service worker e risorse locali.  
Non richiede permessi speciali oltre a:

- `storage`  
- `activeTab`  

---

## 📝 Licenza MIT (estesa per garantire la libertà del codice)

Questo software è distribuito sotto licenza MIT.

Chiunque è libero di utilizzare, copiare, modificare e distribuire questo software, anche per scopi commerciali, a condizione che venga mantenuta la presente nota di copyright.

Per garantire che il progetto rimanga libero e accessibile, qualsiasi modifica, miglioramento o aggiornamento realizzato da terzi deve essere distribuito nuovamente sotto licenza MIT, rendendo disponibili alla comunità le versioni derivate.

### Testo della licenza MIT:

Copyright (c) 2026 RT Lab - Roberto Tarsia

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.

---

## 🧪 RT Lab  
Progetto open source sviluppato da **RT Lab – Roberto Tarsia**  
Per contatti: **roberto.tarsia63@gmail.com**

