chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "abrir-com-selecao",
    title: "Router{1088}",
    contexts: ["selection"]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "abrir-com-selecao") {
    const textoSelecionado = encodeURIComponent(info.selectionText);
    const url = `http://${textoSelecionado}:1088`;
    chrome.tabs.create({ url });
  }
});
