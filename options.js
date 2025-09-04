function detectBrowserLang() {
  const lang = navigator.language || navigator.userLanguage;
  return lang && lang.startsWith("tr") ? "tr" : "en";
}

// Safeguard: skip chrome.* calls if extension context is invalidated
function isExtensionAlive() {
  try {
    return (
      typeof chrome !== "undefined" &&
      chrome.runtime &&
      // chrome.runtime.id is undefined when the extension context is gone
      !!chrome.runtime.id
    );
  } catch (_) {
    return false;
  }
}

// i18n for options (merkezileştirilmiş, content.js ile aynı)
const i18n = {
  en: {
    generate: "✨ Generate Comment",
    generating: "⏳ Generating…",
    added: "✅ Inserted (you can edit)",
    copied: "📋 Copied — Paste (Cmd/Ctrl+V)",
    error: "❗ Failed — Try Again",
    noKey: "OpenAI API Key is missing. Set it in Options.",
    styleLabel: {
      Professional: "Formal, clear, respectful.",
      Friendly: "Warm, approachable, kind.",
      ThoughtLeader: "Visionary, insight-driven, framing.",
      Socratic: "Concise, question-driven.",
      Brief: "Max 1-2 sentences, direct.",
    },
    wheel: {
      stance: "Stance",
      tone: "Tone",
      style: "Style",
      hintDrag: "Drag to choose…",
      hintCancel: "Press Esc to cancel",
      apply: "Generate",
      cancel: "Cancel",
      labels: {
        Positive: "👍 Positive",
        Neutral: "⚖️ Neutral",
        Constructive: "🔧 Constructive",
        Critical: "⚠️ Critical",
        Questioning: "❓ Questioning",
        Appreciative: "🙏 Appreciative",
        Supportive: "🤝 Supportive",
        Analytical: "🔍 Analytical",
        Enthusiastic: "🎉 Enthusiastic",
        Skeptical: "🤔 Skeptical",
        Curious: "🧐 Curious",
        Empathetic: "❤️ Empathetic",
        Playful: "🎭 Playful",
        Respectful: "🤲 Respectful",
        Direct: "🎯 Direct",
        Professional: "💼 Professional",
        Friendly: "😊 Friendly",
        ThoughtLeader: "🧠 Thought Leader",
        Socratic: "💭 Socratic",
        Brief: "📝 Brief",
        Storytelling: "📖 Storytelling",
        DataDriven: "📊 Data-driven",
        Actionable: "⚡ Actionable",
        Contrarian: "🔄 Contrarian",
      },
      descriptions: {
        Positive: "Express positive sentiment",
        Neutral: "Maintain balanced, objective tone",
        Constructive: "Provide helpful feedback",
        Critical: "Point out issues or flaws",
        Questioning: "Ask questions to engage",
        Appreciative: "Show appreciation",
        Supportive: "Offer support and encouragement",
        Analytical: "Provide in-depth analysis",
        Enthusiastic: "Show excitement and energy",
        Skeptical: "Express doubt or caution",
        Curious: "Show interest and inquiry",
        Empathetic: "Demonstrate understanding",
        Playful: "Use light-hearted tone",
        Respectful: "Show respect and courtesy",
        Direct: "Be straightforward",
        Professional: "Maintain professional demeanor",
        Friendly: "Be warm and approachable",
        ThoughtLeader: "Offer visionary insights",
        Socratic: "Use questioning method",
        Brief: "Keep it concise",
        Storytelling: "Use narrative style",
        DataDriven: "Base on data and facts",
        Actionable: "Provide practical advice",
        Contrarian: "Challenge common views",
      },
    },
    popup: {
      title: "LinkedIn Auto Commenter",
      desc: "Open settings to configure model, language and behavior.",
      button: "Open Options",
    },
    options: {
      general: "General",
      uiLang: "UI Language",
      openaiModel: "OpenAI Model",
      modelDesc: "Mini models are ideal for speed/cost.",
      openaiKey: "OpenAI API Key",
      keyDesc: "Saved in chrome.storage.sync. Do not share your key.",
      show: "Show",
      hide: "Hide",
      generationDefaults: "Generation Defaults",
      defaultStyle: "Default Style",
      defaultStance: "Default Stance",
      none: "None",
      positive: "Positive",
      neutral: "Neutral",
      constructive: "Constructive",
      critical: "Critical",
      questioning: "Questioning",
      appreciative: "Appreciative",
      defaultTones: "Default Tones (Multi)",
      multiDesc: "You can select multiple tones (Cmd/Ctrl for multi-select).",
      extraTone: "Extra Tone (optional)",
      extraDesc: "Free text: industry, context, persona etc.",
      limitsBehavior: "Limits & Behavior",
      maxLines: "Max Lines",
      maxLinesDesc: "Limit comment line count (line breaks kept).",
      maxEmojis: "Max Emojis",
      maxEmojisDesc: "0 = no emoji, >0 = max emojis.",
      actions: {
        reset: "Reset Defaults",
        save: "Save",
        saved: "Saved",
        savedDesc: "Saved",
        saveFailed: "Save Failed",
      },
      security:
        "Security: Your API key is stored by Chrome and is only sent to OpenAI's API from your browser. Avoid reusing it elsewhere; revoke if exposed.",
      about: "About",
      aboutDesc:
        "<div style='text-align: center; margin-bottom: 20px;'><img src='icons/icon128.png' alt='LinkedInsight Logo' style='width: 64px; height: 64px; border-radius: 12px; box-shadow: 0 4px 12px rgba(10, 102, 194, 0.3);'></div><p style='font-size: 16px; font-weight: 600; color: #0a66c2; margin-bottom: 12px;'>🚀 LinkedInsight v0.2.x</p><p style='margin-bottom: 16px; line-height: 1.6;'>An intelligent LinkedIn comment assistant that helps you craft meaningful, context-aware responses using AI. Write better comments, engage authentically, and boost your professional presence.</p><div style='background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%); padding: 16px; border-radius: 12px; margin: 16px 0; border-left: 4px solid #0a66c2;'><h4 style='margin: 0 0 12px 0; color: #0a66c2; font-size: 14px;'>✨ Key Features</h4><ul style='margin: 0; padding-left: 20px; line-height: 1.6;'><li><strong>🌐 Multilingual Support:</strong> Automatically detects and matches post languages</li><li><strong>🎭 Customizable Styles:</strong> Professional, Friendly, Thought Leader, and more</li><li><strong>🎯 Smart AI Generation:</strong> Powered by OpenAI GPT models</li><li><strong>⚡ Real-time Processing:</strong> Instant comment generation in your browser</li><li><strong>🔒 Privacy First:</strong> Your data stays local, API keys secured</li></ul></div><div style='display: flex; align-items: center; gap: 12px; margin: 20px 0;'><div style='flex: 1;'><h4 style='margin: 0 0 8px 0; color: #0a66c2; font-size: 14px;'>👨‍💻 Developer</h4><p style='margin: 0; font-size: 14px; color: #666;'>Okan Serkan Erkan</p><p style='margin: 4px 0 0 0; font-size: 12px; color: #888;'>Full-stack Developer & AI Expert</p></div><div style='display: flex; gap: 8px;'><a href='https://www.linkedin.com/in/s2erkan/' target='_blank' rel='noopener noreferrer' style='display: inline-flex; align-items: center; gap: 6px; padding: 8px 12px; background: #0a66c2; color: white; text-decoration: none; border-radius: 8px; font-size: 12px; font-weight: 600; transition: all 0.3s ease;'><span>🤝</span> Connect</a><a href='https://github.com/s2erkan/linkedin-commenter' target='_blank' rel='noopener noreferrer' style='display: inline-flex; align-items: center; gap: 6px; padding: 8px 12px; background: #333; color: white; text-decoration: none; border-radius: 8px; font-size: 12px; font-weight: 600; transition: all 0.3s ease;'><span>⭐</span> Star on GitHub</a><a href='https://oserkan.dev' target='_blank' rel='noopener noreferrer' style='display: inline-flex; align-items: center; gap: 6px; padding: 8px 12px; background: #007acc; color: white; text-decoration: none; border-radius: 8px; font-size: 12px; font-weight: 600; transition: all 0.3s ease;'><span>🌐</span> Website</a></div></div><p style='margin-top: 16px; padding: 12px; background: #e8f5e8; border-radius: 8px; border-left: 4px solid #28a745; font-size: 13px; color: #2d5a2d;'>💝 <strong>Open Source & Free:</strong> This project is completely free and open-source. Feel free to contribute, suggest features, or connect for collaboration!</p>",
      title: "LinkedInsight – Settings",
      desc: "Stores your OpenAI key locally and calls OpenAI directly from your browser.",
      // Eksik çeviriler eklendi
      professional: "Professional",
      friendly: "Friendly",
      thoughtLeader: "Thought Leader",
      socratic: "Socratic",
      brief: "Brief",
      supportive: "Supportive",
      analytical: "Analytical",
      enthusiastic: "Enthusiastic",
      skeptical: "Skeptical",
      curious: "Curious",
      empathetic: "Empathetic",
      playful: "Playful",
      respectful: "Respectful",
      direct: "Direct",
      storytelling: "Storytelling",
      dataDriven: "Data-driven",
      actionable: "Actionable",
      contrarian: "Contrarian",
      extraTonePlaceholder: "(e.g., SaaS, B2B, data-driven)",
    },
  },
  tr: {
    generate: "✨ Yorum Oluştur",
    generating: "⏳ Oluşturuluyor…",
    added: "✅ Eklendi (düzenleyebilirsin)",
    copied: "📋 Kopyalandı — Yapıştır (Cmd/Ctrl+V)",
    error: "❗ Hata — Tekrar Dene",
    noKey: "OpenAI API anahtarı yok. Lütfen Ayarlar'dan girin.",
    styleLabel: {
      Professional: "Resmi, net, saygılı.",
      Friendly: "Sıcak, samimi, kibar.",
      ThoughtLeader: "Vizyoner, içgörülü, çerçeve kuran.",
      Socratic: "Kısa, soru odaklı.",
      Brief: "Maks 1-2 cümle, direkt.",
    },
    wheel: {
      stance: "Tutum",
      tone: "Ton",
      style: "Tarz",
      hintDrag: "Seçmek için sürükle…",
      hintCancel: "İptal için Esc",
      apply: "Üret",
      cancel: "İptal",
      labels: {
        Positive: "👍 Olumlu",
        Neutral: "⚖️ Dengeli",
        Constructive: "🔧 Yapıcı",
        Critical: "⚠️ Eleştirel",
        Questioning: "❓ Sorgulayıcı",
        Appreciative: "🙏 Takdir eden",
        Supportive: "🤝 Destekleyici",
        Analytical: "🔍 Analitik",
        Enthusiastic: "🎉 Hevesli",
        Skeptical: "🤔 Şüpheci",
        Curious: "🧐 Meraklı",
        Empathetic: "❤️ Empatik",
        Playful: "🎭 Eğlenceli",
        Respectful: "🤲 Saygılı",
        Direct: "🎯 Direkt",
        Professional: "💼 Profesyonel",
        Friendly: "😊 Dostça",
        ThoughtLeader: "🧠 Düşünce Lideri",
        Socratic: "💭 Sokratik",
        Brief: "📝 Kısa",
        Storytelling: "📖 Hikâye Anlatımı",
        DataDriven: "📊 Veri odaklı",
        Actionable: "⚡ Uygulanabilir",
        Contrarian: "🔄 Zıt/aykırı",
      },
      descriptions: {
        Positive: "Olumlu duygu ifade et",
        Neutral: "Dengeli, objektif tonu koru",
        Constructive: "Yardımcı geri bildirim sağla",
        Critical: "Sorunları veya kusurları belirt",
        Questioning: "Katılım için soru sor",
        Appreciative: "Takdir göster",
        Supportive: "Destek ve cesaret ver",
        Analytical: "Derinlemesine analiz sağla",
        Enthusiastic: "Heyecan ve enerji göster",
        Skeptical: "Şüphe veya dikkat ifade et",
        Curious: "İlgi ve sorgulama göster",
        Empathetic: "Anlayış göster",
        Playful: "Hafif ton kullan",
        Respectful: "Saygı ve nezaket göster",
        Direct: "Doğrudan ol",
        Professional: "Profesyonel tutum koru",
        Friendly: "Sıcak ve yaklaşılabilir ol",
        ThoughtLeader: "Vizyoner içgörüler sun",
        Socratic: "Soru yöntemini kullan",
        Brief: "Kısa tut",
        Storytelling: "Anlatı tarzı kullan",
        DataDriven: "Veri ve gerçeklere dayalı ol",
        Actionable: "Pratik tavsiye ver",
        Contrarian: "Yaygın görüşleri sorgula",
      },
    },
    popup: {
      title: "LinkedInsight",
      desc: "Model, dil ve davranışı ayarlamak için ayarları açın.",
      button: "Ayarları Aç",
    },
    options: {
      general: "Genel",
      uiLang: "Arayüz Dili",
      openaiModel: "OpenAI Modeli",
      modelDesc: "Mini modeller hız/ücret açısından idealdir.",
      openaiKey: "OpenAI API Anahtarı",
      keyDesc: "chrome.storage.sync içinde saklanır. Anahtarınızı paylaşmayın.",
      show: "Göster",
      hide: "Gizle",
      generationDefaults: "Varsayılanlar",
      defaultStyle: "Varsayılan Tarz",
      defaultStance: "Varsayılan Tutum",
      none: "Yok",
      positive: "Olumlu",
      neutral: "Dengeli",
      constructive: "Yapıcı",
      critical: "Eleştirel",
      questioning: "Sorgulayıcı",
      appreciative: "Takdir eden",
      defaultTones: "Varsayılan Tonlar (Çoklu)",
      multiDesc: "Birden fazla ton seçebilirsiniz (Cmd/Ctrl ile çoklu seçim).",
      extraTone: "Ek Ton (isteğe bağlı)",
      extraDesc: "Serbest metin: sektör, bağlam, persona vb.",
      limitsBehavior: "Kısıtlar & Davranış",
      maxLines: "Maks Satır",
      maxLinesDesc: "Yorum satır sayısını sınırla (satır sonları korunur).",
      maxEmojis: "Maks Emoji",
      maxEmojisDesc: "0 = emoji kullanma, >0 = en fazla bu kadar emoji.",
      actions: {
        reset: "Varsayılanlara Dön",
        save: "Kaydet",
        saved: "Kaydedildi",
        savedDesc: "Kaydedildi",
        saveFailed: "Kaydetme Başarısız",
      },
      security:
        "Güvenlik: API anahtarınız Chrome tarafından saklanır ve yalnızca tarayıcınızdan OpenAI API'sine gönderilir. Başka yerde yeniden kullanmayın; sızıntıda iptal edin.",
      about: "Hakkında",
      aboutDesc:
        "<div style='text-align: center; margin-bottom: 20px;'><img src='icons/icon128.png' alt='LinkedInsight Logo' style='width: 64px; height: 64px; border-radius: 12px; box-shadow: 0 4px 12px rgba(10, 102, 194, 0.3);'></div><p style='font-size: 16px; font-weight: 600; color: #0a66c2; margin-bottom: 12px;'>🚀 LinkedInsight v0.2.x</p><p style='margin-bottom: 16px; line-height: 1.6;'>LinkedIn yorum asistanı, AI kullanarak anlamlı ve bağlama uygun yanıtlar oluşturmanıza yardımcı olur. Daha iyi yorumlar yazın, samimi şekilde etkileşim kurun ve profesyonel varlığınızı güçlendirin.</p><div style='background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%); padding: 16px; border-radius: 12px; margin: 16px 0; border-left: 4px solid #0a66c2;'><h4 style='margin: 0 0 12px 0; color: #0a66c2; font-size: 14px;'>✨ Ana Özellikler</h4><ul style='margin: 0; padding-left: 20px; line-height: 1.6;'><li><strong>🌐 Çok Dilli Destek:</strong> Gönderi dillerini otomatik algılar ve eşleştirir</li><li><strong>🎭 Özelleştirilebilir Stiller:</strong> Profesyonel, Dostça, Düşünce Lideri ve daha fazlası</li><li><strong>🎯 Akıllı AI Üretimi:</strong> OpenAI GPT modelleri ile güçlendirildi</li><li><strong>⚡ Gerçek Zamanlı İşleme:</strong> Tarayıcınızda anında yorum üretimi</li><li><strong>🔒 Gizlilik Öncelikli:</strong> Verileriniz yerel kalır, API anahtarları güvende</li></ul></div><div style='display: flex; align-items: center; gap: 12px; margin: 20px 0;'><div style='flex: 1;'><h4 style='margin: 0 0 8px 0; color: #0a66c2; font-size: 14px;'>👨‍💻 Geliştirici</h4><p style='margin: 0; font-size: 14px; color: #666;'>Okan Serkan Erkan</p><p style='margin: 4px 0 0 0; font-size: 12px; color: #888;'>Full-stack Geliştirici & YZ Uzmanı</p></div><div style='display: flex; gap: 8px;'><a href='https://www.linkedin.com/in/s2erkan/' target='_blank' rel='noopener noreferrer' style='display: inline-flex; align-items: center; gap: 6px; padding: 8px 12px; background: #0a66c2; color: white; text-decoration: none; border-radius: 8px; font-size: 12px; font-weight: 600; transition: all 0.3s ease;'><span>🤝</span> Bağlan</a><a href='https://github.com/s2erkan/linkedin-commenter' target='_blank' rel='noopener noreferrer' style='display: inline-flex; align-items: center; gap: 6px; padding: 8px 12px; background: #333; color: white; text-decoration: none; border-radius: 8px; font-size: 12px; font-weight: 600; transition: all 0.3s ease;'><span>⭐</span> GitHub'da Yıldızla</a><a href='https://oserkan.dev' target='_blank' rel='noopener noreferrer' style='display: inline-flex; align-items: center; gap: 6px; padding: 8px 12px; background: #007acc; color: white; text-decoration: none; border-radius: 8px; font-size: 12px; font-weight: 600; transition: all 0.3s ease;'><span>🌐</span> Web Sitesi</a></div></div><p style='margin-top: 16px; padding: 12px; background: #e8f5e8; border-radius: 8px; border-left: 4px solid #28a745; font-size: 13px; color: #2d5a2d;'>💝 <strong>Açık Kaynak & Ücretsiz:</strong> Bu proje tamamen ücretsiz ve açık kaynaktır. Katkıda bulunmak, özellik önermek veya işbirliği için bağlantı kurmaktan çekinmeyin!</p>",
      title: "LinkedInsight – Ayarlar",
      desc: "OpenAI anahtarınız yerel olarak saklanır ve çağrılar tarayıcınızdan yapılır.",
      // Eksik çeviriler eklendi
      professional: "Profesyonel",
      friendly: "Dostça",
      thoughtLeader: "Düşünce Lideri",
      socratic: "Sokratik",
      brief: "Kısa",
      supportive: "Destekleyici",
      analytical: "Analitik",
      enthusiastic: "Hevesli",
      skeptical: "Şüpheci",
      curious: "Meraklı",
      empathetic: "Empatik",
      playful: "Eğlenceli",
      respectful: "Saygılı",
      direct: "Direkt",
      storytelling: "Hikâye Anlatımı",
      dataDriven: "Veri Odaklı",
      actionable: "Uygulanabilir",
      contrarian: "Zıt/Aykırı",
      extraTonePlaceholder: "(örneğin, SaaS, B2B, veri odaklı)",
    },
  },
};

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
  // Select option text'lerini de çevir
  document.querySelectorAll("option[data-i18n]").forEach((opt) => {
    const key = opt.getAttribute("data-i18n");
    const keys = key.split(".");
    let value = dict;
    for (const k of keys) {
      value = value && value[k];
    }
    if (value) {
      opt.textContent = value;
    }
  });
  // Placeholder'ları da çevir (dil değiştiğinde)
  const extraEl = document.getElementById("extraTone");
  if (extraEl && dict.options.extraTonePlaceholder) {
    extraEl.placeholder = dict.options.extraTonePlaceholder;
  }
}

