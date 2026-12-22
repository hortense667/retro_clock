chrome.action.onClicked.addListener(async () => {
  const url = chrome.runtime.getURL('index.html');
  const pages = chrome.runtime.getContexts
    ? await chrome.runtime.getContexts({contextTypes:['TAB'],documentUrls:[url]})
    : await chrome.tabs.query({});
  const page = pages.find(p => p.documentUrl===url || p.url===url);
  if(page){
    try{
      await chrome.tabs.update(page.tabId ?? page.id,{active:true});
      await chrome.windows.update(page.windowId,{focused:true});
      return;
    }catch(e){ /* The tab may already be closed. */ }
  }
  await chrome.tabs.create({url});
});
