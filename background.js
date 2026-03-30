chrome.runtime.onInstalled.addListener(() => {
  console.log("Estensione PDF Text Editor installata!");
});

chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  if (message.action === "openEditor") {
    chrome.windows.create({
      url: "editor.html",
      type: "popup",
      width: 1024,
      height: 768
    });
    sendResponse({ status: "Editor aperto" });
  }
});
