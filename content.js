// === i18n (UI metinleri) ===
const i18n = {
  en: {
    generate: "✨ Generate Comment",
    generating: "⏳ Generating…",
    added: "✅ Inserted (you can edit)",
    copied: "📋 Copied — Paste (Cmd/Ctrl+V)",
    error: "❗ Failed — Try Again",
    noKey: "OpenAI API Key is missing. Set it in Options.",
    settingsLoadFailed: "Settings couldn’t load. Please refresh the page.",
    couldntInsertCopied:
      "Couldn’t insert. Copied to clipboard — paste (Cmd/Ctrl+V).",
    couldntInsertConsole: "Couldn’t insert. See console for the text.",
    openaiEmpty: "OpenAI returned empty text (see console).",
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
      title: "LinkedInsight – Settings",
      desc: "Stores your OpenAI key locally and calls OpenAI directly from your browser.",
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
      },
      security:
        "Security: Your API key is stored by Chrome and is only sent to OpenAI's API from your browser. Avoid reusing it elsewhere; revoke if exposed.",
      about: "About",
      aboutDesc:
        "<p><strong>LinkedInsight</strong> is an open-source hobby project that helps you write concise, high-signal comments matching the post's language and your style.</p><p><strong>Features:</strong></p><ul><li>Built for multilingual feeds</li><li>Customizable tones and styles</li><li>AI-powered comment generation</li></ul><p><strong>Developed by Okan Serkan Erkan</strong></p><ul><li><a href='https://www.linkedin.com/in/s2erkan/' target='_blank' rel='noopener noreferrer'>LinkedIn Profile</a></li><li><a href='https://oserkan.dev' target='_blank' rel='noopener noreferrer'>Personal Website</a></li></ul><p>Feel free to follow and connect! v0.2.x</p>",
    },
  },
  tr: {
    generate: "✨ Yorum Oluştur",
    generating: "⏳ Oluşturuluyor…",
    added: "✅ Eklendi (düzenleyebilirsin)",
    copied: "📋 Kopyalandı — Yapıştır (Cmd/Ctrl+V)",
    error: "❗ Hata — Tekrar Dene",
    noKey: "OpenAI API anahtarı yok. Lütfen Ayarlar'dan girin.",
    settingsLoadFailed: "Ayarlar yüklenemedi. Lütfen sayfayı yenileyin.",
    couldntInsertCopied:
      "Eklenemedi. Panoya kopyalandı — yapıştır (Cmd/Ctrl+V).",
    couldntInsertConsole: "Eklenemedi. Metin için console’a bakın.",
    openaiEmpty: "OpenAI boş metin döndürdü (console’a bakın).",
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
      title: "LinkedInsight – Ayarlar",
      desc: "OpenAI anahtarınız yerel olarak saklanır ve çağrılar tarayıcınızdan yapılır.",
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
      },
      security:
        "Güvenlik: API anahtarınız Chrome tarafından saklanır ve yalnızca tarayıcınızdan OpenAI API'sine gönderilir. Başka yerde yeniden kullanmayın; sızıntıda iptal edin.",
      about: "Hakkında",
      aboutDesc:
        "<p><strong>LinkedInsight</strong>, gönderinin diline ve stilinize uygun, kısa ve yüksek sinyalli yorumlar yazmanıza yardımcı olan açık kaynaklı bir hobi projesidir.</p><p><strong>Özellikler:</strong></p><ul><li>Çok dilli akışlar için tasarlandı</li><li>Özelleştirilebilir tonlar ve stiller</li><li>AI destekli yorum üretimi</li></ul><p><strong>Geliştirici: Okan Serkan Erkan</strong></p><ul><li><a href='https://www.linkedin.com/in/s2erkan/' target='_blank' rel='noopener noreferrer'>LinkedIn Profili</a></li><li><a href='https://oserkan.dev' target='_blank' rel='noopener noreferrer'>Kişisel Web Sitesi</a></li></ul><p>Takip etmek ve bağlanmak isterseniz memnun olurum! v0.2.x</p>",
    },
  },
};

const BUTTON_ID = "li-comment-generate-btn";
const WHEEL_ID = "li-auto-comment-wheel";

const getButtonHTML = (text) =>
  `<img src="${chrome.runtime.getURL("icons/icon48t.png")}" alt="Generate" style="width:20px; height:20px; margin-right:4px;">${text}`;

// Simple throttle/backoff for OpenAI calls
let __lastOpenAICallAt = 0;
const __MIN_CALL_INTERVAL_MS = 1200; // basic throttle between calls
function __sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