const uiLangEl = document.getElementById("uiLang");
const keyEl = document.getElementById("openaiKey");
const toggleKeyBtn = document.getElementById("toggleKey");
const modelEl = document.getElementById("openaiModel");
const styleEl = document.getElementById("commentStyle");
const stanceEl = document.getElementById("defaultStance");
const tonesEl = document.getElementById("defaultTones");
const maxLinesEl = document.getElementById("maxLines");
const maxEmojisEl = document.getElementById("maxEmojis");
const extraEl = document.getElementById("extraTone");
const saveBtn = document.getElementById("save");
const resetBtn = document.getElementById("reset");

if (isExtensionAlive()) {
  try {
    chrome.storage.sync.get(
      [
        "uiLang",
        "openaiKey",
        "openaiModel",
        "commentStyle",
        "defaultStance",
        "defaultTones",
        "maxLines",
        "maxEmojis",
        "extraTone",
      ],
      (res) => {
        if (!isExtensionAlive()) return;
        if (chrome.runtime.lastError) {
          console.warn("Storage error:", chrome.runtime.lastError);
          return;
        }
        uiLangEl.value = res.uiLang || detectBrowserLang();
        if (res.openaiKey) keyEl.value = res.openaiKey;
        modelEl.value = res.openaiModel || "gpt-4.1-mini";
        if (res.commentStyle) styleEl.value = res.commentStyle;
        if (res.defaultStance !== undefined && stanceEl)
          stanceEl.value = res.defaultStance || "";
        if (Array.isArray(res.defaultTones) && tonesEl) {
          const values = new Set(res.defaultTones);
          Array.from(tonesEl.options).forEach(
            (opt) => (opt.selected = values.has(opt.value))
          );
        }
        if (res.maxLines && maxLinesEl) maxLinesEl.value = String(res.maxLines);
        if (res.maxEmojis !== undefined && maxEmojisEl)
          maxEmojisEl.value = String(res.maxEmojis);
        if (res.extraTone) extraEl.value = res.extraTone;
      }
    );
  } catch (e) {
    console.warn("Init storage get failed:", e);
  }
}

