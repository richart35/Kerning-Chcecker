const SCRIPTS = [
  {
    id: "latin",
    name: "Latin Basic",
    probe: ["A", "V", "e", "o", "n"],
    heading: "Typography is visible language.",
    body: "AVATAR To We Ya Ta Va PA LT Ly Ov Ry. Pack my box with five dozen liquor jugs. 0123456789 (19.95%) — «Quotation» & [Brackets].",
    pairs: {
      uppercase: ["AV", "AW", "AY", "AT", "AC", "AG", "AO", "AQ", "FA", "LT", "LV", "LW", "LY", "PA", "TA", "TO", "TV", "TW", "TY", "VA", "VO", "WA", "WO", "YA", "YO"],
      lowercase: ["av", "aw", "ay", "ed", "ef", "eg", "eo", "ep", "ev", "ex", "ey", "fa", "fe", "fo", "fr", "ft", "fy", "ke", "ko", "ly", "ov", "ow", "ox", "oy", "ry", "ty", "va", "ve", "vo", "wa", "we", "wo", "ya", "ye", "yo"],
      mixed: ["Av", "Aw", "Ay", "Te", "To", "Tr", "Ts", "Tu", "Tw", "Ty", "Va", "Ve", "Vi", "Vo", "Vu", "Vy", "Wa", "We", "Wi", "Wo", "Wr", "Wu", "Ya", "Ye", "Yi", "Yo", "Yu", "Fa", "Fe", "Fo", "Pa", "Pe", "Po", "Ka", "Ke", "Ko", "Ly"],
      punct: ["A.", "A,", "F.", "F,", "P.", "P,", "T.", "T,", "V.", "V,", "W.", "W,", "Y.", "Y,", "r.", "r,", "v.", "v,", "w.", "w,", "y.", "y,", "“A", "“T", "“V", "“W", "“Y", "A”", "V”", "W”", "Y”", "(A)", "(V)", "(Y)", "11", "17", "71", "74", "47", "20", "08"]
    }
  },
  {
    id: "latinExt",
    name: "Latin Extended (Diacritics)",
    probe: ["Á", "Ö", "Ñ", "Ç", "ß", "Ł"],
    heading: "Übergrößenträger & Façade Ñandú",
    body: "Ångström, Crème brûlée, São Paulo, Łódź, Štěstí, Dvořák, Île-de-France, Kölsch, Maelström, Æther & Œuvre.",
    pairs: {
      uppercase: ["ÁV", "ÀW", "ÄY", "ÂT", "ÅV", "ÇT", "ÉV", "ÈW", "ÊY", "ËT", "ÑV", "ÓV", "ÖW", "ØY", "ÚV", "ÜW", "ŁA", "ŠV", "ŽA"],
      lowercase: ["áv", "àw", "äy", "çt", "év", "èw", "êy", "ëv", "ñv", "óv", "öw", "øy", "úv", "üw", "łv", "šv", "žv", "fä", "fö", "fü", "fî", "fï"],
      mixed: ["Áv", "Äw", "Åy", "Év", "Öw", "Üy", "Ño", "Ço", "Ło", "Še", "Že", "Tä", "Tö", "Tü", "Vá", "Vé", "Vó", "Wä", "Wö", "Yä", "Yö"],
      punct: ["Ä.", "Ö.", "Ü.", "É,", "Å.", "«É", "É»", "(Ä)", "(Ö)", "Ñ?", "Ç!"]
    }
  },
  {
    id: "cyrillic",
    name: "Cyrillic",
    probe: ["Д", "Ж", "Ф", "Щ", "Я", "ф", "я"],
    heading: "Типографика — искусство формы.",
    body: "АВТО ЛЮБОВЬ ТАЙГА ФАКЕЛ ЯКОРЬ. Съешь ещё этих мягких французских булок, да выпей чаю. 1984 г.",
    pairs: {
      uppercase: ["АВ", "АТ", "АУ", "ГА", "ГД", "ГО", "ДА", "ДВ", "ДО", "КА", "КО", "ЛА", "ЛД", "ЛО", "ЛЮ", "РА", "РО", "ТА", "ТО", "ТУ", "ФА", "ФО", "ХА", "ХО", "ЯВ", "ЯО"],
      lowercase: ["ав", "ау", "га", "го", "да", "до", "ка", "ко", "ла", "ло", "лю", "ра", "ро", "та", "то", "ту", "фа", "фо", "ха", "хо", "яв", "яо"],
      mixed: ["Ав", "Ат", "Ау", "Га", "Го", "Да", "До", "Ка", "Ко", "Ла", "Ло", "Лю", "Ра", "Ро", "Та", "То", "Ту", "Фа", "Фо", "Ха", "Хо", "Яв", "Яо"],
      punct: ["А.", "А,", "Г.", "Г,", "Р.", "Р,", "Т.", "Т,", "У.", "У,", "«А", "«Т", "«У", "А»", "Т»", "У»", "(А)", "(У)"]
    }
  },
  {
    id: "greek",
    name: "Greek",
    probe: ["Δ", "Θ", "Λ", "Ξ", "Π", "Ω", "λ", "ω"],
    heading: "Τυπογραφία και αρμονία.",
    body: "ΑΥΡΑ ΛΟΓΟΣ ΤΑΞΗ ΥΔΩΡ ΦΩΣ ΨΥΧΗ. Ξεσκεπάζω την ψυχοφθόρα βδελυγμία. 2026 μ.Χ.",
    pairs: {
      uppercase: ["ΑΒ", "ΑΓ", "ΑΔ", "ΑΤ", "ΑΥ", "ΑΩ", "ΓΑ", "ΓΟ", "ΔΑ", "ΔΟ", "ΛΑ", "ΛΟ", "ΛΩ", "ΠΑ", "ΠΟ", "ΤΑ", "ΤΟ", "ΤΩ", "ΥΑ", "ΥΟ", "ΦΑ", "ΦΟ", "ΨΑ", "ΨΟ"],
      lowercase: ["αυ", "γα", "γο", "δα", "δο", "λα", "λο", "πα", "πο", "τα", "το", "υα", "υο", "φα", "φο", "ψα", "ψο"],
      mixed: ["Αυ", "Γα", "Γο", "Δα", "Δο", "Λα", "Λο", "Πα", "Πο", "Τα", "Το", "Υα", "Υο", "Φα", "Φο", "Ψα", "Ψο"],
      punct: ["Α.", "Α,", "Γ.", "Γ,", "Λ.", "Λ,", "Τ.", "Τ,", "Υ.", "Υ,", "«Α", "«Τ", "Α»", "Τ»", "(Α)", "(Υ)"]
    }
  }
];