// Radial wheel config (thicker rings + more choices)
const WHEEL_CFG = {
  r1: {
    min: 40,
    max: 95,
    items: [
      { key: "Positive" },
      { key: "Neutral" },
      { key: "Constructive" },
      { key: "Critical" },
      { key: "Questioning" },
      { key: "Appreciative" },
    ],
  },
  r2: {
    min: 105,
    max: 175,
    items: [
      { key: "Supportive" },
      { key: "Analytical" },
      { key: "Enthusiastic" },
      { key: "Skeptical" },
      { key: "Curious" },
      { key: "Empathetic" },
      { key: "Playful" },
      { key: "Respectful" },
      { key: "Direct" },
    ],
  },
  r3: {
    min: 185,
    max: 260,
    items: [
      { key: "Professional" },
      { key: "Friendly" },
      { key: "ThoughtLeader" },
      { key: "Socratic" },
      { key: "Brief" },
      { key: "Storytelling" },
      { key: "DataDriven" },
      { key: "Actionable" },
      { key: "Contrarian" },
    ],
  },
};

async function getSettings() {
  return new Promise((resolve, reject) => {
    try {
      chrome.storage.sync.get(
        [
          "uiLang",
          "commentStyle",
          "extraTone",
          "openaiKey",
          "openaiModel",
          "langMode",
          "defaultStance",
          "defaultTones",
          "maxLines",
          "maxEmojis",
        ],
        (res) => {
          if (chrome.runtime.lastError) {
            console.warn("Storage error:", chrome.runtime.lastError);
            reject(new Error("Storage access failed"));
            return;
          }
          resolve({
            uiLang: res.uiLang || "en",
            style: res.commentStyle || "Professional",
            extraTone: res.extraTone || "",
            openaiKey: res.openaiKey || "",
            openaiModel: res.openaiModel || "gpt-4.1-mini",
            langMode: res.langMode || "match-post", // "match-post" | "force-tr" | "force-en"
            defaultStance: res.defaultStance || "",
            defaultTones: Array.isArray(res.defaultTones)
              ? res.defaultTones
              : [],
            maxLines:
              (typeof res.maxLines === "number"
                ? res.maxLines
                : parseInt(res.maxLines || "3", 10)) || 3,
            maxEmojis:
              (typeof res.maxEmojis === "number"
                ? res.maxEmojis
                : parseInt(res.maxEmojis ?? "1", 10)) || 1,
          });
        }
      );
    } catch (e) {
      console.warn("getSettings error:", e);
      reject(e);
    }
  });
}

// Basit TR dil sezgisi (daha iyisi için modele bırakalım)
function detectLikelyLang(text) {
  const trChars = /[çğıöşüİ]/i;
  if (trChars.test(text)) return "tr";
  // basit heuristik; default en
  return "en";
}

function findPostContainer(commentBox) {
  return (
    commentBox.closest(
      "article, .feed-shared-update-v2, .feed-shared-update, [data-urn^='urn:li:activity:'], [data-urn^='urn:li:ugcPost:']"
    ) || commentBox.closest("section, div")
  );
}

function expandSeeMore(root) {
  try {
    const btns = Array.from(root.querySelectorAll("button, a")).filter((b) => {
      const t = (b.textContent || "").trim().toLowerCase();
      const ar = (b.getAttribute("aria-label") || "").toLowerCase();
      return (
        /see more|daha fazla|show more|devamını oku/.test(t) ||
        /see more|daha fazla|show more|devamını oku/.test(ar)
      );
    });
    btns.forEach((b) => {
      try {
        b.click();
      } catch {}
    });
  } catch {}
}

function extractPostTextFromCommentBox(commentBox) {
  try {
    const container = findPostContainer(commentBox);
    if (!container) return "";

    // Try to expand truncated text
    expandSeeMore(container);

    // Prefer known content containers first
    const primarySelectors = [
      "div[data-test-id='post-content']",
      ".update-components-text",
      ".feed-shared-update-v2__description-wrapper",
      ".feed-shared-update-v2__description",
      "span.break-words",
      ".feed-shared-text",
      "div.feed-shared-update-v2__commentary",
      "div[data-urn^='urn:li:activity:'] [data-test-id='post-content']",
      "div[role='article'] .update-components-text",
      "div[role='article'] p",
    ];
    let nodes = [];
    for (const sel of primarySelectors) {
      nodes = nodes.concat(Array.from(container.querySelectorAll(sel)));
    }
    if (nodes.length === 0) {
      nodes = Array.from(
        container.querySelectorAll(
          "div[dir='ltr'], span[dir='ltr'], p, span[dir], .break-words, .display-flex .break-words"
        )
      );
    }

    // Filter out non-visible or irrelevant elements
    nodes = nodes.filter((el) => {
      if (!el || !el.innerText) return false;
      // Exclude our own UI
      if (el.closest && el.closest(`#${BUTTON_ID}`)) return false;
      const style = window.getComputedStyle(el);
      return style && style.display !== "none" && style.visibility !== "hidden";
    });

    const blacklist =
      /(see translation|çeviriyi gör|çeviriyi göster|translate|like|beğen|comment|yorum|repost|paylaş|send|gönder|•|\u00b7)/i;
    const textLines = nodes
      .map((el) => el.innerText)
      .join("\n")
      .split(/\n+/)
      .map((s) => s.trim())
      .filter((s) => s && !blacklist.test(s));

    let merged = Array.from(new Set(textLines)).join("\n").trim();

    // Selection fallback: if user selected text on the post, use it
    try {
      const sel = window.getSelection();
      const selText = (sel && sel.toString().trim()) || "";
      if (!merged || merged.length < 20) {
        merged = selText || merged;
      }
    } catch {}

    const result = merged || "";
    console.debug(
      "Extracted post text (len):",
      result.length,
      result.slice(0, 200)
    );
    return result;
  } catch (e) {
    console.debug("extractPostText error", e);
    return "";
  }
}

