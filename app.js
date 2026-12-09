const PAIR_CATEGORIES = {
  "Uppercase": [
    "AV", "AW", "AT", "AY", "FA", "LT", "LV", "LW", "LY", "OA",
    "OV", "OW", "OY", "PA", "TA", "TO", "VA", "VO", "WA", "WO",
    "YA", "YO", "AC", "AG", "AO", "AQ", "AU", "DA", "DV", "DW",
    "KA", "KO", "KU", "KY", "RT", "RV", "RW", "RY", "UA", "XA"
  ],
  "Lowercase": [
    "av", "aw", "ay", "fa", "fe", "fo", "fr", "ft", "fu", "fy",
    "ke", "ko", "ku", "ky", "ov", "ow", "ox", "oy", "pa", "pe",
    "po", "ra", "re", "ro", "rt", "ru", "ry", "ta", "te", "to",
    "tr", "tu", "tw", "ty", "va", "ve", "vo", "wa", "we", "wo"
  ],
  "Uppercase + Lowercase": [
    "Av", "Aw", "Ay", "Fa", "Fe", "Fo", "Fr", "Ja", "Je", "Jo",
    "Ka", "Ke", "Ko", "Ku", "Ky", "Pa", "Pe", "Po", "Ta", "Te",
    "To", "Tr", "Tu", "Tw", "Ty", "Va", "Ve", "Vi", "Vo", "Vu",
    "Wa", "We", "Wi", "Wo", "Wu", "Ya", "Ye", "Yi", "Yo", "Yu"
  ],
  "Punctuation & Numerals": [
    "A.", "A,", "F.", "F,", "L.", "P.", "P,", "T.", "T,", "V.",
    "V,", "W.", "W,", "Y.", "Y,", "r.", "r,", "v.", "v,", "w.",
    "y.", "“A", "“T", "“V", "“W", "“Y", "A”", "T”", "V”", "W”",
    "11", "17", "71", "74", "41", "47", "70", "07", "27", "79"
  ]
};

const MULTILINGUAL_SPECIMENS = [
  {
    id: "en",
    name: "English (Latin Basic)",
    probe: "HAMBURGEVONS",
    heading: "WAVEFORM TYPOGRAPHY & OPTICAL RHYTHM",
    paragraph: "Avoid awkward gaps around uppercase diagonals like AV, To, Wa, and Yo while reading long editorial paragraphs."
  },
  {
    id: "de-fr-es",
    name: "Western European (Diacritics)",
    probe: "ÄÖÜÉÈÊÇÑß",
    heading: "ÄRGERLICHE LÜCKEN & ÉLÉGANCE TYPOGRAPHIQUE",
    paragraph: "Vögel fliegen über Köln; L’élève étudie à côté du café; El niño español juega con Año Nuevo."
  },
  {
    id: "pl-cs",
    name: "Central European (Latin Extended)",
    probe: "ĄĆĘŁŃÓŚŹŻŘŠŽ",
    heading: "ŻÓŁTA ŁÓDŹ & PŘÍLIŠ ŽLUŤOUČKÝ KŮŇ",
    paragraph: "Zażółć gęślą jaźń w środku dnia. Příliš žluťoučký kůň úpěl ďábelské ódy na typografii."
  },
  {
    id: "cyrillic",
    name: "Cyrillic (Russian / Ukrainian)",
    probe: "АБВГДЕЖЗИЙКЛМНОПРСТУФХЦЧШЩЪЫЬЭЮЯ",
    heading: "ТИПОГРАФИКА И КЕРНИНГОВЫЕ ПАРЫ",
    paragraph: "Съешь ещё этих мягких французских булок, да выпей чаю. В чащах юга жил бы цитрус? Да, но фальшивый экземпляр!"
  },
  {
    id: "greek",
    name: "Greek",
    probe: "ΑΒΓΔΕΖΗΘΙΚΛΜΝΞΟΠΡΣΤΥΦΧΨΩ",
    heading: "ΤΥΠΟΓΡΑΦΙΑ ΚΑΙ ΟΠΤΙΚΗ ΙΣΟΡΡΟΠΙΑ",
    paragraph: "Ξεσκεπάζω την ψυχοφθόρα βδελυγμία. Η σωστή απόσταση μεταξύ των γραμμάτων βελτιώνει την αναγνωσιμότητα."
  },
  {
    id: "tr",
    name: "Turkish",
    probe: "ĞÜŞİÖÇğüşiöç",
    heading: "TÜRKÇE TİPOGRAFİ VE HARF ARALIĞI",
    paragraph: "Pijamalı hasta yağız şoföre çabucak güvendi. Optikal denge her dilde tutarlı okuma sağlar."
  }
];