const CATEGORIES = [
  { id: "uppercase", title: "Uppercase" },
  { id: "lowercase", title: "Lowercase" },
  { id: "mixed", title: "Uppercase + Lowercase" },
  { id: "punct", title: "Punctuation & Numerals" }
];

const state = {
  fontFamily: "sans-serif",
  fontName: "Default System Sans",
  hasCustomFont: false,
  supportedScripts: [],
  metrics: new Map(), // pair -> { gapRatio, status }
  flagged: new Set(),
  tightThreshold: 4,
  looseThreshold: 32,
  previewSize: 44,
  tracking: 0,
  activeModalCategory: "uppercase",
  activeModalIndex: 0
};

// Offscreen canvas for glyph support & optical gap measurement
const measureCanvas = document.createElement("canvas");
measureCanvas.width = 240;
measureCanvas.height = 140;
const ctx = measureCanvas.getContext("2d", { willReadFrequently: true });

function renderGlyphSignature(char, fontSpec) {
  ctx.clearRect(0, 0, measureCanvas.width, measureCanvas.height);
  ctx.fillStyle = "#000000";
  ctx.textBaseline = "alphabetic";
  ctx.font = fontSpec;
  ctx.fillText(char, 40, 100);
  const data = ctx.getImageData(0, 0, measureCanvas.width, measureCanvas.height).data;
  let count = 0;
  let hash = 0;
  for (let i = 3; i < data.length; i += 4) {
    if (data[i] > 20) {
      count++;
      hash = (hash * 31 + i) % 1000000007;
    }
  }
  return { count, hash };
}

