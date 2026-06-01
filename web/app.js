// ===================================================================
// SVG Icons (inline from figmaFiles)
// ===================================================================

const ICONS = {
  leaf: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6.8291 17.0806C13.9002 21.3232 19.557 15.6663 18.8499 5.0598C8.24352 4.35269 2.58692 10.0097 6.8291 17.0806ZM6.8291 17.0806C6.82902 17.0805 6.82918 17.0807 6.8291 17.0806ZM6.8291 17.0806L5 18.909M6.8291 17.0806L10.6569 13.2522" stroke="#408E53" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  plus: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M8 12H12M12 12H16M12 12V16M12 12V8M4 16.8V7.2C4 6.08 4 5.52 4.218 5.092C4.41 4.715 4.715 4.41 5.092 4.218C5.52 4 6.08 4 7.2 4H16.8C17.92 4 18.48 4 18.908 4.218C19.284 4.41 19.59 4.715 19.782 5.092C20 5.52 20 6.08 20 7.2V16.8C20 17.92 20 18.48 19.782 18.908C19.59 19.284 19.284 19.59 18.908 19.782C18.48 20 17.92 20 16.8 20H7.2C6.08 20 5.52 20 5.092 19.782C4.715 19.59 4.41 19.284 4.218 18.908C4 18.48 4 17.92 4 16.8Z" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  upload: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M12 18V12M12 12L9 14M12 12L15 14M13 3H8.2C7.08 3 6.52 3 6.092 3.218C5.715 3.41 5.41 3.715 5.218 4.092C5 4.52 5 5.08 5 6.2V17.8C5 18.92 5 19.48 5.218 19.908C5.41 20.284 5.715 20.59 6.092 20.782C6.52 21 7.08 21 8.2 21H15.8C16.92 21 17.48 21 17.907 20.782C18.284 20.59 18.59 20.284 18.782 19.908C19 19.48 19 18.92 19 17.8V9M13 3C13.286 3.003 13.466 3.014 13.639 3.055C13.843 3.104 14.038 3.185 14.217 3.295C14.419 3.419 14.592 3.592 14.938 3.938L18.063 7.063C18.409 7.409 18.581 7.581 18.705 7.783C18.814 7.962 18.895 8.157 18.944 8.361C18.986 8.534 18.996 8.715 18.999 9M13 3V5.8C13 6.92 13 7.48 13.218 7.908C13.41 8.284 13.715 8.59 14.092 8.782C14.52 9 15.08 9 16.2 9H19" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  check: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M6 12L10.243 16.243L18.727 7.757" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
  search: `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M15 15L21 21M10 17C6.134 17 3 13.866 3 10C3 6.134 6.134 3 10 3C13.866 3 17 6.134 17 10C17 13.866 13.866 17 10 17Z" stroke="#408E53" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
  </svg>`,
};

// Default plot colours from Figma spec
const PLOT_COLORS = [
  "#F3534A", "#FF853E", "#FFBB3E", "#3A8844",
  "#43A1BC", "#9068A9", "#F9A5D7",
];

const CELL = {
  UNASSIGNED: 0,
  INVALID: 255,
  FIRST_PLOT_ID: 1,
  LAST_PLOT_ID: 254,
};

const DEFAULTS = {
  GRID_WIDTH: 10,
  GRID_HEIGHT: 10,
  CELL_SIZE: 30,
  BG_OPACITY: 40,
  BG_WIDTH: 500,
  MAX_BG_WIDTH: 600,
  BG_VIEWPORT_MARGIN: 100,
  REQUEST_TIMEOUT_MS: 15000,
};

const CELL_SIZE_LIMITS = {
  MIN: 16,
  MAX: 80,
  STEP: 4,
};

const DIRECTIONS = Object.freeze([
  [-1, 0],
  [1, 0],
  [0, -1],
  [0, 1],
]);

const PAINT_BATCH_SIZE = 2000;
const FARM_FILE_TIMEOUT_MS = 30000;
const PLOT_LABEL_LENGTH = 4;
const PLANT_HEADER_LENGTH = 8;
const HASH_MULTIPLIER = 31;
const HEX_BASE = 16;
const DEFAULT_SELECTED_PLANTS = ["Tomatoes", "Lettuce", "Radish", "Cucumbers", "Corn", "Onions"];
const MIN_GRID_OPACITY = 0.08;
const PERCENT = 100;
const SUGGESTIONS_MAX_DAY = 364;

// ===================================================================
// State
// ===================================================================

const state = {
  width: 0,
  height: 0,
  cells: [],
  cellSize: DEFAULTS.CELL_SIZE,
  bgDataUrl: null,
  bgOpacity: DEFAULTS.BG_OPACITY,
  bgImgWidth: DEFAULTS.BG_WIDTH,
  mainBgVisible: false,
};

// Plot metadata (id -> { name, color })
let plotMeta = {};
let selectedPlotId = null;

// Clear mode is driven by the "Clear Cell" option in the Paint Tool group.
function isClearMode() {
  return getPlotTool() === "clear";
}
// Switch the paint tool back to Brush if Clear is currently active.
function resetClearTool() {
  const clearRadio = document.querySelector('input[name="plot-tool"][value="clear"]');
  if (clearRadio && clearRadio.checked) {
    const brush = document.querySelector('input[name="plot-tool"][value="brush"]');
    if (brush) brush.checked = true;
  }
}

// Paint state
let isPainting = false;
let activeGrid = null;
let pending = new Map();
let flushInFlight = null;

// Plants & planner
let availablePlants = [];
let selectedPlants = [];
let currentPlan = null;
let historyPlans = [];
let activeHistoryDate = null;
let highlightedPlotId = null;

// ===================================================================
// Helpers
// ===================================================================

async function postJson(url, payload, options = {}) {
  const timeoutMs = options.timeoutMs;
  const controller = timeoutMs ? new AbortController() : null;
  const timer = timeoutMs ? setTimeout(() => controller.abort(), timeoutMs) : null;
  let res;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller ? controller.signal : undefined,
    });
  } catch (err) {
    if (err && err.name === "AbortError") throw new Error("Request timed out");
    throw err;
  } finally {
    if (timer) clearTimeout(timer);
  }
  const text = await res.text();
  let data = null;
  if (text) {
    try { data = JSON.parse(text); }
    catch { if (!res.ok) throw new Error(text); throw new Error("Invalid JSON response"); }
  }
  if (!res.ok) {
    const msg = data && data.error ? data.error : (text || `${res.status} ${res.statusText}`);
    throw new Error(msg);
  }
  if (data && data.error) throw new Error(data.error);
  return data;
}

async function fetchBlobWithTimeout(url, options = {}, timeoutMs = null) {
  const controller = timeoutMs ? new AbortController() : null;
  const timer = timeoutMs ? setTimeout(() => controller.abort(), timeoutMs) : null;
  let res;
  try {
    res = await fetch(url, { ...options, signal: controller ? controller.signal : undefined });
    if (!res.ok) {
      const text = await res.text();
      let msg = `${res.status} ${res.statusText}`;
      try { const d = JSON.parse(text); if (d && d.error) msg = d.error; } catch {}
      throw new Error(msg);
    }
    return await res.blob();
  } catch (err) {
    if (err && err.name === "AbortError") throw new Error("Request timed out");
    throw err;
  } finally {
    if (timer) clearTimeout(timer);
  }
}

