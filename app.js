const CSV_PATH = "./src/glosario.csv";
const LETTERS = ["0-9", ..."ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("")];

const state = {
  rows: [],
  filteredRows: [],
  activeLetter: "",
};

const searchBox = document.getElementById("searchBox");
const resultsInfo = document.getElementById("resultsInfo");
const alphabetNav = document.getElementById("alphabetNav");
const gridBody = document.getElementById("gridBody");
const emptyStateTemplate = document.getElementById("emptyStateTemplate");

function escapeHtml(text) {
  return String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function normalize(text) {
  return String(text || "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toUpperCase()
    .trim();
}

function getGroupKey(term) {
  const clean = normalize(term);
  const first = clean.charAt(0);

  if (!first) {
    return "#";
  }

  if (/[0-9]/.test(first)) {
    return "0-9";
  }

  if (/[A-Z]/.test(first)) {
    return first;
  }

  return "#";
}

function decodeCsvBuffer(arrayBuffer) {
  const utf8Decoder = new TextDecoder("utf-8", { fatal: true });

  try {
    return utf8Decoder.decode(arrayBuffer);
  } catch {
    return new TextDecoder("windows-1252").decode(arrayBuffer);
  }
}

function parseCsv(text) {
  const input = text.replace(/^\uFEFF/, "");
  const rows = [];
  let currentField = "";
  let currentRow = [];
  let inQuotes = false;

  for (let i = 0; i < input.length; i += 1) {
    const char = input[i];
    const next = input[i + 1];

    if (char === '"') {
      if (inQuotes && next === '"') {
        currentField += '"';
        i += 1;
      } else {
        inQuotes = !inQuotes;
      }
      continue;
    }

    if (char === ";" && !inQuotes) {
      currentRow.push(currentField);
      currentField = "";
      continue;
    }

    if ((char === "\n" || char === "\r") && !inQuotes) {
      if (char === "\r" && next === "\n") {
        i += 1;
      }
      currentRow.push(currentField);
      rows.push(currentRow);
      currentField = "";
      currentRow = [];
      continue;
    }

    currentField += char;
  }

  if (currentField.length > 0 || currentRow.length > 0) {
    currentRow.push(currentField);
    rows.push(currentRow);
  }

  return rows;
}

function mapRows(rows) {

  if (rows.length < 2) {
    return [];
  }

  const [header, ...dataRows] = rows;
  const termIndex = header.findIndex((col) => normalize(col) === "TERMINO");
  const altIndex = header.findIndex((col) => normalize(col) === "TERMINO_ALT");
  const defIndex = header.findIndex((col) => normalize(col) === "DEFINICION");

  const indexes = {
    term: termIndex >= 0 ? termIndex : 0,
    alt: altIndex >= 0 ? altIndex : 1,
    def: defIndex >= 0 ? defIndex : 2,
  };

  return dataRows
    .filter((row) => row.some((field) => String(field || "").trim() !== ""))
    .map((row, idx) => ({
      id: idx + 1,
      termino: String(row[indexes.term] || "").trim(),
      terminoAlt: String(row[indexes.alt] || "").trim(),
      definicion: String(row[indexes.def] || "").trim(),
      group: getGroupKey(String(row[indexes.term] || "")),
    }));
}

async function loadData() {
  try {
    const response = await fetch(CSV_PATH, { cache: "no-store" });
    if (!response.ok) {
      throw new Error(`No se pudo cargar el CSV: ${response.status}`);
    }

    const buffer = await response.arrayBuffer();
    const text = decodeCsvBuffer(buffer);
    const rows = parseCsv(text);
    return mapRows(rows);
  } catch (fetchError) {
    if (window.location.protocol !== "file:") {
      throw fetchError;
    }

    const text = await loadDataWithXhr();
    const rows = parseCsv(text);
    return mapRows(rows);
  }
}

function loadDataWithXhr() {
  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();
    request.open("GET", CSV_PATH, true);

    request.onload = () => {
      if ((request.status === 200 || request.status === 0) && request.responseText) {
        resolve(request.responseText);
        return;
      }
      reject(new Error(`XHR sin acceso al CSV (status ${request.status}).`));
    };

    request.onerror = () => {
      reject(new Error("XHR no pudo acceder al CSV local."));
    };

    request.send();
  });
}

function setRowsAndRender(rows) {
  state.rows = sortRows(rows);
  state.filteredRows = [...state.rows];
  state.activeLetter = "";

  resultsInfo.textContent = `${state.rows.length} terminos cargados`;
  renderGrid();
}

function renderAlphabet() {
  const available = new Set(state.filteredRows.map((row) => row.group));

  alphabetNav.innerHTML = LETTERS
    .map((letter) => {
      const enabled = available.has(letter);
      const isActive = state.activeLetter === letter;
      return `
        <button
          class="alpha-btn${isActive ? " active" : ""}"
          data-letter="${letter}"
          ${enabled ? "" : "disabled"}
          aria-label="Ir al bloque ${letter}"
        >${letter}</button>
      `;
    })
    .join("");

  alphabetNav.querySelectorAll(".alpha-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const letter = button.dataset.letter || "";
      const target = document.getElementById(`group-${letter}`);

      state.activeLetter = letter;
      renderAlphabet();

      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

function renderGrid() {
  if (!state.filteredRows.length) {
    gridBody.innerHTML = "";
    gridBody.appendChild(emptyStateTemplate.content.cloneNode(true));
    renderAlphabet();
    return;
  }

  let currentGroup = "";
  const html = [];

  for (const row of state.filteredRows) {
    if (row.group !== currentGroup) {
      currentGroup = row.group;
      html.push(`
        <tr class="group-row" id="group-${currentGroup}">
          <td colspan="3">${currentGroup}</td>
        </tr>
      `);
    }

    html.push(`
      <tr>
        <td class="term">${escapeHtml(row.termino || "-")}</td>
        <td class="alt">${escapeHtml(row.terminoAlt || "-")}</td>
        <td>${escapeHtml(row.definicion || "-")}</td>
      </tr>
    `);
  }

  gridBody.innerHTML = html.join("");
  renderAlphabet();
}

function applyFilter() {
  const query = normalize(searchBox.value);

  if (!query) {
    state.filteredRows = [...state.rows];
  } else {
    state.filteredRows = state.rows.filter((row) => {
      const blob = `${row.termino} ${row.terminoAlt} ${row.definicion}`;
      return normalize(blob).includes(query);
    });
  }

  state.activeLetter = "";
  resultsInfo.textContent = `${state.filteredRows.length} terminos de ${state.rows.length} visibles`;
  renderGrid();
}

function sortRows(rows) {
  return [...rows].sort((a, b) => {
    const groupCmp = a.group.localeCompare(b.group, "es", { numeric: true });
    if (groupCmp !== 0) {
      return groupCmp;
    }

    return a.termino.localeCompare(b.termino, "es", { sensitivity: "base" });
  });
}

function renderError(message) {
  gridBody.innerHTML = `<tr class="empty-row"><td colspan="3">${escapeHtml(message)}</td></tr>`;
  resultsInfo.textContent = "";
  alphabetNav.innerHTML = "";
}

async function init() {
  try {
    const rows = await loadData();
    setRowsAndRender(rows);

    searchBox.addEventListener("input", applyFilter);
  } catch (error) {
    renderError("No se pudo cargar ./src/glosario.csv. Si abres con file://, usa un servidor local para garantizar acceso al archivo.");
    searchBox.addEventListener("input", applyFilter);
    console.error(error);
  }
}

init();