function isGlyphSupportedByCustomFont(char) {
  if (!state.hasCustomFont) return true;
  const customSig = renderGlyphSignature(char, `72px "${state.fontFamily}"`);
  if (customSig.count === 0) return false;
  const tofuSig = renderGlyphSignature("￿", `72px "${state.fontFamily}"`);
  if (customSig.count === tofuSig.count && customSig.hash === tofuSig.hash) {
    return false;
  }
  return true;
}

function detectSupportedScripts() {
  if (!state.hasCustomFont) {
    state.supportedScripts = [...SCRIPTS];
    return;
  }

  const supported = SCRIPTS.filter((script) => {
    let hits = 0;
    for (const ch of script.probe) {
      if (isGlyphSupportedByCustomFont(ch)) hits++;
    }
    // Require majority of probe glyphs to exist in the uploaded font
    return hits >= Math.ceil(script.probe.length * 0.6);
  });

  state.supportedScripts = supported.length > 0 ? supported : [SCRIPTS[0]];
}

function measurePairOpticalGap(pair) {
  const chars = Array.from(pair);
  if (chars.length < 2) return 15;
  const [left, right] = chars;
  const fontSpec = `76px "${state.fontFamily}", sans-serif`;

  const getBounds = (ch, offsetX) => {
    ctx.clearRect(0, 0, measureCanvas.width, measureCanvas.height);
    ctx.fillStyle = "#000000";
    ctx.textBaseline = "alphabetic";
    ctx.font = fontSpec;
    ctx.fillText(ch, offsetX, 102);
    const img = ctx.getImageData(0, 0, measureCanvas.width, measureCanvas.height).data;
    const rows = new Map();
    let minX = Infinity;
    let maxX = -Infinity;
    for (let y = 0; y < measureCanvas.height; y++) {
      let rMin = Infinity;
      let rMax = -Infinity;
      for (let x = 0; x < measureCanvas.width; x++) {
        const alpha = img[(y * measureCanvas.width + x) * 4 + 3];
        if (alpha > 40) {
          if (x < rMin) rMin = x;
          if (x > rMax) rMax = x;
        }
      }
      if (rMin !== Infinity) {
        rows.set(y, { rMin, rMax });
        if (rMin < minX) minX = rMin;
        if (rMax > maxX) maxX = rMax;
      }
    }
    return { rows, minX, maxX };
  };

  ctx.font = fontSpec;
  const leftAdvance = ctx.measureText(left).width;
  const pairAdvance = ctx.measureText(pair).width;
  const rightAdvance = ctx.measureText(right).width;
  const kernDelta = pairAdvance - (leftAdvance + rightAdvance);

  const b1 = getBounds(left, 20);
  const rightOrigin = 20 + leftAdvance + kernDelta;
  const b2 = getBounds(right, rightOrigin);

  if (b1.minX === Infinity || b2.minX === Infinity) return 15;

  let minHorizontalDist = Infinity;
  for (const [y, r1] of b1.rows.entries()) {
    for (let dy = -2; dy <= 2; dy++) {
      const r2 = b2.rows.get(y + dy);
      if (r2) {
        const dist = r2.rMin - r1.rMax;
        if (dist < minHorizontalDist) minHorizontalDist = dist;
      }
    }
  }

  if (minHorizontalDist === Infinity) {
    minHorizontalDist = b2.minX - b1.maxX;
  }

  return Number(((minHorizontalDist / 76) * 100).toFixed(1));
}

function buildCategoryPairs(catId) {
  const seen = new Set();
  const list = [];
  for (const script of state.supportedScripts) {
    const rawPairs = script.pairs[catId] || [];
    for (const pair of rawPairs) {
      if (seen.has(pair)) continue;
      const chars = Array.from(pair);
      if (state.hasCustomFont && !chars.every(isGlyphSupportedByCustomFont)) {
        continue;
      }
      seen.add(pair);
      list.push({ pair, scriptName: script.name });
    }
  }
  return list;
}

function evaluateAllPairs() {
  state.metrics.clear();
  for (const cat of CATEGORIES) {
    const items = buildCategoryPairs(cat.id);
    for (const item of items) {
      const gapRatio = measurePairOpticalGap(item.pair);
      let status = "balanced";
      if (gapRatio <= state.tightThreshold) status = "tight";
      else if (gapRatio >= state.looseThreshold) status = "loose";
      state.metrics.set(item.pair, { gapRatio, status, scriptName: item.scriptName, category: cat.title });
    }
  }
}