function plotColor(id) {
  const meta = plotMeta[id];
  const color = meta?.color || PLOT_COLORS[(id - 1) % PLOT_COLORS.length];
  const hex = color.replace('#', '');
  const r = parseInt(hex.substring(0, 2), HEX_BASE);
  const g = parseInt(hex.substring(2, 4), HEX_BASE);
  const b = parseInt(hex.substring(4, 6), HEX_BASE);
  return `rgba(${r}, ${g}, ${b}, 0.7)`;
}

function plantColor(name) {
  let h = 0;
  for (let i = 0; i < name.length; i++) h = (h * HASH_MULTIPLIER + name.charCodeAt(i)) & 0xffff;
  return `hsla(${h % 360}, 55%, 55%, 0.7)`;
}

function plotName(id) {
  return plotMeta[id]?.name || `Plot ${id}`;
}

function isInvalidCell(value) {
  return value === CELL.INVALID;
}

function isUnassignedCell(value) {
  return value === CELL.UNASSIGNED;
}

function isPlotCell(value) {
  return value >= CELL.FIRST_PLOT_ID && value <= CELL.LAST_PLOT_ID;
}

function cellIsInBounds(row, col) {
  return row >= 0 && col >= 0 && row < state.height && col < state.width;
}

function parseGridDimension(value, fallback) {
  const parsed = parseInt(value, 10);
  return Number.isFinite(parsed) && parsed > 0 ? parsed : fallback;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function fillRegionLocal(row, col, value) {
  if (!cellIsInBounds(row, col)) return [];
  const target = state.cells[row][col];
  if (target === value) return [];
  const q = [[row, col]];
  const changed = [];
  state.cells[row][col] = value;
  changed.push([row, col]);
  for (let i = 0; i < q.length; i++) {
    const [r, c] = q[i];
    for (const [dr, dc] of DIRECTIONS) {
      const nr = r + dr, nc = c + dc;
      if (cellIsInBounds(nr, nc) && state.cells[nr][nc] === target) {
        state.cells[nr][nc] = value;
        changed.push([nr, nc]);
        q.push([nr, nc]);
      }
    }
  }
  return changed;
}

function dayToDate(dayOfYear, year) {
  const d = new Date(year, 0, 1);
  d.setDate(d.getDate() + dayOfYear);
  return d;
}

function isoDate(d) {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

function getPlotInfo() {
  const plots = {};
  for (let r = 0; r < state.height; r++) {
    for (let c = 0; c < state.width; c++) {
      const v = state.cells[r][c];
      if (isPlotCell(v)) plots[v] = (plots[v] || 0) + 1;
    }
  }
  return plots;
}

function getNextPlotId() {
  const plots = getPlotInfo();
  for (let id = CELL.FIRST_PLOT_ID; id <= CELL.LAST_PLOT_ID; id++) {
    if (!plots[id]) return id;
  }
  return null;
}

function ensurePlotMeta(id) {
  if (!plotMeta[id]) {
    plotMeta[id] = {
      name: `Plot ${id}`,
      color: PLOT_COLORS[(id - 1) % PLOT_COLORS.length],
    };
  }
}

function ensurePlotMetaForCurrentGrid() {
  for (const id of Object.keys(getPlotInfo())) ensurePlotMeta(Number(id));
}

function applyFarmMetadata(meta = {}) {
  if ("cellSize" in meta) state.cellSize = meta.cellSize;
  if ("bgOpacity" in meta) state.bgOpacity = meta.bgOpacity;
  if ("bgImgWidth" in meta) state.bgImgWidth = meta.bgImgWidth;
  if ("mainBgVisible" in meta) state.mainBgVisible = meta.mainBgVisible;
  if ("selectedPlants" in meta) selectedPlants = meta.selectedPlants;
  if ("selectedPlotId" in meta) selectedPlotId = meta.selectedPlotId;
  if ("plotMeta" in meta) plotMeta = meta.plotMeta;
}

function applyImportedFarm(data) {
  state.width = data.grid.width;
  state.height = data.grid.height;
  state.cells = data.grid.cells;
  applyFarmMetadata(data.metadata || {});
  state.bgDataUrl = data.background || null;
  ensurePlotMetaForCurrentGrid();
}

function pageForCurrentFarm() {
  if (hasPlotCells()) return "page-main";
  if (hasFarmCells()) return "page-plots";
  return "page-farm-area";
}

function buildFarmExportPayload() {
  return {
    metadata: {
      cellSize: state.cellSize,
      bgOpacity: state.bgOpacity,
      bgImgWidth: state.bgImgWidth,
      mainBgVisible: state.mainBgVisible,
      selectedPlants,
      plotMeta,
      selectedPlotId,
    },
    grid: { width: state.width, height: state.height, cells: state.cells },
    background: state.bgDataUrl,
  };
}

function readAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result);
    reader.onerror = () => reject(reader.error || new Error("Could not read file"));
    reader.readAsDataURL(file);
  });
}

function renderEmptyMessage(container, message) {
  const el = document.createElement("div");
  el.className = "empty-message";
  el.textContent = message;
  container.replaceChildren(el);
}

function getShapeTool() {
  const el = document.querySelector('input[name="shape-tool"]:checked');
  return el ? el.value : "brush";
}

function getShapePaint() {
  const el = document.querySelector('input[name="shape-paint"]:checked');
  return el ? el.value : "farm";
}

function getPlotTool() {
  const el = document.querySelector('input[name="plot-tool"]:checked');
  return el ? el.value : "brush";
}

// ===================================================================
// Server communication
// ===================================================================

async function fetchGrid() {
  const data = await (await fetch("/api/grid")).json();
  state.width = data.width;
  state.height = data.height;
  state.cells = data.cells;
  ensurePlotMetaForCurrentGrid();
}

async function fetchPlants() {
  const data = await (await fetch("/api/plants")).json();
  availablePlants = data.plants;
}

async function fetchHistory() {
  try {
    const data = await (await fetch("/api/history")).json();
    historyPlans = data.plans || [];
  } catch { historyPlans = []; }
}

function queueCell(row, col, value) {
  pending.set(`${row},${col}`, { row, col, value });
}

async function flushPending(options = {}) {
  if (flushInFlight) await flushInFlight;
  if (pending.size === 0) return;
  const cells = [...pending.values()];
  pending.clear();
  const timeoutMs = options.timeoutMs ?? DEFAULTS.REQUEST_TIMEOUT_MS;
  const req = (async () => {
    for (let i = 0; i < cells.length; i += PAINT_BATCH_SIZE) {
      await postJson("/api/paint", { cells: cells.slice(i, i + PAINT_BATCH_SIZE) }, { timeoutMs });
    }
  })();
  flushInFlight = req;
  try { await req; }
  catch (err) {
    for (const cell of cells) pending.set(`${cell.row},${cell.col}`, cell);
    throw err;
  } finally {
    if (flushInFlight === req) flushInFlight = null;
  }
}

// ===================================================================
// Page navigation
// ===================================================================

function showPage(pageId) {
  document.querySelectorAll(".page").forEach(p => p.classList.remove("active"));
  const page = document.getElementById(pageId);
  if (page) page.classList.add("active");

  // Show .farm import/export once a working grid exists.
  const fileBar = document.getElementById("file-bar");
  fileBar.hidden = (
    pageId === "page-start" ||
    pageId === "page-suggestions" ||
    !state.width ||
    !state.height
  );

  // Render on switch
  if (pageId === "page-farm-area") { syncFarmAreaControls(); renderFarmAreaGrid(); }
  if (pageId === "page-plots") { renderPlotsGrid(); renderPlotLegend(); }
  if (pageId === "page-main") { renderMainGrid(); renderHistoryTree(); }
  if (pageId === "page-suggestions") { renderSuggestionsGrid(); renderPlantSelect(); renderPlantList(); }
}