function findOpenCommentTextareas() {
  // LinkedIn varies attributes; include broader selector and multiple placeholders
  const editors = document.querySelectorAll(
    "div[contenteditable='true'], textarea"
  );
  return Array.from(editors).filter((ed) => {
    const attrs = [
      ed.getAttribute("aria-label"),
      ed.getAttribute("placeholder"),
      ed.getAttribute("data-placeholder"),
      ed.getAttribute("aria-labelledby"),
    ]
      .filter(Boolean)
      .join(" ");

    if (/yorum|comment/i.test(attrs)) return true;

    // Fallback: look at nearest labeled ancestor
    const parent = ed.closest("[aria-label],[placeholder],[data-placeholder]");
    if (parent) {
      const p = [
        parent.getAttribute("aria-label"),
        parent.getAttribute("placeholder"),
        parent.getAttribute("data-placeholder"),
      ]
        .filter(Boolean)
        .join(" ");
      if (/yorum|comment/i.test(p)) return true;
    }

    return false;
  });
}

function setEditorText(editor, text) {
  try {
    if (!editor) return false;
    const isTextarea =
      editor.tagName && editor.tagName.toLowerCase() === "textarea";

    if (isTextarea) {
      editor.value = text;
      editor.dispatchEvent(new Event("input", { bubbles: true }));
      return (editor.value || "").includes(text.slice(0, 5));
    }

    // Contenteditable path (LinkedIn often uses Quill under the hood)
    editor.focus();

    // Try a beforeinput event that rich editors listen to
    try {
      const before = new InputEvent("beforeinput", {
        inputType: "insertText",
        data: text,
        bubbles: true,
        cancelable: true,
      });
      editor.dispatchEvent(before);
    } catch {}

    // Place caret at end, then try execCommand insertText
    try {
      const sel = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(editor);
      range.collapse(false);
      sel.removeAllRanges();
      sel.addRange(range);
    } catch {}

    let ok = false;
    try {
      ok = document.execCommand("insertText", false, text);
    } catch {}

    // Fallback: set plain text and fire input
    if (!ok) {
      try {
        ok = document.execCommand(
          "insertHTML",
          false,
          text.replace(/\n/g, "<br>")
        );
      } catch {}
    }

    if (!ok) {
      const prev = editor.innerText || "";
      editor.innerText = text;
      editor.dispatchEvent(new Event("input", { bubbles: true }));
      ok = (editor.innerText || "").length >= prev.length;
    }

    return ok;
  } catch (e) {
    console.warn("setEditorText failed", e);
    return false;
  }
}

// Replace the entire editor content with given text
function setEditorTextReplace(editor, text) {
  try {
    if (!editor) return false;
    const isTextarea =
      editor.tagName && editor.tagName.toLowerCase() === "textarea";
    if (isTextarea) {
      editor.value = text;
      editor.dispatchEvent(new Event("input", { bubbles: true }));
      return true;
    }
    // contenteditable
    editor.focus();
    try {
      const sel = window.getSelection();
      const range = document.createRange();
      range.selectNodeContents(editor);
      sel.removeAllRanges();
      sel.addRange(range);
    } catch {}
    let ok = false;
    try {
      ok = document.execCommand("insertText", false, text);
    } catch {}
    if (!ok) {
      editor.innerText = text;
      editor.dispatchEvent(new Event("input", { bubbles: true }));
      ok = true;
    }
    return ok;
  } catch (e) {
    console.warn("setEditorTextReplace failed", e);
    return false;
  }
}

function showToastNear(el, message) {
  try {
    const rect = el.getBoundingClientRect();
    const toast = document.createElement("div");
    toast.textContent = message;
    toast.style.cssText = `
      position: fixed; left: ${Math.max(8, rect.left)}px; top: ${Math.max(8, rect.top - 36)}px;
      background: rgba(20,20,20,.94); color: #fff; padding: 8px 10px; border-radius: 8px;
      font-size: 12px; z-index: 2147483647; box-shadow: 0 2px 12px rgba(0,0,0,.3);
      max-width: 60vw; white-space: nowrap; overflow: hidden; text-overflow: ellipsis;
    `;
    document.body.appendChild(toast);
    setTimeout(() => toast.remove(), 2500);
  } catch {}
}