function renderScriptBadges() {
  const container = document.getElementById("script-badges");
  container.innerHTML = "";
  for (const script of state.supportedScripts) {
    const badge = document.createElement("span");
    badge.className = "script-badge";
    badge.textContent = script.name;
    container.appendChild(badge);
  }
}

function renderSpecimens() {
  const grid = document.getElementById("specimen-grid");
  grid.innerHTML = "";
  for (const script of state.supportedScripts) {
    const card = document.createElement("article");
    card.className = "specimen-card";
    card.innerHTML = `
      <div class="specimen-meta">
        <span>${script.name}</span>
        <span>Editable</span>
      </div>
      <div class="specimen-heading font-preview" contenteditable="true" spellcheck="false">${script.heading}</div>
      <div class="specimen-body font-preview" contenteditable="true" spellcheck="false">${script.body}</div>
    `;
    grid.appendChild(card);
  }
}

function renderMatrices() {
  const container = document.getElementById("categories-container");
  container.innerHTML = "";

  for (const cat of CATEGORIES) {
    const items = buildCategoryPairs(cat.id);
    if (items.length === 0) continue;

    const section = document.createElement("div");
    section.className = "category-block";
    section.id = `cat-${cat.id}`;

    const header = document.createElement("div");
    header.className = "category-title-row";
    header.innerHTML = `
      <h3 class="category-title">${cat.title}</h3>
      <span class="category-count">${items.length} pairs</span>
    `;
    section.appendChild(header);

    const grid = document.createElement("div");
    grid.className = "pair-grid";

    items.forEach((item, idx) => {
      const info = state.metrics.get(item.pair) || { gapRatio: 15, status: "balanced" };
      const isFlagged = state.flagged.has(item.pair);

      const cell = document.createElement("button");
      cell.type = "button";
      cell.className = "pair-cell";
      if (info.status === "tight") cell.classList.add("is-tight");
      if (info.status === "loose") cell.classList.add("is-loose");
      if (isFlagged) cell.classList.add("is-flagged");

      const showMarker = info.status !== "balanced" || isFlagged;
      cell.innerHTML = `
        ${showMarker ? '<span class="badge-marker"></span>' : ""}
        <span class="pair-glyphs font-preview">${item.pair}</span>
        <span class="pair-info">
          <span>${info.gapRatio}%</span>
        </span>
      `;

      cell.addEventListener("click", () => openLoupeModal(cat.id, idx));
      grid.appendChild(cell);
    });

    section.appendChild(grid);
    container.appendChild(section);
  }
}

function refreshAll() {
  detectSupportedScripts();
  evaluateAllPairs();
  renderScriptBadges();
  renderSpecimens();
  renderMatrices();
}

/* Full-Screen Loupe Modal */
function openLoupeModal(catId, index) {
  state.activeModalCategory = catId;
  state.activeModalIndex = index;
  document.getElementById("loupe-modal").classList.remove("hidden");
  renderLoupeContent();
}

function closeLoupeModal() {
  document.getElementById("loupe-modal").classList.add("hidden");
}

