// DSTI — Dig Site Tux Img: directory logic with live search, name filter, and auto-suggest
const CATEGORIES = ["All"].concat(Array.from(new Set(websitesData.map((d) => d.category))));

let activeCategory = "All";
let searchTerm = "";
let nameOnly = true;
let suggestIndex = -1;
let currentSuggestions = [];

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function catColorClass(cat) {
  return /AI|Dark/i.test(cat || "") ? "cat-badge--red" : "";
}

function matches(item) {
  if (activeCategory !== "All" && item.category !== activeCategory) return false;
  const q = searchTerm.trim().toLowerCase();
  if (!q) return true;
  if (nameOnly) {
    return item.name.toLowerCase().includes(q) || item.url.toLowerCase().includes(q);
  }
  return (
    item.name.toLowerCase().includes(q) ||
    item.url.toLowerCase().includes(q) ||
    item.use.toLowerCase().includes(q) ||
    item.category.toLowerCase().includes(q) ||
    (item.tag || "").toLowerCase().includes(q)
  );
}

// rank suggestions: prefix matches first, then substring
function getSuggestions(q) {
  const term = q.trim().toLowerCase();
  if (!term) return [];
  const pool = websitesData.filter((i) => activeCategory === "All" || i.category === activeCategory);
  const prefix = [];
  const sub = [];
  pool.forEach((item) => {
    const name = item.name.toLowerCase();
    if (name.startsWith(term)) prefix.push(item);
    else if (name.includes(term) || item.url.toLowerCase().includes(term)) sub.push(item);
  });
  return prefix.concat(sub).slice(0, 7);
}

function highlight(text, q) {
  const term = q.trim();
  if (!term) return escapeHtml(text);
  const idx = text.toLowerCase().indexOf(term.toLowerCase());
  if (idx === -1) return escapeHtml(text);
  return (
    escapeHtml(text.slice(0, idx)) +
    '<span class="hl">' + escapeHtml(text.slice(idx, idx + term.length)) + "</span>" +
    escapeHtml(text.slice(idx + term.length))
  );
}

function renderCategories() {
  const wrap = document.getElementById("categories");
  const counts = {};
  CATEGORIES.forEach((c) => {
    counts[c] = c === "All" ? websitesData.length : websitesData.filter((i) => i.category === c).length;
  });
  wrap.innerHTML = CATEGORIES.map((c) => {
    const active = c === activeCategory ? "active" : "";
    return `<button class="cat-pill ${active}" data-cat="${escapeHtml(c)}" type="button">${escapeHtml(c)} (${counts[c]})</button>`;
  }).join("");
  wrap.querySelectorAll(".cat-pill").forEach((btn) => {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.cat;
      renderCategories();
      renderTable();
      renderSuggestions();
    });
  });
}

