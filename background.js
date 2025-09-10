// background.js

async function translateText(text, targetLang = "de") {
    try {
      const base =
        "https://translate.googleapis.com/translate_a/single?client=gtx&dt=t&sl=en&tl=" +
        encodeURIComponent(targetLang) +
        "&q=" +
        encodeURIComponent(text);
      const res = await fetch(base);
      if (!res.ok) throw new Error("bad");
      const data = await res.json();
      return data[0].map(seg => seg[0]).join("");
    } catch {
      try {
        const url =
          "https://api.mymemory.translated.net/get?q=" +
          encodeURIComponent(text) +
          "&langpair=en|" +
          encodeURIComponent(targetLang);
        const r2 = await fetch(url);
        const d2 = await r2.json();
        return d2.responseData.translatedText;
      } catch {
        return null;
      }
    }
  }
  
  chrome.runtime.onMessage.addListener((msg, sender, sendResponse) => {
    if (msg.type === "translate-inline") {
      translateText(msg.text, "de").then(translated => {
        sendResponse({ translated });
      });
      return true; // async
    }
  });
  