// ===================================================================
// Inject SVG icons into DOM
// ===================================================================

function injectIcons() {
  // Logos - use rasterye.svg instead of leaf icon
  for (const id of ["logo-farm-area", "logo-plots", "logo-main"]) {
    const el = document.getElementById(id);
    el.innerHTML = '<img src="/figmaFiles/rasterye.svg" alt="Rasterye" />';
  }
  // Button icons
  const iconMap = {
    "icon-create": ICONS.upload,
    "icon-import": ICONS.upload,
    "icon-proceed-area": ICONS.check,
    "icon-proceed-plots": ICONS.check,
    "icon-add-plot": ICONS.plus,
    "icon-suggestions": ICONS.leaf,
    "icon-search": ICONS.search,
  };
  for (const [id, svg] of Object.entries(iconMap)) {
    const el = document.getElementById(id);
    el.innerHTML = svg;
  }
}

// ===================================================================
// Grid rendering
// ===================================================================

function setGridLayout(gridEl) {
  gridEl.style.setProperty("--cell-size", `${state.cellSize}px`);
  gridEl.style.gridTemplateColumns = `repeat(${state.width}, var(--cell-size))`;
}

function updateBgImage(imgEl) {
  if (!imgEl) return;
  if (state.bgDataUrl) {
    imgEl.src = state.bgDataUrl;
    imgEl.style.display = "block";
    imgEl.style.opacity = 1;
    imgEl.style.width = state.bgImgWidth + "px";
    imgEl.style.height = "auto";
  } else {
    imgEl.style.display = "none";
  }
}

function updateGridCellOpacity(gridEl) {
  if (!gridEl) return;
  const opacity = state.bgDataUrl ? Math.max(MIN_GRID_OPACITY, state.bgOpacity / PERCENT) : 1;
  gridEl.style.setProperty("--cell-opacity", String(opacity));
}

function hasFarmCells() {
  return state.cells.some(row => row.some(v => !isInvalidCell(v)));
}

function hasPlotCells() {
  return Object.keys(getPlotInfo()).length > 0;
}

// ===================================================================
// PAGE 1: START
// ===================================================================

const newFarmImage = document.getElementById("new-farm-image");
const newFarmBtn = document.getElementById("new-farm-btn");
const importFarmFile = document.getElementById("import-farm-file");
const importFarmBtn = document.getElementById("import-farm-btn");

newFarmImage.addEventListener("change", () => {
  const label = document.getElementById("new-farm-label");
  const textEl = label.querySelector(".file-input-text");
  if (newFarmImage.files[0]) {
    textEl.textContent = newFarmImage.files[0].name;
    label.classList.add("has-file");
  }
});

importFarmFile.addEventListener("change", () => {
  const label = document.getElementById("import-farm-label");
  const textEl = label.querySelector(".file-input-text");
  if (importFarmFile.files[0]) {
    textEl.textContent = importFarmFile.files[0].name;
    label.classList.add("has-file");
  }
});

newFarmBtn.addEventListener("click", async () => {
  const w = parseGridDimension(gridWidthInput.value, DEFAULTS.GRID_WIDTH);
  const h = parseGridDimension(gridHeightInput.value, DEFAULTS.GRID_HEIGHT);
  const data = await postJson("/api/grid", { width: w, height: h, fill: CELL.INVALID });
  state.width = data.width;
  state.height = data.height;
  state.cells = data.cells;
  state.mainBgVisible = false;
  plotMeta = {};

  const file = newFarmImage.files[0];
  if (file) {
    state.bgDataUrl = await readAsDataUrl(file);
    state.bgImgWidth = Math.min(DEFAULTS.MAX_BG_WIDTH, window.innerWidth - DEFAULTS.BG_VIEWPORT_MARGIN);
    const ext = file.name.split(".").pop() || "png";
    await postJson("/api/background", { image: state.bgDataUrl, filename: `background.${ext}` });
  } else {
    state.bgDataUrl = null;
    await postJson("/api/background", { image: null });
  }
  showPage("page-farm-area");
});

importFarmBtn.addEventListener("click", async () => {
  const file = importFarmFile.files[0];
  if (!file) return;

  try {
    const b64 = (await readAsDataUrl(file)).split(",")[1];
    const data = await postJson("/api/import", { data: b64 }, { timeoutMs: FARM_FILE_TIMEOUT_MS });
    applyImportedFarm(data);
    await fetchHistory();
    showPage(pageForCurrentFarm());
  } catch (e) {
    alert(`Import error: ${e.message}`);
  }
});

// Single orange "start" CTA drives whichever flow has a file chosen
// (import a .farm if one was picked, otherwise create a new farm).
const startBtn = document.getElementById("start-btn");
startBtn.addEventListener("click", () => {
  if (importFarmFile.files[0]) importFarmBtn.click();
  else newFarmBtn.click();
});

// ===================================================================
// PAGE 2: FARM AREA SELECTION
// ===================================================================

const farmAreaGrid = document.getElementById("farm-area-grid");
const farmAreaBgImg = document.getElementById("farm-area-bg-img");
const gridIncrease = document.getElementById("grid-increase");
const gridDecrease = document.getElementById("grid-decrease");
const farmAreaProceed = document.getElementById("farm-area-proceed");

// --- Create Grid button ---
const createGridBtn = document.getElementById("create-grid");
const gridWidthInput = document.getElementById("grid-width");
const gridHeightInput = document.getElementById("grid-height");

createGridBtn.addEventListener("click", async () => {
  const w = parseGridDimension(gridWidthInput.value, DEFAULTS.GRID_WIDTH);
  const h = parseGridDimension(gridHeightInput.value, DEFAULTS.GRID_HEIGHT);
  const data = await postJson("/api/grid", { width: w, height: h, fill: CELL.INVALID });
  state.width = data.width;
  state.height = data.height;
  state.cells = data.cells;
  state.mainBgVisible = false;
  plotMeta = {};
  renderFarmAreaGrid();
});

// --- Cell Size slider ---
const cellSizeSlider = document.getElementById("cell-size");

cellSizeSlider.addEventListener("input", () => {
  state.cellSize = parseInt(cellSizeSlider.value);
  // Re-render active grid
  const activePage = document.querySelector(".page.active");
  if (activePage) {
    if (activePage.id === "page-farm-area") renderFarmAreaGrid();
    else if (activePage.id === "page-plots") renderPlotsGrid();
  }
});

// --- Background Image controls ---
const bgUploadBtn = document.getElementById("bg-upload-btn");
const bgFileInput = document.getElementById("bg-file-input");
const bgClearBtn = document.getElementById("bg-clear-btn");
const bgOpacitySlider = document.getElementById("bg-opacity");
const bgWidthSlider = document.getElementById("bg-width");
const bgWidthVal = document.getElementById("bg-width-val");

bgUploadBtn.addEventListener("click", () => bgFileInput.click());