function renderLoupeContent() {
  const strip = document.getElementById("modal-category-strip");
  strip.innerHTML = "";
  for (const cat of CATEGORIES) {
    const items = buildCategoryPairs(cat.id);
    if (items.length === 0) continue;
    const pill = document.createElement("button");
    pill.type = "button";
    pill.className = `cat-pill ${cat.id === state.activeModalCategory ? "active" : ""}`;
    pill.textContent = cat.title;
    pill.addEventListener("click", () => {
      state.activeModalCategory = cat.id;
      state.activeModalIndex = 0;
      renderLoupeContent();
    });
    strip.appendChild(pill);
  }

  const items = buildCategoryPairs(state.activeModalCategory);
  if (items.length === 0) return;
  if (state.activeModalIndex < 0) state.activeModalIndex = items.length - 1;
  if (state.activeModalIndex >= items.length) state.activeModalIndex = 0;

  const current = items[state.activeModalIndex];
  const info = state.metrics.get(current.pair) || { gapRatio: 15, status: "balanced" };
  const chars = Array.from(current.pair);
  const u1 = "U+" + chars[0].codePointAt(0).toString(16).toUpperCase().padStart(4, "0");
  const u2 = "U+" + chars[1].codePointAt(0).toString(16).toUpperCase().padStart(4, "0");

  document.getElementById("loupe-glyphs").textContent = current.pair;
  document.getElementById("loupe-pair-label").textContent = `Pair: ${current.pair} (${u1} ${u2})`;
  document.getElementById("loupe-metric-label").textContent = `Optical Gap: ${info.gapRatio}%`;

  const isFlagged = state.flagged.has(current.pair);
  const badge = document.getElementById("loupe-status-badge");
  if (isFlagged) badge.textContent = "Manually Flagged";
  else if (info.status === "tight") badge.textContent = "Alert: Too Tight / Collision";
  else if (info.status === "loose") badge.textContent = "Alert: Loose Gap";
  else badge.textContent = "Balanced";

  const flagBtn = document.getElementById("toggle-flag-btn");
  flagBtn.textContent = isFlagged ? "Remove Flag [F]" : "Flag Kerning Issue [F]";
}

function toggleActivePairFlag() {
  const items = buildCategoryPairs(state.activeModalCategory);
  const current = items[state.activeModalIndex];
  if (!current) return;
  if (state.flagged.has(current.pair)) state.flagged.delete(current.pair);
  else state.flagged.add(current.pair);
  renderLoupeContent();
  renderMatrices();
}

/* Export JSON & Editor Guide Pop-up */
function buildExportPayload() {
  const flaggedPairs = [];
  for (const [pair, info] of state.metrics.entries()) {
    const isManual = state.flagged.has(pair);
    if (isManual || info.status !== "balanced") {
      const chars = Array.from(pair);
      flaggedPairs.push({
        pair,
        leftChar: chars[0],
        rightChar: chars[1],
        leftUnicode: "U+" + chars[0].codePointAt(0).toString(16).toUpperCase().padStart(4, "0"),
        rightUnicode: "U+" + chars[1].codePointAt(0).toString(16).toUpperCase().padStart(4, "0"),
        script: info.scriptName,
        category: info.category,
        opticalGapPercent: info.gapRatio,
        status: isManual ? "manual_flag" : info.status
      });
    }
  }

  return {
    tool: "KERNLAB",
    exportedAt: new Date().toISOString(),
    fontName: state.fontName,
    supportedScripts: state.supportedScripts.map((s) => s.name),
    thresholds: {
      tightGapPercent: state.tightThreshold,
      looseGapPercent: state.looseThreshold
    },
    totalFlagged: flaggedPairs.length,
    flaggedPairs
  };
}

function openExportGuideModal() {
  const payload = buildExportPayload();
  let autoCount = 0;
  for (const info of state.metrics.values()) {
    if (info.status !== "balanced") autoCount++;
  }

  document.getElementById("export-auto-count").textContent = autoCount;
  document.getElementById("export-flag-count").textContent = state.flagged.size;
  document.getElementById("export-script-count").textContent = state.supportedScripts.length;
  document.getElementById("json-preview-code").textContent = JSON.stringify(payload, null, 2);

  document.getElementById("export-modal").classList.remove("hidden");
}

function closeExportGuideModal() {
  document.getElementById("export-modal").classList.add("hidden");
}

function downloadJsonFile() {
  const payload = buildExportPayload();
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "kernlab-qa.json";
  a.click();
  URL.revokeObjectURL(url);
  closeExportGuideModal();
}

/* Font Upload Handler */
async function handleFontFile(file) {
  if (!file) return;
  try {
    const buffer = await file.arrayBuffer();
    const familyName = "KernLabCustom_" + Date.now();
    const fontFace = new FontFace(familyName, buffer);
    await fontFace.load();
    document.fonts.add(fontFace);

    state.fontFamily = familyName;
    state.fontName = file.name;
    state.hasCustomFont = true;
    state.flagged.clear();

    document.documentElement.style.setProperty("--font-specimen", `"${familyName}"`);
    document.getElementById("font-status").textContent = file.name;
    refreshAll();
  } catch (err) {
    alert("Could not load font file. Please verify it is a valid .otf, .ttf, .woff, or .woff2 file.");
  }
}