const state = {
  fontName: "System Sans",
  fontFamily: "system-ui, -apple-system, sans-serif",
  filterErrorsOnly: false,
  flaggedPairs: new Set(),
  evaluations: new Map(),
  activeModalCategory: null,
  activeModalIndex: 0
};

const canvas = document.createElement("canvas");
const ctx = canvas.getContext("2d");

function measureOpticalGap(pair, fontFamily) {
  const size = 120;
  ctx.font = `${size}px ${fontFamily}`;
  const c1 = pair[0];
  const c2 = pair[1];
  const w1 = ctx.measureText(c1).width;
  const w2 = ctx.measureText(c2).width;
  const wPair = ctx.measureText(pair).width;
  const kernDelta = wPair - (w1 + w2);

  // Render ink bounding boxes to check visual collision or wide air gap
  canvas.width = Math.ceil(wPair + 80);
  canvas.height = 180;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = `${size}px ${fontFamily}`;
  ctx.fillStyle = "#000";
  ctx.textBaseline = "alphabetic";
  ctx.fillText(pair, 20, 130);

  const img = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
  const cols = new Uint8Array(canvas.width);
  for (let y = 0; y < canvas.height; y++) {
    for (let x = 0; x < canvas.width; x++) {
      if (img[(y * canvas.width + x) * 4 + 3] > 25) {
        cols[x] = 1;
      }
    }
  }

  // Count internal blank columns between first ink and last ink
  let firstInk = -1, lastInk = -1;
  for (let x = 0; x < cols.length; x++) {
    if (cols[x]) {
      if (firstInk === -1) firstInk = x;
      lastInk = x;
    }
  }

  let maxGap = 0, currentGap = 0;
  if (firstInk !== -1 && lastInk !== -1) {
    for (let x = firstInk; x <= lastInk; x++) {
      if (!cols[x]) {
        currentGap++;
        if (currentGap > maxGap) maxGap = currentGap;
      } else {
        currentGap = 0;
      }
    }
  }

  const normalizedGap = +(maxGap / size).toFixed(3);
  const normalizedKern = +(kernDelta / size).toFixed(3);

  let status = "ok";
  let label = "OK";
  if (maxGap <= 1 && firstInk !== -1) {
    status = "tight";
    label = "COLLISION";
  } else if (normalizedGap > 0.165) {
    status = "loose";
    label = "WIDE GAP";
  }

  return {
    pair,
    status,
    label,
    normalizedGap,
    normalizedKern
  };
}

function isScriptSupported(probe, fontFamily) {
  // Compare pixel rendering against a blank/missing glyph signature
  const size = 42;
  canvas.width = 420;
  canvas.height = 70;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = `${size}px ${fontFamily}, "AdobeBlank", monospace`;
  ctx.fillStyle = "#000";
  ctx.fillText(probe, 10, 50);
  const dataA = ctx.getImageData(0, 0, canvas.width, canvas.height).data;

  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.font = `${size}px monospace`;
  ctx.fillText(probe, 10, 50);
  const dataB = ctx.getImageData(0, 0, canvas.width, canvas.height).data;

  let diffPixels = 0;
  let inkPixels = 0;
  for (let i = 3; i < dataA.length; i += 4) {
    if (dataA[i] > 20) inkPixels++;
    if (Math.abs(dataA[i] - dataB[i]) > 20) diffPixels++;
  }

  if (state.fontName === "System Sans") return probe === "HAMBURGEVONS" || probe === "ÄÖÜÉÈÊÇÑß";
  return inkPixels > 40 && diffPixels > 15;
}