bgFileInput.addEventListener("change", () => {
  const file = bgFileInput.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async () => {
    state.bgDataUrl = reader.result;
    const ext = file.name.split(".").pop() || "png";
    await postJson("/api/background", { image: reader.result, filename: `background.${ext}` });
    bgClearBtn.hidden = false;
    renderFarmAreaGrid();
  };
  reader.readAsDataURL(file);
  bgFileInput.value = "";
});

bgClearBtn.addEventListener("click", async () => {
  state.bgDataUrl = null;
  state.mainBgVisible = false;
  await postJson("/api/background", { image: null });
  bgClearBtn.hidden = true;
  renderFarmAreaGrid();
});

bgOpacitySlider.addEventListener("input", () => {
  state.bgOpacity = parseInt(bgOpacitySlider.value);
  updateBgImage(farmAreaBgImg);
  updateBgImage(document.getElementById("plots-bg-img"));
  updateGridCellOpacity(farmAreaGrid);
  updateGridCellOpacity(document.getElementById("plots-grid"));
  syncMainBackgroundControls();
});

bgWidthSlider.addEventListener("input", () => {
  state.bgImgWidth = parseInt(bgWidthSlider.value);
  bgWidthVal.textContent = state.bgImgWidth + "px";
  updateBgImage(farmAreaBgImg);
  updateBgImage(document.getElementById("plots-bg-img"));
  syncMainBackgroundControls();
});

// --- Paste image (Ctrl+V) ---
document.addEventListener("paste", async (e) => {
  const activePage = document.querySelector(".page.active");
  if (!activePage || activePage.id !== "page-farm-area") return;
  const items = e.clipboardData && e.clipboardData.items;
  if (!items) return;
  for (const item of items) {
    if (item.type.startsWith("image/")) {
      e.preventDefault();
      const file = item.getAsFile();
      const reader = new FileReader();
      reader.onload = async () => {
        state.bgDataUrl = reader.result;
        const ext = file.type.split("/")[1] || "png";
        await postJson("/api/background", { image: reader.result, filename: `background.${ext}` });
        bgClearBtn.hidden = false;
        renderFarmAreaGrid();
      };
      reader.readAsDataURL(file);
      break;
    }
  }
});

// --- Sync controls to state ---
function syncFarmAreaControls() {
  gridWidthInput.value = state.width || DEFAULTS.GRID_WIDTH;
  gridHeightInput.value = state.height || DEFAULTS.GRID_HEIGHT;
  cellSizeSlider.value = state.cellSize;
  bgOpacitySlider.value = state.bgOpacity;
  bgWidthSlider.value = state.bgImgWidth;
  bgWidthVal.textContent = state.bgImgWidth + "px";
  bgClearBtn.hidden = !state.bgDataUrl;
}

function renderFarmAreaGrid() {
  setGridLayout(farmAreaGrid);
  updateGridCellOpacity(farmAreaGrid);
  farmAreaGrid.innerHTML = "";
  for (let r = 0; r < state.height; r++) {
    for (let c = 0; c < state.width; c++) {
      const cell = document.createElement("div");
      cell.className = "cell";
      cell.dataset.row = r;
      cell.dataset.col = c;
      cell.dataset.grid = "farm-area";
      const v = state.cells[r][c];
      cell.classList.add(isInvalidCell(v) ? "invalid" : "farm-cell");
      farmAreaGrid.appendChild(cell);
    }
  }
  updateBgImage(farmAreaBgImg);
}

// Toggle cell on click for farm area
farmAreaGrid.addEventListener("pointerdown", (e) => {
  const cell = e.target.closest(".cell");
  if (!cell) return;
  const tool = getShapeTool();
  const paint = getShapePaint();
  const r = +cell.dataset.row, c = +cell.dataset.col;
  const paintVal = paint === "farm" ? CELL.UNASSIGNED : CELL.INVALID;

  if (tool === "fill") {
    // Flood fill
    const changed = fillRegionLocal(r, c, paintVal);
    for (const [cr, cc] of changed) queueCell(cr, cc, paintVal);
    renderFarmAreaGrid();
    flushPending().catch(() => {});
  } else {
    isPainting = true;
    activeGrid = "farm-area";
    farmAreaBrush(cell, paintVal);
  }
});

farmAreaGrid.addEventListener("pointerover", (e) => {
  if (!isPainting || activeGrid !== "farm-area") return;
  const cell = e.target.closest(".cell");
  if (cell) {
    const paint = getShapePaint();
    const paintVal = paint === "farm" ? CELL.UNASSIGNED : CELL.INVALID;
    farmAreaBrush(cell, paintVal);
  }
});

function farmAreaBrush(el, paintVal) {
  const r = +el.dataset.row, c = +el.dataset.col;
  const current = state.cells[r][c];
  if (current === paintVal) return;
  state.cells[r][c] = paintVal;
  el.classList.remove("invalid", "farm-cell");
  el.classList.add(isInvalidCell(paintVal) ? "invalid" : "farm-cell");
  queueCell(r, c, paintVal);
}

gridIncrease.addEventListener("click", async () => {
  const newW = state.width + 1;
  const newH = state.height + 1;
  const data = await postJson("/api/grid", { width: newW, height: newH, fill: CELL.INVALID });
  const oldCells = state.cells.map(row => [...row]);
  state.width = data.width;
  state.height = data.height;
  state.cells = data.cells;
  const paintCells = [];
  for (let r = 0; r < Math.min(oldCells.length, state.height); r++) {
    for (let c = 0; c < Math.min(oldCells[r].length, state.width); c++) {
      if (!isInvalidCell(oldCells[r][c])) {
        state.cells[r][c] = oldCells[r][c];
        paintCells.push({ row: r, col: c, value: oldCells[r][c] });
      }
    }
  }
  if (paintCells.length > 0) {
    await postJson("/api/paint", { cells: paintCells });
  }
  syncFarmAreaControls();
  renderFarmAreaGrid();
});

gridDecrease.addEventListener("click", async () => {
  if (state.width <= 2 || state.height <= 2) return;
  const newW = state.width - 1;
  const newH = state.height - 1;
  const data = await postJson("/api/grid", { width: newW, height: newH, fill: CELL.INVALID });
  const oldCells = state.cells.map(row => [...row]);
  state.width = data.width;
  state.height = data.height;
  state.cells = data.cells;
  const paintCells = [];
  for (let r = 0; r < state.height; r++) {
    for (let c = 0; c < state.width; c++) {
      if (r < oldCells.length && c < oldCells[r].length && !isInvalidCell(oldCells[r][c])) {
        state.cells[r][c] = oldCells[r][c];
        paintCells.push({ row: r, col: c, value: oldCells[r][c] });
      }
    }
  }
  if (paintCells.length > 0) {
    await postJson("/api/paint", { cells: paintCells });
  }
  syncFarmAreaControls();
  renderFarmAreaGrid();
});

farmAreaProceed.addEventListener("click", async () => {
  await flushPending();
  showPage("page-plots");
});

// ===================================================================
// PAGE 3: PLOT DELINEATION
// ===================================================================

const plotsGrid = document.getElementById("plots-grid");
const plotsBgImg = document.getElementById("plots-bg-img");
const plotLegend = document.getElementById("plot-legend");
const addPlotBtn = document.getElementById("add-plot-btn");
const backToFarmArea = document.getElementById("back-to-farm-area");
const plotsProceed = document.getElementById("plots-proceed");