function buildPrompt({
  postText,
  style,
  extraTone,
  uiLang,
  langMode,
  stance,
  toneTags,
  maxLines,
  maxEmojis,
}) {
  const dict = i18n[uiLang];
  const styleBadges = i18n[uiLang].styleLabel;

  // Çıktı dili kuralı:
  // Language rule: always mirror the post language.
  // Do not translate; respond in the same language as the post’s dominant language.
  const outputLangInstruction = `
Language rule:
- Reply in the same language as the post.
- If the post is Turkish, reply in Turkish.
- If the post is English, reply in English.
- If the post mixes languages, choose the dominant language and be consistent.
`;

  const toneBadge = styleBadges[style] || styleBadges["Professional"];
  const stanceLine = stance ? `\nStance: ${stance}.` : "";
  const toneLine =
    toneTags && toneTags.length ? `\nTone cues: ${toneTags.join(", ")}.` : "";
  const extra = extraTone
    ? uiLang === "tr"
      ? ` Ek ton/bağlam: ${extraTone}`
      : ` Extra tone/context: ${extraTone}`
    : "";

  const linesRule =
    maxLines && maxLines > 0
      ? `- Up to ${maxLines} short line${maxLines > 1 ? "s" : ""}. Use line breaks for structure.`
      : "";
  const emojiRule =
    maxEmojis === 0
      ? "- Do not use emojis."
      : typeof maxEmojis === "number" && maxEmojis > 0
        ? `- Use at most ${maxEmojis} emoji${maxEmojis > 1 ? "s" : ""} if they truly add value.`
        : "";

  return `
You write concise, high-signal LinkedIn comments.

${outputLangInstruction}

Style: ${style}. Description: ${toneBadge}.${extra}${stanceLine}${toneLine}

Rules:
- Be specific and original; avoid fluff and repetition.
- Refer to the post without restating it.
- Add a micro insight or a question that invites discussion.
${linesRule}
${emojiRule}

Post:
"""
${postText}
"""

ONLY RETURN THE COMMENT TEXT (preserve newlines, no quotes):
`.trim();
}

function extractOpenAIText(data) {
  try {
    if (typeof data?.output_text === "string" && data.output_text.trim()) {
      return data.output_text;
    }
    // Responses API structured output
    if (Array.isArray(data?.output)) {
      for (const item of data.output) {
        // text block
        if (typeof item?.content === "string" && item.content.trim())
          return item.content;
        if (Array.isArray(item?.content)) {
          for (const c of item.content) {
            const val = c?.text?.value || c?.text || c?.string || c?.value;
            if (typeof val === "string" && val.trim()) return val;
          }
        }
      }
    }
    // Chat Completions fallback
    const fromChoices = data?.choices?.[0]?.message?.content;
    if (typeof fromChoices === "string" && fromChoices.trim())
      return fromChoices;
    return "";
  } catch {
    return "";
  }
}