function renderSpecimens() {
  const pillsEl = document.getElementById("lang-pills");
  const listEl = document.getElementById("specimen-list");
  const supportBadge = document.getElementById("glyph-support");

  pillsEl.innerHTML = "";
  listEl.innerHTML = "";

  const supportedNames = [];

  MULTILINGUAL_SPECIMENS.forEach((spec) => {
    const supported = isScriptSupported(spec.probe, state.fontFamily);
    if (supported) supportedNames.push(spec.name.split(" ")[0]);

    const pill = document.createElement("span");
    pill.className = `lang-pill ${supported ? "supported" : "unsupported"}`;
    pill.textContent = `${supported ? "✓" : "✕"} ${spec.name}`;
    pillsEl.appendChild(pill);

    if (supported) {
      const card = document.createElement("article");
      card.className = "specimen-card";
      card.innerHTML = `
        <div class="specimen-card-top">
          <span>${spec.name}</span>
          <span>Editable Specimen</span>
        </div>
        <div class="specimen-heading" contenteditable="true" spellcheck="false">${spec.heading}</div>
        <p class="specimen-body" contenteditable="true" spellcheck="false">${spec.paragraph}</p>
      `;
      listEl.appendChild(card);
    }
  });

  supportBadge.textContent = `Detected Scripts: ${supportedNames.join(", ") || "Latin Basic"}`;
}

function renderAllPairs() {
  let totalErrors = 0;

  Object.entries(PAIR_CATEGORIES).forEach(([category, pairs]) => {
    const grid = document.getElementById(`grid-${category}`);
    const statsEl = document.getElementById(`stats-${category}`);
    grid.innerHTML = "";

    let catErrors = 0;

    pairs.forEach((pair, idx) => {
      const evalData = measureOpticalGap(pair, state.fontFamily);
      state.evaluations.set(`${category}:${pair}`, evalData);

      const isFlagged = state.flaggedPairs.has(pair);
      const isError = evalData.status !== "ok" || isFlagged;
      if (isError) {
        catErrors++;
        totalErrors++;
      }

      const card = document.createElement("button");
      card.type = "button";
      card.className = `pair-card status-${evalData.status} ${isFlagged ? "flagged" : ""}`;
      if (state.filterErrorsOnly && !isError) {
        card.classList.add("hidden-by-filter");
      }

      card.innerHTML = `
        <span class="pair-glyph">${pair}</span>
        <div class="pair-footer">
          <span>${pair}</span>
          <span class="pair-tag">${isFlagged ? "FLAGGED" : evalData.label}</span>
        </div>
      `;

      card.addEventListener("click", () => openPairModal(category, idx));
      grid.appendChild(card);
    });

    statsEl.textContent = `${pairs.length} pairs • ${catErrors} highlighted`;
  });

  document.getElementById("error-count").textContent = totalErrors;
}

function buildContextWords(pair) {
  const samples = [
    `H${pair}O`,
    `n${pair}n`,
    `${pair}ation`,
    `re${pair}ing`,
    `OVER${pair.toUpperCase()}FLOW`
  ];
  return samples;
}

function openPairModal(category, index) {
  state.activeModalCategory = category;
  state.activeModalIndex = index;

  const modal = document.getElementById("pair-modal");
  modal.classList.remove("hidden");
  document.body.style.overflow = "hidden";

  renderModalContent();
}

function closePairModal() {
  document.getElementById("pair-modal").classList.add("hidden");
  document.body.style.overflow = "";
}