function renderPlotsGrid() {
  setGridLayout(plotsGrid);
  updateGridCellOpacity(plotsGrid);
  plotsGrid.innerHTML = "";
  for (let r = 0; r < state.height; r++) {
    for (let c = 0; c < state.width; c++) {
      const cell = document.createElement("div");
      cell.className = "cell";
      cell.dataset.row = r;
      cell.dataset.col = c;
      cell.dataset.grid = "plots";
      const v = state.cells[r][c];
      if (isInvalidCell(v)) {
        cell.classList.add("invalid");
      } else if (isUnassignedCell(v)) {
        cell.classList.add("unassigned");
      } else {
        cell.classList.add("plot");
        cell.style.backgroundColor = plotColor(v);
        cell.textContent = String(v);
        if (v === selectedPlotId) cell.classList.add("plot-selected");
      }
      plotsGrid.appendChild(cell);
    }
  }
  updateBgImage(plotsBgImg);
}

function renderPlotLegend() {
  const plots = getPlotInfo();
  const ids = Object.keys(plots).map(Number).sort((a, b) => a - b);
  plotLegend.innerHTML = "";

  for (const id of ids) {
    ensurePlotMeta(id);
    const item = document.createElement("div");
    item.className = "plot-legend-item";
    if (!isClearMode() && id === selectedPlotId) item.classList.add("selected");

    const swatch = document.createElement("div");
    swatch.className = "plot-swatch";
    swatch.style.backgroundColor = plotColor(id);
    item.appendChild(swatch);

    const nameSpan = document.createElement("span");
    nameSpan.className = "plot-name";
    nameSpan.textContent = plotName(id);
    nameSpan.addEventListener("dblclick", (e) => {
      e.stopPropagation();
      const input = document.createElement("input");
      input.className = "plot-name-input";
      input.value = plotName(id);
      input.addEventListener("blur", () => {
        plotMeta[id].name = input.value || `Plot ${id}`;
        renderPlotLegend();
        renderPlotsGrid();
      });
      input.addEventListener("keydown", (e) => {
        if (e.key === "Enter") input.blur();
      });
      nameSpan.replaceWith(input);
      input.focus();
      input.select();
    });
    item.appendChild(nameSpan);

    const countEl = document.createElement("small");
    countEl.textContent = `${plots[id]}`;
    item.appendChild(countEl);

    item.addEventListener("click", () => {
      resetClearTool();
      selectedPlotId = id;
      renderPlotLegend();
      renderPlotsGrid();
    });

    plotLegend.appendChild(item);
  }

  if (ids.length === 0) {
    renderEmptyMessage(plotLegend, 'No plots yet. Click "Add New Plot" to start.');
  }
}

addPlotBtn.addEventListener("click", () => {
  const nextId = getNextPlotId();
  if (!nextId) return;
  ensurePlotMeta(nextId);
  selectedPlotId = nextId;
  resetClearTool();
  renderPlotLegend();
  renderPlotsGrid();
});

// "Clear Cell" is a paint-tool option alongside Brush/Fill. Switching tools
// updates the clear state and deselects any plot when entering Clear mode.
document.querySelectorAll('input[name="plot-tool"]').forEach((radio) => {
  radio.addEventListener("change", () => {
    if (isClearMode()) selectedPlotId = null;
    renderPlotLegend();
    renderPlotsGrid();
  });
});

// --- Back to Farm Area ---
backToFarmArea.addEventListener("click", async () => {
  await flushPending();
  showPage("page-farm-area");
});

// Plot painting
plotsGrid.addEventListener("pointerdown", (e) => {
  const cell = e.target.closest(".cell");
  if (!cell) return;
  const r = +cell.dataset.row, c = +cell.dataset.col;
  const current = state.cells[r][c];
  if (isInvalidCell(current)) return;

  let v;
  if (isClearMode()) {
    v = CELL.UNASSIGNED;
  } else if (selectedPlotId) {
    v = selectedPlotId;
  } else {
    return;
  }

  const tool = getPlotTool();
  if (tool === "fill") {
    const changed = fillRegionLocal(r, c, v);
    for (const [cr, cc] of changed) queueCell(cr, cc, v);
    renderPlotsGrid();
    renderPlotLegend();
    flushPending().catch(() => {});
  } else {
    isPainting = true;
    activeGrid = "plots";
    plotsBrush(cell);
  }
});

plotsGrid.addEventListener("pointerover", (e) => {
  if (!isPainting || activeGrid !== "plots") return;
  const cell = e.target.closest(".cell");
  if (cell) plotsBrush(cell);
});

function plotsBrush(el) {
  const r = +el.dataset.row, c = +el.dataset.col;
  const current = state.cells[r][c];
  if (isInvalidCell(current)) return;

  let v;
  if (isClearMode()) {
    v = CELL.UNASSIGNED;
  } else if (selectedPlotId) {
    v = selectedPlotId;
  } else {
    return;
  }

  if (current === v) return;
  state.cells[r][c] = v;
  queueCell(r, c, v);

  el.classList.remove("invalid", "unassigned", "plot", "plot-selected");
  el.style.backgroundColor = "";
  el.textContent = "";
  if (isUnassignedCell(v)) {
    el.classList.add("unassigned");
  } else {
    el.classList.add("plot");
    el.style.backgroundColor = plotColor(v);
    el.textContent = String(v);
    if (v === selectedPlotId) el.classList.add("plot-selected");
  }
}

plotsProceed.addEventListener("click", async () => {
  await flushPending();
  await fetchHistory();
  showPage("page-main");
});

// ===================================================================
// PAGE 4: MAIN PAGE
// ===================================================================

const mainGrid = document.getElementById("main-grid");
const notesContent = document.getElementById("notes-content");
const historyTree = document.getElementById("history-tree");
const openSuggestions = document.getElementById("open-suggestions");
const editFarmBtn = document.getElementById("edit-farm-btn");
const editPlotsBtn = document.getElementById("edit-plots-btn");
const mainBgImg = document.getElementById("main-bg-img");
const mainBgControls = document.getElementById("main-bg-controls");
const mainBgToggle = document.getElementById("main-bg-toggle");
const mainBgOpacityRow = document.getElementById("main-bg-opacity-row");
const mainBgOpacity = document.getElementById("main-bg-opacity");

function updateMainGridCellOpacity() {
  const opacity = state.bgDataUrl && state.mainBgVisible ? Math.max(MIN_GRID_OPACITY, state.bgOpacity / PERCENT) : 1;
  mainGrid.style.setProperty("--cell-opacity", String(opacity));
}

function syncMainBackgroundControls() {
  const hasBg = Boolean(state.bgDataUrl);
  mainBgControls.hidden = !hasBg;
  if (!hasBg) state.mainBgVisible = false;
  mainBgToggle.textContent = state.mainBgVisible ? "Hide Background" : "Show Background";
  mainBgOpacityRow.hidden = !hasBg || !state.mainBgVisible;
  mainBgOpacity.value = state.bgOpacity;

  if (hasBg && state.mainBgVisible) {
    mainBgImg.src = state.bgDataUrl;
    mainBgImg.style.display = "block";
    mainBgImg.style.opacity = 1;
    mainBgImg.style.width = state.bgImgWidth + "px";
    mainBgImg.style.height = "auto";
  } else {
    mainBgImg.style.display = "none";
  }
  updateMainGridCellOpacity();
}