// Toggle key visibility
if (toggleKeyBtn) {
  toggleKeyBtn.addEventListener("click", () => {
    if (!keyEl) return;
    const isPw = keyEl.getAttribute("type") === "password";
    keyEl.setAttribute("type", isPw ? "text" : "password");
    const lang = uiLangEl.value || detectBrowserLang();
    const dict = i18n[lang] || i18n.en;
    toggleKeyBtn.textContent = isPw ? dict.options.hide : dict.options.show;
  });
}

// Reset defaults
if (resetBtn) {
  resetBtn.addEventListener("click", () => {
    if (uiLangEl) uiLangEl.value = "en";
    if (modelEl) modelEl.value = "gpt-4.1-mini";
    if (styleEl) styleEl.value = "Professional";
    if (stanceEl) stanceEl.value = "";
    if (tonesEl)
      Array.from(tonesEl.options).forEach((o) => (o.selected = false));
    if (maxLinesEl) maxLinesEl.value = "3";
    if (maxEmojisEl) maxEmojisEl.value = "1";
    if (extraEl) extraEl.value = "";
  });
}

saveBtn.addEventListener("click", () => {
  if (!isExtensionAlive()) return;
  const lang = uiLangEl.value;
  const dict = i18n[lang] || i18n.en;
  try {
    chrome.storage.sync.set(
      {
        uiLang: uiLangEl.value,
        openaiKey: keyEl.value.trim(),
        openaiModel: modelEl.value,
        commentStyle: styleEl.value,
        defaultStance: stanceEl ? stanceEl.value : "",
        defaultTones: tonesEl
          ? Array.from(tonesEl.selectedOptions).map((o) => o.value)
          : [],
        maxLines: maxLinesEl
          ? Math.max(1, parseInt(maxLinesEl.value || "3", 10))
          : 3,
        maxEmojis: maxEmojisEl
          ? Math.max(0, parseInt(maxEmojisEl.value || "1", 10))
          : 1,
        extraTone: extraEl.value.trim(),
      },
      () => {
        if (!isExtensionAlive()) return;
        if (chrome.runtime.lastError) {
          console.warn("Storage save error:", chrome.runtime.lastError);
          saveBtn.textContent = "❌ " + dict.options.actions.saveFailed;
          setTimeout(
            () => (saveBtn.textContent = dict.options.actions.save),
            1500
          );
          return;
        }
        saveBtn.textContent = "✅ " + dict.options.actions.saved;
        setTimeout(
          () => (saveBtn.textContent = dict.options.actions.save),
          1500
        );
      }
    );
  } catch (e) {
    console.warn("Storage set failed:", e);
  }
});

// Apply translations on load
if (isExtensionAlive()) {
  try {
    chrome.storage.sync.get(["uiLang"], (res) => {
      if (!isExtensionAlive()) return;
      const lang = res.uiLang || detectBrowserLang();
      applyTranslations(lang);
      // Update toggle button initial state
      if (toggleKeyBtn) {
        const dict = i18n[lang] || i18n.en;
        const isPw = keyEl.getAttribute("type") === "password";
        toggleKeyBtn.textContent = isPw ? dict.options.show : dict.options.hide;
      }
    });
  } catch (e) {
    console.warn("Lang load failed:", e);
  }
}

// Update translations when language changes
if (uiLangEl) {
  uiLangEl.addEventListener("change", () => {
    const lang = uiLangEl.value;
    applyTranslations(lang);
    // Update toggle button
    if (toggleKeyBtn) {
      const dict = i18n[lang] || i18n.en;
      const isPw = keyEl.getAttribute("type") === "password";
      toggleKeyBtn.textContent = isPw ? dict.options.show : dict.options.hide;
    }
  });
}
