// i18n from content.js (simplified for popup)
const i18n = {
  en: {
    popup: {
      title: "LinkedInsight",
      desc: "Open settings to configure model, language and behavior.",
      button: "⚙ Open Options",
    },
  },
  tr: {
    popup: {
      title: "LinkedInsight",
      desc: "Model, dil ve davranışı ayarlamak için ayarları açın.",
      button: "⚙ Ayarları Aç",
    },
  },
};

function detectBrowserLang() {
  const lang = navigator.language || navigator.userLanguage;
  return lang && lang.startsWith("tr") ? "tr" : "en";
}

function applyTranslations(lang) {
  const dict = i18n[lang] || i18n.en;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    const keys = key.split(".");
    let value = dict;
    for (const k of keys) {
      value = value && value[k];
    }
    if (value) {
      el.innerHTML = value;
    }
  });
}

const openOptions = document.getElementById("openOptions");

openOptions.addEventListener("click", () => {
  chrome.runtime.openOptionsPage();
});

// Apply translations on load
chrome.storage.sync.get(["uiLang"], (res) => {
  if (chrome.runtime.lastError) {
    console.warn("Storage error:", chrome.runtime.lastError);
    return;
  }
  const lang = res.uiLang || detectBrowserLang();
  applyTranslations(lang);
});