function renderMainGrid(snapshot = null) {
  setGridLayout(mainGrid);
  syncMainBackgroundControls();
  mainGrid.innerHTML = "";

  for (let r = 0; r < state.height; r++) {
    for (let c = 0; c < state.width; c++) {
      const cell = document.createElement("div");
      cell.className = "cell";
      cell.dataset.row = r;
      cell.dataset.col = c;
      const v = state.cells[r][c];

      if (isInvalidCell(v)) {
        cell.classList.add("invalid");
      } else if (isUnassignedCell(v)) {
        cell.classList.add("unassigned");
      } else {
        const plant = snapshot ? snapshot[String(v)] : null;
        if (plant) {
          cell.classList.add("planted");
          cell.style.backgroundColor = plantColor(plant);
          cell.textContent = plant.substring(0, PLOT_LABEL_LENGTH);
          cell.title = `${plotName(v)}: ${plant}`;
        } else {
          cell.classList.add("plot");
          cell.style.backgroundColor = plotColor(v);
          cell.textContent = String(v);
          cell.title = plotName(v);
        }

        if (v === highlightedPlotId) cell.classList.add("plot-highlighted");

        cell.addEventListener("click", () => {
          highlightedPlotId = (highlightedPlotId === v) ? null : v;
          renderMainGrid(snapshot);
          updatePlotNotes(snapshot);
        });
      }

      mainGrid.appendChild(cell);
    }
  }
}

mainBgToggle.addEventListener("click", () => {
  state.mainBgVisible = !state.mainBgVisible;
  syncMainBackgroundControls();
});

mainBgOpacity.addEventListener("input", () => {
  state.bgOpacity = parseInt(mainBgOpacity.value);
  bgOpacitySlider.value = state.bgOpacity;
  syncMainBackgroundControls();
  updateGridCellOpacity(farmAreaGrid);
  updateGridCellOpacity(plotsGrid);
});

function updatePlotNotes(snapshot = null) {
  if (!highlightedPlotId) {
    notesContent.textContent = "Select a plot to view details.";
    return;
  }

  const id = highlightedPlotId;
  let html = `<strong>${escapeHtml(plotName(id))}</strong>`;

  const plots = getPlotInfo();
  const cellCount = plots[id] || 0;
  html += `<br><span class="cell-count">${cellCount} cells</span>`;

  if (currentPlan && currentPlan.timeline && currentPlan.timeline[String(id)]) {
    const entries = currentPlan.timeline[String(id)];
    if (entries.length > 0) {
      html += `<br><br><strong>Planting Schedule:</strong>`;
      for (const e of entries) {
        html += `<div class="note-plant">
          <span class="note-plant-chip" style="background:${plantColor(e.plant)}">${escapeHtml(e.plant)}</span>
          <span class="note-date">${escapeHtml(e.start)} to ${escapeHtml(e.end)}</span>
        </div>`;
      }
    }
  }

  if (snapshot && snapshot[String(id)]) {
    html += `<br><strong>Currently growing:</strong> ${escapeHtml(snapshot[String(id)])}`;
  }

  notesContent.innerHTML = html;
}

function renderHistoryTree() {
  historyTree.innerHTML = "";

  if (historyPlans.length === 0) {
    renderEmptyMessage(historyTree, "No history yet. Run the planner from the Suggestions page.");
    return;
  }

  for (const plan of historyPlans) {
    const year = plan.year;
    const yearEl = document.createElement("div");
    yearEl.className = "history-year";
    yearEl.innerHTML = `<span class="arrow">&#9654;</span> ${year}`;

    const datesEl = document.createElement("div");
    datesEl.className = "history-dates";

    const dates = new Set();
    if (plan.timeline) {
      for (const entries of Object.values(plan.timeline)) {
        for (const e of entries) {
          dates.add(e.start);
          dates.add(e.end);
        }
      }
    }
    const sortedDates = [...dates].sort();

    for (const dateStr of sortedDates) {
      const dateItem = document.createElement("div");
      dateItem.className = "history-date-item";
      dateItem.textContent = dateStr;
      if (dateStr === activeHistoryDate) dateItem.classList.add("active");

      dateItem.addEventListener("click", () => {
        activeHistoryDate = dateStr;
        currentPlan = plan;
        const snap = getSnapshot(plan.timeline, dateStr);
        renderMainGrid(snap);
        renderHistoryTree();
        updatePlotNotes(snap);
      });

      datesEl.appendChild(dateItem);
    }

    yearEl.addEventListener("click", () => {
      yearEl.classList.toggle("expanded");
      datesEl.classList.toggle("open");
    });

    historyTree.appendChild(yearEl);
    historyTree.appendChild(datesEl);
  }
}

function getSnapshot(timeline, dateStr) {
  const snap = {};
  for (const [plotId, entries] of Object.entries(timeline)) {
    snap[plotId] = null;
    for (const e of entries) {
      if (dateStr >= e.start && dateStr < e.end) {
        snap[plotId] = e.plant;
        break;
      }
    }
  }
  return snap;
}

openSuggestions.addEventListener("click", () => {
  showPage("page-suggestions");
});

editFarmBtn.addEventListener("click", () => {
  showPage("page-farm-area");
});

editPlotsBtn.addEventListener("click", () => {
  showPage("page-plots");
});

// ===================================================================
// PAGE 5: SUGGESTIONS
// ===================================================================

const suggestionsSlider = document.getElementById("suggestions-slider");
const suggestionsDate = document.getElementById("suggestions-date");
const closeSuggestions = document.getElementById("close-suggestions");
const plantSearch = document.getElementById("plant-search");
const plantSelect = document.getElementById("plant-select");
const addPlantBtnEl = document.getElementById("add-plant-btn");
const plantListEl = document.getElementById("plant-list");
const runPlannerBtn = document.getElementById("run-planner-btn");
const planStatusEl = document.getElementById("plan-status");
const suggestionsGrid = document.getElementById("suggestions-grid");
const planYearInput = document.getElementById("plan-year");
const startMonthSelect = document.getElementById("start-month");
const resultsSection = document.getElementById("results-section");
const planSummaryEl = document.getElementById("plan-summary");
const plotTimelinesEl = document.getElementById("plot-timelines");
const adjacencyEventsEl = document.getElementById("adjacency-events");
const compatMatrixEl = document.getElementById("compat-matrix");

function renderPlantSelect(filter = "") {
  plantSelect.innerHTML = "";
  const lf = filter.toLowerCase();
  for (const p of availablePlants) {
    if (lf && !p.toLowerCase().includes(lf)) continue;
    if (selectedPlants.includes(p)) continue;
    const opt = document.createElement("option");
    opt.value = p;
    opt.textContent = p;
    plantSelect.appendChild(opt);
  }
}

