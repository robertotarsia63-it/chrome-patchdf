document.getElementById('openEditor').addEventListener('click', () => {
  console.log("📤 Bottone 'Apri Editor' cliccato!");

  const fileInput = document.getElementById('pdfFile');
  const file = fileInput.files[0];
  if (file) {
    const reader = new FileReader();
    reader.onload = function () {
      localStorage.setItem('pdfData', reader.result);
      window.open(chrome.runtime.getURL('editor.html'), '_blank');
    };
    reader.readAsDataURL(file);
  } else {
    console.warn("⚠️ Nessun file selezionato.");
  }
});