/* Event Listeners */
document.getElementById("font-upload").addEventListener("change", (e) => {
  handleFontFile(e.target.files[0]);
});

window.addEventListener("dragover", (e) => {
  e.preventDefault();
  document.getElementById("drop-overlay").classList.remove("hidden");
});

document.getElementById("drop-overlay").addEventListener("dragleave", (e) => {
  if (e.target.id === "drop-overlay") {
    document.getElementById("drop-overlay").classList.add("hidden");
  }
});

window.addEventListener("drop", (e) => {
  e.preventDefault();
  document.getElementById("drop-overlay").classList.add("hidden");
  if (e.dataTransfer.files && e.dataTransfer.files[0]) {
    handleFontFile(e.dataTransfer.files[0]);
  }
});

document.getElementById("theme-toggle").addEventListener("click", () => {
  const html = document.documentElement;
  html.dataset.theme = html.dataset.theme === "dark" ? "light" : "dark";
});

document.getElementById("size-slider").addEventListener("input", (e) => {
  state.previewSize = Number(e.target.value);
  document.getElementById("size-val").textContent = `${state.previewSize}px`;
  document.documentElement.style.setProperty("--preview-size", `${state.previewSize}px`);
});

document.getElementById("tracking-slider").addEventListener("input", (e) => {
  state.tracking = Number(e.target.value);
  document.getElementById("tracking-val").textContent = `${state.tracking}em`;
  document.documentElement.style.setProperty("--preview-tracking", `${state.tracking}em`);
});

document.getElementById("tight-slider").addEventListener("input", (e) => {
  state.tightThreshold = Number(e.target.value);
  document.getElementById("tight-val").textContent = `${state.tightThreshold}%`;
  evaluateAllPairs();
  renderMatrices();
});

document.getElementById("loose-slider").addEventListener("input", (e) => {
  state.looseThreshold = Number(e.target.value);
  document.getElementById("loose-val").textContent = `${state.looseThreshold}%`;
  evaluateAllPairs();
  renderMatrices();
});

/* Modal Wiring */
document.getElementById("close-loupe").addEventListener("click", closeLoupeModal);
document.getElementById("loupe-backdrop").addEventListener("click", closeLoupeModal);
document.getElementById("prev-pair").addEventListener("click", () => {
  state.activeModalIndex--;
  renderLoupeContent();
});
document.getElementById("next-pair").addEventListener("click", () => {
  state.activeModalIndex++;
  renderLoupeContent();
});
document.getElementById("toggle-flag-btn").addEventListener("click", toggleActivePairFlag);

document.getElementById("open-export-guide").addEventListener("click", openExportGuideModal);
document.getElementById("close-export-modal").addEventListener("click", closeExportGuideModal);
document.getElementById("cancel-export-btn").addEventListener("click", closeExportGuideModal);
document.getElementById("export-backdrop").addEventListener("click", closeExportGuideModal);
document.getElementById("confirm-download-json").addEventListener("click", downloadJsonFile);

document.getElementById("copy-json-btn").addEventListener("click", async () => {
  const code = document.getElementById("json-preview-code").textContent;
  await navigator.clipboard.writeText(code);
  const btn = document.getElementById("copy-json-btn");
  btn.textContent = "Copied!";
  setTimeout(() => (btn.textContent = "Copy JSON"), 1500);
});

window.addEventListener("keydown", (e) => {
  const loupeOpen = !document.getElementById("loupe-modal").classList.contains("hidden");
  const exportOpen = !document.getElementById("export-modal").classList.contains("hidden");

  if (e.key === "Escape") {
    if (loupeOpen) closeLoupeModal();
    if (exportOpen) closeExportGuideModal();
  }

  if (loupeOpen) {
    if (e.key === "ArrowLeft") {
      state.activeModalIndex--;
      renderLoupeContent();
    } else if (e.key === "ArrowRight") {
      state.activeModalIndex++;
      renderLoupeContent();
    } else if (e.key.toLowerCase() === "f") {
      toggleActivePairFlag();
    }
  }
});

// Initialize
refreshAll();