function renderPlantList() {
  plantListEl.innerHTML = "";
  selectedPlants.forEach((name, i) => {
    const item = document.createElement("div");
    item.className = "plant-item";
    item.draggable = true;
    item.dataset.index = i;

    const rank = document.createElement("span");
    rank.className = "plant-rank";
    rank.textContent = `${i + 1}.`;
    item.appendChild(rank);

    const dot = document.createElement("span");
    dot.className = "plant-color-dot";
    dot.style.backgroundColor = plantColor(name);
    item.appendChild(dot);

    const nameEl = document.createElement("span");
    nameEl.className = "plant-name";
    nameEl.textContent = name;
    item.appendChild(nameEl);

    const del = document.createElement("button");
    del.className = "plant-delete";
    del.innerHTML = "&#x2715;";
    del.addEventListener("click", (e) => {
      e.stopPropagation();
      selectedPlants.splice(i, 1);
      renderPlantList();
      renderPlantSelect(plantSearch.value);
    });
    item.appendChild(del);

    // Drag and drop
    item.addEventListener("dragstart", (e) => {
      e.dataTransfer.setData("text/plain", String(i));
    });
    item.addEventListener("dragover", (e) => {
      e.preventDefault();
      item.classList.add("drag-over");
    });
    item.addEventListener("dragleave", () => item.classList.remove("drag-over"));
    item.addEventListener("drop", (e) => {
      e.preventDefault();
      item.classList.remove("drag-over");
      const from = +e.dataTransfer.getData("text/plain");
      if (from === i) return;
      const [moved] = selectedPlants.splice(from, 1);
      selectedPlants.splice(i, 0, moved);
      renderPlantList();
    });

    plantListEl.appendChild(item);
  });
}

plantSearch.addEventListener("input", () => {
  renderPlantSelect(plantSearch.value);
});

addPlantBtnEl.addEventListener("click", () => {
  const name = plantSelect.value;
  if (!name || selectedPlants.includes(name)) return;
  selectedPlants.push(name);
  renderPlantList();
  renderPlantSelect(plantSearch.value);
});

// Double-click to add from select
plantSelect.addEventListener("dblclick", () => {
  const name = plantSelect.value;
  if (!name || selectedPlants.includes(name)) return;
  selectedPlants.push(name);
  renderPlantList();
  renderPlantSelect(plantSearch.value);
});

runPlannerBtn.addEventListener("click", async () => {
  if (selectedPlants.length === 0) {
    planStatusEl.textContent = "Select at least one plant first.";
    return;
  }
  const year = parseInt(planYearInput.value) || new Date().getFullYear();
  const startMonth = parseInt(startMonthSelect.value) || 1;

  planStatusEl.textContent = "Running planner...";
  runPlannerBtn.disabled = true;
  try {
    currentPlan = await postJson("/api/plan", {
      plants: selectedPlants,
      year: year,
      start_month: startMonth,
    });
    planStatusEl.textContent = `Score: ${currentPlan.score} | Assigned: ${currentPlan.assigned.length}/${currentPlan.selected_plants.length}`;
    if (currentPlan.unassigned_plants.length > 0) {
      planStatusEl.textContent += ` | Could not fit: ${currentPlan.unassigned_plants.join(", ")}`;
    }
    // Refresh history
    await fetchHistory();
    // Update grid with day 0 snapshot
    suggestionsSlider.value = 0;
    updateSuggestionsGrid();
    // Render full results
    renderResults(currentPlan);
  } catch (e) {
    planStatusEl.textContent = `Error: ${e.message}`;
  } finally {
    runPlannerBtn.disabled = false;
  }
});

function renderResults(plan) {
  resultsSection.hidden = false;

  // --- Plan Summary ---
  let summaryHtml = `<strong>Score:</strong> ${escapeHtml(plan.score)}<br>`;
  summaryHtml += `<strong>Assigned:</strong> ${plan.assigned.length} plantings across ${Object.keys(plan.timeline || {}).length} plots<br>`;
  if (plan.unassigned_plants && plan.unassigned_plants.length > 0) {
    summaryHtml += `<strong>Could not fit:</strong> ${escapeHtml(plan.unassigned_plants.join(", "))}<br>`;
  }
  summaryHtml += `<strong>Year:</strong> ${escapeHtml(plan.year)} | <strong>Mode:</strong> ${escapeHtml(plan.mode || "bootstrap")}`;
  planSummaryEl.innerHTML = summaryHtml;

  // --- Plot Timelines ---
  plotTimelinesEl.innerHTML = "";
  if (plan.timeline) {
    const plotIds = Object.keys(plan.timeline).sort((a, b) => +a - +b);
    for (const pid of plotIds) {
      const entries = plan.timeline[pid];
      if (!entries || entries.length === 0) continue;
      const div = document.createElement("div");
      div.className = "tl-plot";
      div.innerHTML = `<strong>${escapeHtml(plotName(+pid))}</strong>`;
      const ul = document.createElement("ul");
      for (const e of entries) {
        const li = document.createElement("li");
        li.innerHTML = `<span class="plant-chip" style="background:${plantColor(e.plant)}">${escapeHtml(e.plant)}</span> ` +
          `<em>${escapeHtml(e.start)} &rarr; ${escapeHtml(e.end)} (${escapeHtml(e.method)})</em>`;
        ul.appendChild(li);
      }
      div.appendChild(ul);
      plotTimelinesEl.appendChild(div);
    }
  }

  // --- Adjacency Events ---
  adjacencyEventsEl.innerHTML = "";
  if (plan.adjacency_events && plan.adjacency_events.length > 0) {
    const ul = document.createElement("ul");
    for (const ev of plan.adjacency_events) {
      const li = document.createElement("li");
      const score = ev.compatibility;
      if (score > 0) li.className = "compat";
      else if (score < 0) li.className = "incompat";
      else li.className = "neutral";
      li.innerHTML = `<strong>${escapeHtml(plotName(ev.plot_a))}</strong> ${escapeHtml(ev.plant_a)} ` +
        `&harr; <strong>${escapeHtml(plotName(ev.plot_b))}</strong> ${escapeHtml(ev.plant_b)} ` +
        `<em>(${escapeHtml(ev.overlap_start)} to ${escapeHtml(ev.overlap_end)})</em> ` +
        `<strong>${score > 0 ? "+" : ""}${score}</strong>`;
      ul.appendChild(li);
    }
    adjacencyEventsEl.appendChild(ul);
  } else {
    renderEmptyMessage(adjacencyEventsEl, "No adjacency interactions found.");
  }

  // --- Compatibility Matrix ---
  compatMatrixEl.innerHTML = "";
  if (plan.compatibility_matrix) {
    const cm = plan.compatibility_matrix;
    const plants = cm.plants;
    const scores = cm.scores;
    const table = document.createElement("table");
    table.className = "matrix";

    // Header row
    const thead = document.createElement("thead");
    const hr = document.createElement("tr");
    hr.appendChild(document.createElement("th")); // empty corner
    for (const p of plants) {
      const th = document.createElement("th");
      th.textContent = p.substring(0, PLANT_HEADER_LENGTH);
      th.title = p;
      hr.appendChild(th);
    }
    thead.appendChild(hr);
    table.appendChild(thead);

    // Body
    const tbody = document.createElement("tbody");
    for (let i = 0; i < plants.length; i++) {
      const tr = document.createElement("tr");
      const th = document.createElement("th");
      th.textContent = plants[i].substring(0, PLANT_HEADER_LENGTH);
      th.title = plants[i];
      tr.appendChild(th);
      for (let j = 0; j < plants.length; j++) {
        const td = document.createElement("td");
        const s = scores[i][j];
        if (i === j) {
          td.className = "self";
          td.textContent = "-";
        } else if (s > 0) {
          td.className = "compat";
          td.textContent = `+${s}`;
        } else if (s < 0) {
          td.className = "incompat";
          td.textContent = String(s);
        } else {
          td.className = "neutral";
          td.textContent = "0";
        }
        tr.appendChild(td);
      }
      tbody.appendChild(tr);
    }
    table.appendChild(tbody);
    compatMatrixEl.appendChild(table);
  }
}

function renderSuggestionsGrid() {
  updateSuggestionsGrid();
}

