const html = document.documentElement;

// Saved choices (theme, language), shared by every page and tab of the site through
// localStorage. Two fallbacks cover pages opened straight from disk, where browsers
// do not share storage between files: window.name (same tab) and the links themselves.
function getPref(key) {
  if (location.protocol === "file:") {
    const fromLink = new URLSearchParams(location.search).get(key);
    if (fromLink) return fromLink;
  }
  try {
    const value = localStorage.getItem(key);
    if (value) return value;
  } catch {}
  try { return JSON.parse(window.name)[key] || null; } catch { return null; }
}

function setPref(key, value) {
  try { localStorage.setItem(key, value); } catch {}
  let data = {};
  try { data = JSON.parse(window.name) || {}; } catch {}
  data[key] = value;
  window.name = JSON.stringify(data);
  carryLinks();
}

// Only used when the site is opened from disk: put the choices into the page links so
// the next page picks them up. On the live site this does nothing.
function carryLinks() {
  if (location.protocol !== "file:") return;
  const theme = html.dataset.theme === "dark" ? "dark" : "light";
  const lang = html.lang === "sw" ? "sw" : "en";
  document.querySelectorAll("a[href]").forEach((a) => {
    const href = a.getAttribute("href");
    if (/^(#|mailto:|tel:|https?:)/.test(href)) return;
    const [path, hash] = href.split("#");
    const base = path.split("?")[0];
    a.setAttribute("href", `${base}?theme=${theme}&lang=${lang}` + (hash ? "#" + hash : ""));
  });
}

// English / Swahili toggle. Anything with data-en and data-sw gets swapped.
const langBtn = document.getElementById("lang");

function setLang(lang) {
  html.lang = lang;
  document.querySelectorAll("[data-en]").forEach((el) => {
    el.textContent = el.dataset[lang] || el.dataset.en;
  });
  // the button shows the language you'd switch TO
  langBtn.textContent = lang === "en" ? "SW" : "EN";
  setPref("lang", lang);
}

const savedLang = getPref("lang");
if (savedLang && savedLang !== "en") setLang(savedLang);

langBtn.addEventListener("click", () => {
  setLang(html.lang === "en" ? "sw" : "en");
});

// Dark mode. The saved choice is applied in each page's <head> before it paints.
const themeBtn = document.getElementById("theme");

function paintThemeButton() {
  const dark = html.dataset.theme === "dark";
  themeBtn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
  themeBtn.setAttribute("aria-pressed", dark);
}

themeBtn.addEventListener("click", () => {
  html.dataset.theme = html.dataset.theme === "dark" ? "light" : "dark";
  setPref("theme", html.dataset.theme);
  paintThemeButton();
});
paintThemeButton();

// Photos: swap the grey placeholder for the real image once it loads.
// If a file is missing the placeholder just stays.
document.querySelectorAll(".photo[data-src]").forEach((box) => {
  const img = new Image();
  img.alt = box.dataset.alt || "";
  img.onload = () => box.replaceChildren(img);
  img.src = box.dataset.src;
});

// Contact form opens the visitor's mail app. Works, but plenty of phones have
// no mail app set up. Swap for Formspree or similar if messages go missing.
const form = document.querySelector("form[data-mailto]");
if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const subject = encodeURIComponent("Website message from " + data.get("name"));
    const body = encodeURIComponent(data.get("message") + "\n\nReply to: " + data.get("email"));
    location.href = `mailto:${form.dataset.mailto}?subject=${subject}&body=${body}`;
  });
}

// Mobile menu
const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");

function setMenu(open) {
  nav.classList.toggle("open", open);
  menuBtn.setAttribute("aria-expanded", open);
}

menuBtn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});

// Keep other open tabs in step: when the choice changes in one tab, the rest follow.
window.addEventListener("storage", (e) => {
  if (e.key === "theme" && e.newValue) {
    html.dataset.theme = e.newValue === "dark" ? "dark" : "light";
    paintThemeButton();
  }
  if (e.key === "lang" && e.newValue) setLang(e.newValue);
});

carryLinks();