function renderModalContent() {
  const category = state.activeModalCategory;
  const pairs = PAIR_CATEGORIES[category];
  const pair = pairs[state.activeModalIndex];
  const evalData = state.evaluations.get(`${category}:${pair}`);
  const isFlagged = state.flaggedPairs.has(pair);

  document.getElementById("modal-category-label").textContent = `${category} — All ${pairs.length} Pairs`;
  document.getElementById("modal-title").textContent = `Pair Inspector: "${pair}"`;
  document.getElementById("modal-metrics").textContent =
    `Optical Gap Ratio: ${evalData.normalizedGap} | Kern Delta: ${evalData.normalizedKern}em | Status: ${isFlagged ? "MANUALLY FLAGGED" : evalData.label}`;

  const flagBtn = document.getElementById("modal-flag-btn");
  flagBtn.textContent = isFlagged ? "Unflag Pair" : "Flag Error";

  const loupeEl = document.getElementById("loupe-glyphs");
  loupeEl.textContent = pair;

  const contextList = document.getElementById("modal-context-list");
  contextList.innerHTML = buildContextWords(pair)
    .map((word) => `<span>${word}</span>`)
    .join("");

  // Populate top strip with all pairs from the clicked section
  const strip = document.getElementById("modal-section-strip");
  strip.innerHTML = "";
  pairs.forEach((p, i) => {
    const pEval = state.evaluations.get(`${category}:${p}`);
    const hasErr = pEval.status !== "ok" || state.flaggedPairs.has(p);
    const chip = document.createElement("button");
    chip.type = "button";
    chip.className = `strip-chip ${i === state.activeModalIndex ? "active" : ""} ${hasErr ? "has-error" : ""}`;
    chip.textContent = p;
    chip.addEventListener("click", () => {
      state.activeModalIndex = i;
      renderModalContent();
    });
    strip.appendChild(chip);
    if (i === state.activeModalIndex) {
      requestAnimationFrame(() => chip.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" }));
    }
  });
}

async function handleFontFile(file) {
  if (!file) return;
  const buffer = await file.arrayBuffer();
  const customName = `UploadedFont_${Date.now()}`;
  const face = new FontFace(customName, buffer);
  await face.load();
  document.fonts.add(face);

  state.fontName = file.name;
  state.fontFamily = `"${customName}", sans-serif`;
  document.documentElement.style.setProperty("--test-font", state.fontFamily);
  document.getElementById("font-name").textContent = `Active Font: ${file.name}`;

  renderSpecimens();
  renderAllPairs();
}

// Event Listeners
document.getElementById("font-upload").addEventListener("change", (e) => {
  handleFontFile(e.target.files[0]);
});

const dropZone = document.getElementById("drop-zone");
["dragenter", "dragover"].forEach((evt) => {
  window.addEventListener(evt, (e) => {
    e.preventDefault();
    dropZone.classList.add("dragover");
  });
});
["dragleave", "drop"].forEach((evt) => {
  window.addEventListener(evt, (e) => {
    e.preventDefault();
    dropZone.classList.remove("dragover");
  });
});
window.addEventListener("drop", (e) => {
  if (e.dataTransfer?.files?.length) {
    handleFontFile(e.dataTransfer.files[0]);
  }
});

document.getElementById("size-slider").addEventListener("input", (e) => {
  const val = `${e.target.value}px`;
  document.getElementById("size-val").textContent = val;
  document.documentElement.style.setProperty("--test-size", val);
});

document.getElementById("tracking-slider").addEventListener("input", (e) => {
  const val = `${e.target.value}em`;
  document.getElementById("tracking-val").textContent = val;
  document.documentElement.style.setProperty("--test-tracking", val);
});

document.getElementById("filter-errors-btn").addEventListener("click", (e) => {
  state.filterErrorsOnly = !state.filterErrorsOnly;
  e.currentTarget.setAttribute("aria-pressed", String(state.filterErrorsOnly));
  renderAllPairs();
});

document.getElementById("theme-toggle").addEventListener("click", () => {
  const root = document.documentElement;
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  root.setAttribute("data-theme", next);
});

document.getElementById("export-btn").addEventListener("click", () => {
  const report = {
    font: state.fontName,
    generatedAt: new Date().toISOString(),
    flaggedPairs: Array.from(state.flaggedPairs),
    detectedIssues: Array.from(state.evaluations.values()).filter(
      (item) => item.status !== "ok" || state.flaggedPairs.has(item.pair)
    )
  };
  const blob = new Blob([JSON.stringify(report, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `kerning-qa-report-${state.fontName.replace(/\.[^.]+$/, "")}.json`;
  a.click();
  URL.revokeObjectURL(url);
});

// Modal Controls
document.getElementById("modal-close").addEventListener("click", closePairModal);
document.getElementById("modal-close-bg").addEventListener("click", closePairModal);

document.getElementById("modal-prev").addEventListener("click", () => {
  const pairs = PAIR_CATEGORIES[state.activeModalCategory];
  state.activeModalIndex = (state.activeModalIndex - 1 + pairs.length) % pairs.length;
  renderModalContent();
});

document.getElementById("modal-next").addEventListener("click", () => {
  const pairs = PAIR_CATEGORIES[state.activeModalCategory];
  state.activeModalIndex = (state.activeModalIndex + 1) % pairs.length;
  renderModalContent();
});

document.getElementById("modal-flag-btn").addEventListener("click", () => {
  const pair = PAIR_CATEGORIES[state.activeModalCategory][state.activeModalIndex];
  if (state.flaggedPairs.has(pair)) {
    state.flaggedPairs.delete(pair);
  } else {
    state.flaggedPairs.add(pair);
  }
  renderAllPairs();
  renderModalContent();
});

window.addEventListener("keydown", (e) => {
  if (document.getElementById("pair-modal").classList.contains("hidden")) return;
  if (e.key === "Escape") closePairModal();
  if (e.key === "ArrowLeft") document.getElementById("modal-prev").click();
  if (e.key === "ArrowRight") document.getElementById("modal-next").click();
});

// Initial Render
renderSpecimens();
renderAllPairs();
