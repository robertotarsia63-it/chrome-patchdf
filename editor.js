import * as pdfjsLib from './libs/pdf.mjs';
const { PDFDocument, rgb, StandardFonts } = PDFLib;

pdfjsLib.GlobalWorkerOptions.workerSrc = './libs/pdf.worker.mjs';

const canvas = document.getElementById('pdfCanvas');
const context = canvas.getContext('2d');
const textarea = document.getElementById('textEdit');
const applyBtn = document.getElementById('applyChanges');
const saveBtn = document.getElementById('saveFinal');
const prevBtn = document.getElementById('prevPage');
const nextBtn = document.getElementById('nextPage');
const pageIndicator = document.getElementById('pageIndicator');

let pdfjsDoc = null;
let totalPages = 1;
let currentPageIndex = 0;
let currentPage = null;
let currentViewport = null;
let selectedItem = null;
let selectedTransform = null;
let clickX = 100;
let clickY = 400;

let workingPdfData = localStorage.getItem('pdfData_temp') || localStorage.getItem('pdfData');

// 🔄 Rendering della pagina
function renderPage(pageNumber) {
  context.clearRect(0, 0, canvas.width, canvas.height);
  selectedItem = null;
  selectedTransform = null;

  pdfjsDoc.getPage(pageNumber + 1).then(page => {
    currentPage = page;
    const viewport = page.getViewport({ scale: 1.0 });
    currentViewport = viewport;

    canvas.width = viewport.width;
    canvas.height = viewport.height;

    page.render({ canvasContext: context, viewport });

    page.getTextContent().then(textContent => {
      canvas.onclick = function (e) {
        const rect = canvas.getBoundingClientRect();
        const xClick = e.clientX - rect.left;
        const yClick = canvas.height - (e.clientY - rect.top);
        clickX = xClick;
        clickY = yClick;
        selectedItem = null;
        selectedTransform = null;

        for (const item of textContent.items) {
          const tx = pdfjsLib.Util.transform(viewport.transform, item.transform);
          const itemX = tx[4];
          const itemY = canvas.height - tx[5];
          const itemW = item.width;
          const itemH = item.height || 16;

          if (
            xClick >= itemX &&
            xClick <= itemX + itemW &&
            yClick >= itemY &&
            yClick <= itemY + itemH
          ) {
            selectedItem = item;
            selectedTransform = tx;
            textarea.value = item.str;
            textarea.placeholder = "Modifica il testo selezionato";

            return;
          }
        }

        textarea.value = "";
        textarea.placeholder = `Testo da inserire a x=${xClick}, y=${yClick}`;
      };
    });

    pageIndicator.textContent = `Pagina ${currentPageIndex + 1} di ${totalPages}`;
  });
}

// ⏳ Caricamento iniziale del PDF
const byteArray = base64ToUint8Array(workingPdfData);
pdfjsLib.getDocument({ data: byteArray }).promise.then(doc => {
  pdfjsDoc = doc;
  totalPages = doc.numPages;
  renderPage(currentPageIndex);
});

// 📝 Applica la modifica e aggiorna visivamente la pagina corrente
applyBtn.addEventListener('click', async () => {
  const text = textarea.value || 'Testo modificato';
  const byteArray = base64ToUint8Array(workingPdfData);
  const pdfDoc = await PDFDocument.load(byteArray);
  const page = pdfDoc.getPages()[currentPageIndex];
  const font = await pdfDoc.embedFont(StandardFonts.Helvetica);

  if (selectedItem && selectedTransform && currentViewport) {
    const widthPdf = selectedItem.width;
    const heightPdf = selectedItem.height || 12;
    const xPdf = selectedTransform[4];
    const yPdf = currentViewport.viewBox[3] - selectedTransform[5];

    page.drawRectangle({
      x: xPdf - 1,
      y: yPdf - 2,
      width: widthPdf + 2,
      height: heightPdf + 4,
      color: rgb(1, 1, 1)
    });

    page.drawText(text, {
      x: xPdf,
      y: yPdf,
      size: heightPdf,
      font,
      color: rgb(0, 0, 0)
    });
  } else {
    page.drawText(text, {
      x: clickX,
      y: clickY,
      size: 12,
      font,
      color: rgb(0, 0, 0)
    });
  }

  const modifiedPdf = await pdfDoc.save();
  const base64Temp = 'data:application/pdf;base64,' + arrayBufferToBase64(modifiedPdf);
  workingPdfData = base64Temp;
  localStorage.setItem('pdfData_temp', base64Temp);

  // ✅ Ricarica da file aggiornato e visualizza stessa pagina
  const newByteArray = base64ToUint8Array(workingPdfData);
  pdfjsLib.getDocument({ data: newByteArray }).promise.then(newDoc => {
    pdfjsDoc = newDoc;
    totalPages = newDoc.numPages;
    renderPage(currentPageIndex);
  });
});

// 💾 Salva file modificato
saveBtn.addEventListener('click', () => {
  const byteArray = base64ToUint8Array(workingPdfData);
  const blob = new Blob([byteArray], { type: 'application/pdf' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'modificato.pdf';
  link.click();
});

// ⬅️ Pagina precedente
prevBtn.addEventListener('click', () => {
  if (currentPageIndex > 0) {
    currentPageIndex--;
    renderPage(currentPageIndex);
  }
});

// ➡️ Pagina successiva
nextBtn.addEventListener('click', () => {
  if (currentPageIndex < totalPages - 1) {
    currentPageIndex++;
    renderPage(currentPageIndex);
  }
});

// 🧹 Rimuove il file temporaneo alla chiusura
window.addEventListener('beforeunload', () => {
  localStorage.removeItem('pdfData_temp');
});

// 🧩 Utility
function base64ToUint8Array(base64) {
  const raw = atob(base64.split(',')[1]);
  const array = new Uint8Array(raw.length);
  for (let i = 0; i < raw.length; i++) array[i] = raw.charCodeAt(i);
  return array;
}

function arrayBufferToBase64(buffer) {
  let binary = '';
  const bytes = new Uint8Array(buffer);
  for (let b of bytes) binary += String.fromCharCode(b);
  return btoa(binary);
}