async function callOpenAI({ openaiKey, openaiModel, prompt }) {
  // Throttle consecutive calls
  const now = Date.now();
  const wait = Math.max(0, __MIN_CALL_INTERVAL_MS - (now - __lastOpenAICallAt));
  if (wait > 0) await __sleep(wait);

  const url = "https://api.openai.com/v1/responses";
  const payload = {
    model: openaiModel,
    input: prompt,
    temperature: 0.6,
    max_output_tokens: 180,
  };

  let attempt = 0;
  const maxRetries = 2; // total attempts = maxRetries + 1
  let lastErr;
  while (attempt <= maxRetries) {
    __lastOpenAICallAt = Date.now();
    const resp = await fetch(url, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${openaiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    if (resp.ok) {
      const data = await resp.json();
      const text = extractOpenAIText(data).trim();
      if (!text) {
        console.debug("OpenAI raw response (empty text parsed):", data);
      }
      return text;
    }

    const status = resp.status;
    const body = await resp.text().catch(() => "");
    lastErr = new Error(`OpenAI error: ${status} ${body}`);
    // Retry on 429 and 5xx with exponential backoff and jitter
    if (status === 429 || (status >= 500 && status < 600)) {
      if (attempt < maxRetries) {
        const base = 600 * Math.pow(2, attempt); // 600, 1200, 2400...
        const jitter = Math.floor(Math.random() * 300);
        await __sleep(base + jitter);
        attempt++;
        continue;
      }
    }
    break;
  }
  throw lastErr || new Error("OpenAI error: request failed");
}

function ensureGenerateButton(commentBox, dict) {
  if (!commentBox) return;
  // Prefer a stable container to avoid layout issues
  const host =
    commentBox.closest("form, .comments-comment-box, .feed-shared-update-v2") ||
    commentBox.parentElement;
  if (!host || host.querySelector(`#${BUTTON_ID}`)) return;

  const btn = document.createElement("button");
  btn.id = BUTTON_ID;
  btn.innerHTML = getButtonHTML(dict.generate.replace("✨ ", ""));
  btn.style.cssText = `
    margin-top: 8px; align-self:flex-end;
    padding: 8px 14px; border-radius: 10px;
    border: 1px solid #0a66c2; background: #0a66c2;
    color: #fff; cursor: pointer; font-size: 13px; font-weight: 500;
    box-shadow: 0 2px 8px rgba(10, 102, 194, 0.2);
    transition: all 0.2s ease;
    display: flex; align-items: center;
  `;
  host.appendChild(btn);

  // Long-press radial wheel (stance, tone, style)
  let lpTimer = null;
  let wheelActive = false;
  let skipNextClick = false;

  function removeWheel() {
    const w = document.getElementById(WHEEL_ID);
    if (w) w.remove();
    wheelActive = false;
    btn.dataset.lpActive = "0";
  }

  function wheelLabel(key) {
    const labels = (dict.wheel && dict.wheel.labels) || {};
    return labels[key] || key;
  }

  function wheelDescription(key) {
    const descriptions = (dict.wheel && dict.wheel.descriptions) || {};
    const styleLabels = dict.styleLabel || {};
    return descriptions[key] || styleLabels[key] || key;
  }

  function showGridSelector(
    overlay,
    cx,
    cy,
    dict,
    selection,
    runGeneration,
    removeWheel
  ) {
    const panel = document.createElement("div");
    panel.style.cssText = `
      position: fixed; left: ${Math.min(cx + 20, window.innerWidth - 460)}px; top: ${Math.min(cy + 20, window.innerHeight - 260)}px;
      width: 440px; background: #fff; color: #222; border-radius: 12px; box-shadow: 0 12px 28px rgba(0,0,0,.2);
      padding: 12px; z-index: 2147483647; font: 12px/1.4 system-ui, -apple-system, Segoe UI, sans-serif;
    `;

    const title = document.createElement("div");
    title.textContent = `${dict.wheel?.stance || "Stance"} · ${dict.wheel?.tone || "Tone"} · ${dict.wheel?.style || "Style"}`;
    title.style.cssText = "font-weight:600; margin-bottom:8px;";
    panel.appendChild(title);

    const grid = document.createElement("div");
    grid.style.cssText =
      "display:grid; grid-template-columns:1fr 1fr 1fr; gap:10px;";

    function col(titleText, items, keyName) {
      const col = document.createElement("div");
      const h = document.createElement("div");
      h.textContent = titleText;
      h.style.cssText = "font-weight:600; margin-bottom:6px; color:#444;";
      col.appendChild(h);
      items.forEach((it) => {
        const btnOpt = document.createElement("button");
        btnOpt.textContent = wheelLabel(it.key);
        btnOpt.style.cssText = `display:block; width:100%; text-align:left; padding:6px 8px; margin-bottom:6px; border-radius:8px; border:1px solid #ddd; background:#fafafa; cursor:pointer;`;
        const isSel =
          (keyName === "stance" && selection.stance === it.key) ||
          (keyName === "tone" && selection.tone === it.key) ||
          (keyName === "style" && selection.style === it.key);
        if (isSel)
          btnOpt.style.cssText += "background:#e7f3ff; border-color:#bcd6ff;";
        btnOpt.addEventListener("click", () => {
          if (keyName === "stance") selection.stance = it.key;
          if (keyName === "tone") selection.tone = it.key;
          if (keyName === "style") selection.style = it.key;
          // refresh panel by closing and reopening
          panel.remove();
          showGridSelector(
            overlay,
            cx,
            cy,
            dict,
            selection,
            runGeneration,
            removeWheel
          );
        });
        col.appendChild(btnOpt);
      });
      return col;
    }

    grid.appendChild(
      col(dict.wheel?.stance || "Stance", WHEEL_CFG.r1.items, "stance")
    );
    grid.appendChild(
      col(dict.wheel?.tone || "Tone", WHEEL_CFG.r2.items, "tone")
    );
    grid.appendChild(
      col(dict.wheel?.style || "Style", WHEEL_CFG.r3.items, "style")
    );
    panel.appendChild(grid);

    const actions = document.createElement("div");
    actions.style.cssText =
      "margin-top:10px; display:flex; gap:8px; justify-content:flex-end;";
    const cancel = document.createElement("button");
    cancel.textContent = dict.wheel?.cancel || "Cancel";
    cancel.style.cssText =
      "padding:6px 10px; border-radius:8px; border:1px solid #ddd; background:#fff; cursor:pointer;";
    cancel.addEventListener("click", () => removeWheel());
    const apply = document.createElement("button");
    apply.textContent = dict.wheel?.apply || "Generate";
    apply.style.cssText =
      "padding:6px 10px; border-radius:8px; border:1px solid #0a66c2; background:#0a66c2; color:#fff; cursor:pointer;";
    apply.addEventListener("click", () => {
      removeWheel();
      const tones = selection.tone ? [selection.tone] : [];
      runGeneration({
        stance: selection.stance || undefined,
        tones,
        style: selection.style || undefined,
      });
    });
    actions.appendChild(cancel);
    actions.appendChild(apply);
    panel.appendChild(actions);

    panel.addEventListener("click", (ev) => ev.stopPropagation());
    overlay.appendChild(panel);
  }

  function showWheel() {
    if (document.getElementById(WHEEL_ID)) return;
    const rect = btn.getBoundingClientRect();
    const cx = Math.round(rect.left + rect.width / 2);
    const cy = Math.round(rect.top + rect.height / 2);

    const overlay = document.createElement("div");
    overlay.id = WHEEL_ID;
    overlay.style.cssText = `
      position: fixed; inset: 0; z-index: 2147483647; background: transparent;
    `;

    // Create circular background for wheel area
    const wheelBg = document.createElement("div");
    wheelBg.style.cssText = `
      position: fixed; left: ${cx}px; top: ${cy}px;
      width: 560px; height: 560px; margin-left: -280px; margin-top: -280px;
      background: rgba(0, 0, 0, 0.6); border-radius: 50%;
      pointer-events: none; z-index: 1;
    `;
    overlay.appendChild(wheelBg);

    const wheel = document.createElement("div");
    wheel.style.cssText = `position: fixed; left: ${cx}px; top: ${cy}px; width: 0; height: 0; pointer-events: none; z-index: 2;`;

    // Add center text for selections
    const centerText = document.createElement("div");
    centerText.style.cssText = `
      position: fixed; left: ${cx}px; top: ${cy}px;
      transform: translate(-50%, -50%); color: #fff; font-size: 10px;
      font-weight: 500; text-align: center; pointer-events: none;
      text-shadow: 0 2px 4px rgba(0,0,0,0.5); z-index: 3;
      background: rgba(25,25,25,0.9); border-radius: 8px;
      padding: 8px 8px; white-space: nowrap;
    `;
    centerText.textContent = dict.wheel?.hintDrag || "Drag to choose…";
    overlay.appendChild(centerText);

    overlay.appendChild(wheel);
    document.body.appendChild(overlay);

    // ring outlines
    function ringOutline(radius, color) {
      const c = document.createElement("div");
      c.style.cssText = `position: fixed; left: ${cx}px; top: ${cy}px; width: ${radius * 2}px; height: ${radius * 2}px; margin-left: -${radius}px; margin-top: -${radius}px; border: 2px solid ${color}; border-radius: 50%; pointer-events: none; opacity:.35;`;
      overlay.appendChild(c);
    }
    ringOutline((WHEEL_CFG.r1.min + WHEEL_CFG.r1.max) / 2, "#3a7");
    ringOutline((WHEEL_CFG.r2.min + WHEEL_CFG.r2.max) / 2, "#36c");
    ringOutline((WHEEL_CFG.r3.min + WHEEL_CFG.r3.max) / 2, "#944");

    function placeRing(rCfg, radius, color) {
      const n = rCfg.items.length;
      const nodes = [];
      rCfg.items.forEach((item, i) => {
        const angle = (i / n) * Math.PI * 2 - Math.PI / 2; // start top
        const x = Math.round(cx + Math.cos(angle) * radius);
        const y = Math.round(cy + Math.sin(angle) * radius);
        const dot = document.createElement("div");
        dot.dataset.key = item.key;
        dot.dataset.originalBg = color;
        dot.style.cssText = `
          position: fixed; transform: translate(-50%,-50%);
          left: ${x}px; top: ${y}px; background: ${color}; color: #fff;
          border-radius: 16px; padding: 6px 8px; font-size: 11px; pointer-events: none;
          box-shadow: 0 2px 10px rgba(0,0,0,.25); transition: all 0.2s ease;
        `;
        dot.textContent = wheelLabel(item.key);
        dot.title = wheelDescription(item.key);
        dot.setAttribute("aria-label", wheelDescription(item.key));
        dot.setAttribute("role", "button");
        wheel.appendChild(dot);
        nodes.push(dot);
      });
      return nodes;
    }

    const ringNodes = {
      r1: placeRing(
        WHEEL_CFG.r1,
        (WHEEL_CFG.r1.min + WHEEL_CFG.r1.max) / 2,
        "#3a7"
      ),
      r2: placeRing(
        WHEEL_CFG.r2,
        (WHEEL_CFG.r2.min + WHEEL_CFG.r2.max) / 2,
        "#36c"
      ),
      r3: placeRing(
        WHEEL_CFG.r3,
        (WHEEL_CFG.r3.min + WHEEL_CFG.r3.max) / 2,
        "#944"
      ),
    };

    const selection = { stance: null, tone: null, style: null };
    let selectedIdxR1 = null;
    let selectedIdxR2 = null;
    let selectedIdxR3 = null;

    function findSelection(px, py) {
      const dx = px - cx;
      const dy = py - cy;
      const r = Math.sqrt(dx * dx + dy * dy);
      let ring = null;
      if (r >= WHEEL_CFG.r1.min && r <= WHEEL_CFG.r1.max) ring = "r1";
      else if (r >= WHEEL_CFG.r2.min && r <= WHEEL_CFG.r2.max) ring = "r2";
      else if (r >= WHEEL_CFG.r3.min && r <= WHEEL_CFG.r3.max) ring = "r3";

      if (!ring) return { ring: null, item: null, r };
      const angle = Math.atan2(dy, dx) + Math.PI / 2; // start top
      const norm = (angle + Math.PI * 2) % (Math.PI * 2);
      const items = WHEEL_CFG[ring].items;
      const idx =
        Math.round((norm / (Math.PI * 2)) * items.length) % items.length;
      return { ring, item: items[idx], idx, r };
    }

    function updateHover(e) {
      const sel = findSelection(e.clientX, e.clientY);
      // reset highlights
      ["r1", "r2", "r3"].forEach((rk) => {
        (ringNodes[rk] || []).forEach((d) => {
          d.style.transform = d.style.transform.replace(/ scale\([^)]+\)/, "");
          d.style.opacity = "0.8";
          d.style.background = d.dataset.originalBg || d.style.background;
          d.style.color = "#fff";
          d.style.border = "none";
          d.style.zIndex = "auto";
        });
      });
      // style selected
      if (selectedIdxR1 !== null) {
        const selNodes = ringNodes.r1 || [];
        if (selNodes[selectedIdxR1]) {
          const d = selNodes[selectedIdxR1];
          d.style.background = "#fff";
          d.style.color = d.dataset.originalBg || d.style.background;
          d.style.border = `2px solid ${d.dataset.originalBg || d.style.background}`;
          d.style.opacity = "1";
        }
      }
      if (selectedIdxR2 !== null) {
        const selNodes = ringNodes.r2 || [];
        if (selNodes[selectedIdxR2]) {
          const d = selNodes[selectedIdxR2];
          d.style.background = "#fff";
          d.style.color = d.dataset.originalBg || d.style.background;
          d.style.border = `2px solid ${d.dataset.originalBg || d.style.background}`;
          d.style.opacity = "1";
        }
      }
      if (selectedIdxR3 !== null) {
        const selNodes = ringNodes.r3 || [];
        if (selNodes[selectedIdxR3]) {
          const d = selNodes[selectedIdxR3];
          d.style.background = "#fff";
          d.style.color = d.dataset.originalBg || d.style.background;
          d.style.border = `2px solid ${d.dataset.originalBg || d.style.background}`;
          d.style.opacity = "1";
        }
      }
      if (!sel.ring || !sel.item) {
        centerText.textContent = dict.wheel?.hintDrag || "Drag to choose…";
        return;
      }
      // highlight hovered
      const nodes = ringNodes[sel.ring] || [];
      if (nodes[sel.idx]) {
        nodes[sel.idx].style.transform += " scale(1.2)";
        nodes[sel.idx].style.opacity = "1";
        nodes[sel.idx].style.zIndex = "10";
      }
      // set selected for current ring and clear outer rings
      if (sel.ring === "r1") {
        selectedIdxR1 = sel.idx;
        selection.stance = sel.item.key;
        // Clear outer rings when moving to inner ring
        selectedIdxR2 = null;
        selectedIdxR3 = null;
        selection.tone = null;
        selection.style = null;
      } else if (sel.ring === "r2") {
        selectedIdxR2 = sel.idx;
        selection.tone = sel.item.key;
        // Clear outermost ring when moving to middle ring
        selectedIdxR3 = null;
        selection.style = null;
        // Keep inner ring selection
      } else if (sel.ring === "r3") {
        selectedIdxR3 = sel.idx;
        selection.style = sel.item.key;
        // Keep inner and middle ring selections
      }

      // update center text with current selections
      const parts = [];
      if (selection.stance)
        parts.push(
          `${dict.wheel?.stance || "Stance"}: ${wheelLabel(selection.stance)}`
        );
      if (selection.tone)
        parts.push(
          `${dict.wheel?.tone || "Tone"}: ${wheelLabel(selection.tone)}`
        );
      if (selection.style)
        parts.push(
          `${dict.wheel?.style || "Style"}: ${wheelLabel(selection.style)}`
        );
      centerText.textContent =
        parts.join(" · ") || dict.wheel?.hintDrag || "Drag to choose…";
    }

    function onUp(e) {
      document.removeEventListener("pointermove", updateHover);
      document.removeEventListener("pointerup", onUp);
      const sel = findSelection(e.clientX, e.clientY);
      if (!sel.ring || sel.r < WHEEL_CFG.r1.min - 12) {
        // cancel if center
        removeWheel();
        return;
      }
      removeWheel();
      skipNextClick = true;
      const tones = selection.tone ? [selection.tone] : [];
      runGeneration({
        stance: selection.stance || undefined,
        tones,
        style: selection.style || undefined,
      });
    }

    document.addEventListener("pointermove", updateHover);
    document.addEventListener("pointerup", onUp, { once: true });
  }

  function onPointerDown() {
    if (lpTimer) clearTimeout(lpTimer);
    skipNextClick = false;
    lpTimer = setTimeout(() => {
      wheelActive = true;
      btn.dataset.lpActive = "1";
      showWheel();
    }, 350);
  }

  function onPointerUp() {
    if (lpTimer) {
      clearTimeout(lpTimer);
      lpTimer = null;
    }
    if (wheelActive) {
      return; // wheel handles generation
    }
  }

  // Add subtle hover effects
  btn.addEventListener("mouseenter", () => {
    btn.style.background = "#005885";
    btn.style.boxShadow = "0 3px 10px rgba(10, 102, 194, 0.3)";
  });

  btn.addEventListener("mouseleave", () => {
    btn.style.background = "#0a66c2";
    btn.style.boxShadow = "0 2px 8px rgba(10, 102, 194, 0.2)";
  });

  btn.addEventListener("pointerdown", onPointerDown);
  btn.addEventListener("pointerup", onPointerUp);

  const runGeneration = async (overrides = {}) => {
    btn.disabled = true;
    btn.innerHTML = getButtonHTML(dict.generating.replace("⏳ ", ""));
    // Put a temporary placeholder into the editor (no overlay)
    // This will also clear any existing text if user clicks again
    setEditorTextReplace(commentBox, dict.generating);

    const postText = extractPostTextFromCommentBox(commentBox);
    let settings;
    try {
      settings = await getSettings();
    } catch (e) {
      console.warn("Failed to get settings:", e);
      showToastNear(commentBox, dict.settingsLoadFailed);
      btn.disabled = false;
      btn.innerHTML = getButtonHTML(dict.generate.replace("✨ ", ""));
      // Clear placeholder if we failed early
      setEditorTextReplace(commentBox, "");
      return;
    }
    const {
      uiLang,
      style,
      extraTone,
      openaiKey,
      openaiModel,
      langMode,
      defaultStance,
      defaultTones,
      maxLines,
      maxEmojis,
    } = settings;

    if (!openaiKey) {
      alert(dict.noKey);
      btn.disabled = false;
      btn.innerHTML = getButtonHTML(dict.generate.replace("✨ ", ""));
      // Clear placeholder if no key
      setEditorTextReplace(commentBox, "");
      return;
    }

    try {
      const prompt = buildPrompt({
        postText,
        style: overrides.style || style,
        extraTone,
        uiLang,
        langMode,
        stance: overrides.stance || defaultStance || undefined,
        toneTags:
          (overrides.tones && overrides.tones.length
            ? overrides.tones
            : defaultTones) || [],
        maxLines,
        maxEmojis,
      });
      const suggestion = await callOpenAI({
        openaiKey,
        openaiModel,
        prompt,
      });
      console.debug("AI suggestion:", suggestion);
      if (!suggestion) {
        showToastNear(commentBox, dict.openaiEmpty);
        throw new Error("Empty suggestion");
      }
      // Replace the temporary placeholder with the actual suggestion
      const inserted = setEditorTextReplace(commentBox, suggestion);
      if (inserted) {
        btn.innerHTML = getButtonHTML(dict.added.replace("✅ ", ""));
        // Auto scroll to comment box
        commentBox.scrollIntoView({ behavior: "smooth", block: "center" });
        commentBox.focus();
      } else {
        // Fallback: try copying to clipboard and inform the user
        try {
          await navigator.clipboard.writeText(suggestion);
          showToastNear(commentBox, dict.couldntInsertCopied);
        } catch {
          showToastNear(commentBox, dict.couldntInsertConsole);
        }
        btn.innerHTML = getButtonHTML(
          (dict.copied || dict.added).replace(/^[^\s]+\s/, "")
        );
      }
    } catch (e) {
      console.error(e);
      btn.innerHTML = getButtonHTML(dict.error.replace("❗ ", ""));
      // Clear the temporary placeholder on error
      setEditorTextReplace(commentBox, "");
    } finally {
      btn.disabled = false;
      setTimeout(
        () => (btn.innerHTML = getButtonHTML(dict.generate.replace("✨ ", ""))),
        2000
      );
    }
  };

  btn.addEventListener("click", (e) => {
    if (skipNextClick || btn.dataset.lpActive === "1") {
      e.preventDefault();
      e.stopPropagation();
      skipNextClick = false;
      return;
    }
    runGeneration();
  });
}

function initObserver(dict) {
  const mo = new MutationObserver(() => {
    const editors = findOpenCommentTextareas();
    editors.forEach((ed) => ensureGenerateButton(ed, dict));
  });
  mo.observe(document.documentElement, { childList: true, subtree: true });

  const editors = findOpenCommentTextareas();
  editors.forEach((ed) => ensureGenerateButton(ed, dict));
}

// Başlat
(async () => {
  try {
    const { uiLang } = await getSettings();
    const dict = i18n[uiLang] || i18n.en;
    initObserver(dict);
  } catch (e) {
    console.warn("Failed to initialize extension:", e);
    // Fallback: use default settings
    const dict = i18n.en;
    initObserver(dict);
  }
})();