function updateSuggestionsGrid() {
  setGridLayout(suggestionsGrid);
  suggestionsGrid.innerHTML = "";

  const year = currentPlan ? currentPlan.year : (parseInt(planYearInput.value) || new Date().getFullYear());
  const d = dayToDate(+suggestionsSlider.value, year);
  suggestionsDate.textContent = isoDate(d);

  // Update slider gradient (green for past, black for future)
  const pct = (suggestionsSlider.value / SUGGESTIONS_MAX_DAY) * PERCENT;
  suggestionsSlider.style.background = `linear-gradient(to right, #408E53 0%, #408E53 ${pct}%, #d9e3dc ${pct}%, #d9e3dc 100%)`;

  let snap = null;
  if (currentPlan && currentPlan.timeline) {
    snap = getSnapshot(currentPlan.timeline, isoDate(d));
  }

  for (let r = 0; r < state.height; r++) {
    for (let c = 0; c < state.width; c++) {
      const cell = document.createElement("div");
      cell.className = "cell";
      const v = state.cells[r][c];

      if (isInvalidCell(v)) {
        cell.classList.add("invalid");
      } else if (isUnassignedCell(v)) {
        cell.classList.add("unassigned");
      } else {
        const plant = snap ? snap[String(v)] : null;
        if (plant) {
          cell.classList.add("planted");
          cell.style.backgroundColor = plantColor(plant);
          cell.textContent = plant.substring(0, PLOT_LABEL_LENGTH);
          cell.title = `${plotName(v)}: ${plant}`;
        } else {
          cell.classList.add("plot-empty");
          cell.style.backgroundColor = "";
          cell.textContent = String(v);
          cell.title = `${plotName(v)}: empty`;
        }
      }

      suggestionsGrid.appendChild(cell);
    }
  }
}

suggestionsSlider.addEventListener("input", updateSuggestionsGrid);

closeSuggestions.addEventListener("click", async () => {
  await fetchHistory();
  showPage("page-main");
});

// ===================================================================
// Shared pointer up handler
// ===================================================================

window.addEventListener("pointerup", () => {
  if (isPainting) {
    isPainting = false;
    activeGrid = null;
    flushPending().catch(() => {});
    const activePage = document.querySelector(".page.active");
    if (activePage && activePage.id === "page-plots") {
      renderPlotLegend();
    }
  }
});

// ===================================================================
// .farm file handling
// ===================================================================

const downloadFarmBtn = document.getElementById("download-farm");
const uploadFarmBtn = document.getElementById("upload-farm-btn");
const uploadFarmInput = document.getElementById("upload-farm-input");
const fileStatus = document.getElementById("file-status");

downloadFarmBtn.addEventListener("click", async () => {
  fileStatus.textContent = "Exporting...";
  try {
    await flushPending();
    const blob = await fetchBlobWithTimeout("/api/export", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(buildFarmExportPayload()),
    }, FARM_FILE_TIMEOUT_MS);
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "farm.farm";
    a.click();
    URL.revokeObjectURL(url);
    fileStatus.textContent = "Downloaded!";
  } catch (e) {
    fileStatus.textContent = `Error: ${e.message}`;
  }
});

uploadFarmBtn.addEventListener("click", () => uploadFarmInput.click());

uploadFarmInput.addEventListener("change", async () => {
  const file = uploadFarmInput.files[0];
  if (!file) return;
  fileStatus.textContent = "Importing...";
  try {
    const b64 = (await readAsDataUrl(file)).split(",")[1];
    const data = await postJson("/api/import", { data: b64 }, { timeoutMs: FARM_FILE_TIMEOUT_MS });
    applyImportedFarm(data);
    await fetchHistory();
    showPage(pageForCurrentFarm());
    fileStatus.textContent = "Imported!";
  } catch (e) {
    fileStatus.textContent = `Error: ${e.message}`;
  } finally {
    uploadFarmInput.value = "";
  }
});

function rerenderActivePage() {
  const active = document.querySelector(".page.active");
  if (!active) return;
  showPage(active.id);
}

function setCellSize(size) {
  state.cellSize = Math.max(CELL_SIZE_LIMITS.MIN, Math.min(CELL_SIZE_LIMITS.MAX, size));
  const input = document.getElementById("cell-size");
  if (input) input.value = state.cellSize;
  rerenderActivePage();
}

function setRadioValue(name, value) {
  const radio = document.querySelector(`input[name="${name}"][value="${value}"]`);
  if (radio) {
    radio.checked = true;
    radio.dispatchEvent(new Event("change", { bubbles: true }));
  }
}

function selectEditBrush() {
  const active = document.querySelector(".page.active");
  if (!active) return;
  if (active.id === "page-farm-area") {
    setRadioValue("shape-tool", "brush");
    setRadioValue("shape-paint", "farm");
  } else if (active.id === "page-plots") {
    setRadioValue("plot-tool", "brush");
  }
}

function selectEraserBrush() {
  const active = document.querySelector(".page.active");
  if (!active) return;
  if (active.id === "page-farm-area") {
    setRadioValue("shape-tool", "brush");
    setRadioValue("shape-paint", "not-farm");
  } else if (active.id === "page-plots") {
    setRadioValue("plot-tool", "clear");
  }
}

function setupCanvasTools() {
  const zoomIn = document.getElementById("tool-zoom-in");
  const zoomOut = document.getElementById("tool-zoom-out");
  const preview = document.getElementById("tool-preview");
  const edit = document.getElementById("tool-edit");
  const eraser = document.getElementById("tool-layers");
  const download = document.getElementById("tool-download");

  zoomIn.addEventListener("click", () => setCellSize(state.cellSize + CELL_SIZE_LIMITS.STEP));
  zoomOut.addEventListener("click", () => setCellSize(state.cellSize - CELL_SIZE_LIMITS.STEP));
  preview.addEventListener("click", () => showPage("page-main"));
  edit.addEventListener("click", selectEditBrush);
  eraser.addEventListener("click", selectEraserBrush);
  download.addEventListener("click", () => downloadFarmBtn.click());
}

// ===================================================================
// Initialization
// ===================================================================

(async () => {
  injectIcons();
  setupCanvasTools();
  await fetchGrid();
  await fetchPlants();
  await fetchHistory();

  // Check for existing background
  try {
    const bgData = await (await fetch("/api/background")).json();
    if (bgData.image) {
      state.bgDataUrl = bgData.image;
      state.bgImgWidth = Math.min(DEFAULTS.MAX_BG_WIDTH, window.innerWidth - DEFAULTS.BG_VIEWPORT_MARGIN);
    }
  } catch {}

  // Pre-populate some default plants if none selected
  if (selectedPlants.length === 0) {
    for (const p of DEFAULT_SELECTED_PLANTS) {
      if (availablePlants.includes(p)) selectedPlants.push(p);
    }
  }

  // Always show start page, but offer resume if there's existing data
  const hasPlots = hasPlotCells();
  const hasAnyFarmCells = hasFarmCells();

  if (hasPlots || hasAnyFarmCells) {
    const resumeRow = document.getElementById("resume-row");
    const resumeBtn = document.getElementById("resume-farm-btn");
    resumeRow.hidden = false;
    resumeBtn.addEventListener("click", () => {
      if (hasPlots) {
        showPage("page-main");
      } else {
        showPage("page-plots");
      }
    });
  }

  showPage("page-start");
})();