function showToast(msg) {
  const t = document.getElementById("toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._timer);
  t._timer = setTimeout(() => t.classList.remove("show"), 1400);
}

async function copyUrl(url, btn) {
  try {
    await navigator.clipboard.writeText(url);
  } catch (e) {
    const ta = document.createElement("textarea");
    ta.value = url;
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }
  btn.textContent = "Copied!";
  btn.classList.add("copied");
  showToast("Copied!");
  setTimeout(() => {
    btn.textContent = "Copy";
    btn.classList.remove("copied");
  }, 1200);
}

function renderTable() {
  const body = document.getElementById("tableBody");
  const filtered = websitesData.filter(matches);
  if (filtered.length === 0) {
    body.innerHTML = `<tr class="empty-row"><td colspan="5">[NO MATCHES] — try a different search or category.</td></tr>`;
  } else {
    body.innerHTML = filtered.map((item) => {
      const idx = String(item.id).padStart(3, "0");
      const badgeClass = catColorClass(item.category);
      return `
        <tr id="row-${item.id}">
          <td class="col-id">#${idx}</td>
          <td class="col-site">
            <div class="site-name">${escapeHtml(item.name)}</div>
            <div class="url-row">
              <a class="site-url" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(item.url)}</a>
              <button class="btn btn--copy" data-url="${escapeHtml(item.url)}" type="button">Copy</button>
            </div>
          </td>
          <td class="col-cat"><span class="cat-badge ${badgeClass}">${escapeHtml(item.category)}</span></td>
          <td class="col-use">${escapeHtml(item.use)}</td>
          <td class="col-status">
            <div class="status-dot">Active</div>
            <div class="actions">
              <a class="btn btn--visit" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">Visit ↗</a>
            </div>
          </td>
        </tr>`;
    }).join("");
  }

  document.querySelector(".status-line").innerHTML =
    `Showing <span class="status-line__num">${filtered.length}</span> of <span class="status-line__num">${websitesData.length}</span> verified tools. Click any copy icon to grab the URL.`;

  body.querySelectorAll(".btn--copy").forEach((btn) => {
    btn.addEventListener("click", () => copyUrl(btn.dataset.url, btn));
  });
}

function renderSuggestions() {
  const box = document.getElementById("suggest");
  const q = searchTerm.trim();
  if (!q) {
    box.innerHTML = "";
    currentSuggestions = [];
    suggestIndex = -1;
    return;
  }
  currentSuggestions = getSuggestions(q);
  if (currentSuggestions.length === 0) {
    box.innerHTML = `<div class="suggest__list"><div class="suggest__empty">No matching websites found.</div></div>`;
    return;
  }
  box.innerHTML = `<div class="suggest__list">` + currentSuggestions.map((item, i) => {
    const idx = String(item.id).padStart(3, "0");
    const badgeClass = catColorClass(item.category);
    return `
      <div class="suggest__item ${i === suggestIndex ? "active" : ""}" data-id="${item.id}" data-i="${i}">
        <div class="suggest__left">
          <div class="suggest__title"><span class="suggest__id">#${idx}</span> ${highlight(item.name, q)}</div>
          <div class="suggest__meta">
            <span class="cat-badge ${badgeClass}">${escapeHtml(item.category)}</span>
            <span class="suggest__summary">${escapeHtml(item.use)}</span>
          </div>
        </div>
        <a class="suggest__open" href="${escapeHtml(item.url)}" target="_blank" rel="noopener noreferrer">Open ↗</a>
      </div>`;
  }).join("") + `</div>`;

  box.querySelectorAll(".suggest__item").forEach((el) => {
    el.addEventListener("click", (e) => {
      if (e.target.closest(".suggest__open")) return;
      selectSuggestion(Number(el.dataset.id));
    });
  });
}

function selectSuggestion(id) {
  const item = websitesData.find((x) => x.id === id);
  if (!item) return;
  // clear search to show the row, then scroll + flash
  searchTerm = "";
  document.getElementById("search").value = "";
  document.getElementById("suggest").innerHTML = "";
  currentSuggestions = [];
  suggestIndex = -1;
  renderTable();
  const row = document.getElementById("row-" + id);
  if (row) {
    row.scrollIntoView({ behavior: "smooth", block: "center" });
    row.classList.add("flash");
    setTimeout(() => row.classList.remove("flash"), 1300);
  }
}

// search input
const searchInput = document.getElementById("search");
searchInput.addEventListener("input", (e) => {
  searchTerm = e.target.value;
  suggestIndex = -1;
  renderTable();
  renderSuggestions();
});

// keyboard nav
searchInput.addEventListener("keydown", (e) => {
  if (!currentSuggestions.length) return;
  if (e.key === "ArrowDown") {
    e.preventDefault();
    suggestIndex = (suggestIndex + 1) % currentSuggestions.length;
    renderSuggestions();
  } else if (e.key === "ArrowUp") {
    e.preventDefault();
    suggestIndex = (suggestIndex - 1 + currentSuggestions.length) % currentSuggestions.length;
    renderSuggestions();
  } else if (e.key === "Enter") {
    e.preventDefault();
    if (suggestIndex >= 0 && currentSuggestions[suggestIndex]) {
      selectSuggestion(currentSuggestions[suggestIndex].id);
    } else if (currentSuggestions[0]) {
      selectSuggestion(currentSuggestions[0].id);
    }
  } else if (e.key === "Escape") {
    document.getElementById("suggest").innerHTML = "";
    currentSuggestions = [];
    suggestIndex = -1;
  }
});

// clear button
document.getElementById("clearBtn").addEventListener("click", () => {
  searchTerm = "";
  searchInput.value = "";
  document.getElementById("suggest").innerHTML = "";
  currentSuggestions = [];
  suggestIndex = -1;
  renderTable();
  searchInput.focus();
});

// name-only toggle
document.getElementById("nameOnlyToggle").addEventListener("change", (e) => {
  nameOnly = e.target.checked;
  renderTable();
  renderSuggestions();
});

// dig button
document.getElementById("digBtn").addEventListener("click", () => {
  searchTerm = searchInput.value;
  renderTable();
  renderSuggestions();
});

// random tool
document.getElementById("randomBtn").addEventListener("click", () => {
  const pool = websitesData.filter(matches);
  const src = pool.length ? pool : websitesData;
  const pick = src[Math.floor(Math.random() * src.length)];
  window.open(pick.url, "_blank", "noopener");
});

// theme toggle
function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem("dsti-theme", theme);
  document.querySelectorAll(".theme-dock__btn").forEach((b) => {
    b.classList.toggle("active", b.dataset.theme === theme);
  });
}
document.querySelectorAll(".theme-dock__btn").forEach((btn) => {
  btn.addEventListener("click", () => applyTheme(btn.dataset.theme));
});
const saved = localStorage.getItem("dsti-theme");
applyTheme(saved === "light" ? "light" : "dark");

renderCategories();
renderTable();
