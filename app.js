const STORAGE_KEYS = { favorites: "glow-favorites-v1", personal: "glow-personal-v1" };
const $ = (selector) => document.querySelector(selector);
let quotes = [];
let dailyQuote = null;
let showFavorites = false;
let searchTerm = "";
let toastTimer;

const readStore = (key, fallback) => {
  try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; }
};
const writeStore = (key, value) => localStorage.setItem(key, JSON.stringify(value));
const favorites = () => readStore(STORAGE_KEYS.favorites, []);
const personalQuotes = () => readStore(STORAGE_KEYS.personal, []);

function todayString() {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,"0")}-${String(d.getDate()).padStart(2,"0")}`;
}
function showToast(message) {
  const el = $("#toast");
  el.textContent = message;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2200);
}
function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, ch => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[ch]));
}
function allQuotes() { return [...quotes, ...personalQuotes()]; }
function isFavorite(id) { return favorites().includes(id); }
function toggleFavorite(id) {
  const next = favorites();
  const updated = next.includes(id) ? next.filter(x => x !== id) : [...next, id];
  writeStore(STORAGE_KEYS.favorites, updated);
  renderQuotes();
  if (dailyQuote?.id === id) updateDailyFavoriteButton();
  showToast(updated.includes(id) ? "已加入收藏 ✦" : "已從收藏移除");
}
function updateDailyFavoriteButton() {
  const btn = $("#daily-favorite");
  if (!dailyQuote) return;
  const saved = isFavorite(dailyQuote.id);
  btn.textContent = saved ? "♥ 已收藏" : "♡ 收藏";
  btn.setAttribute("aria-pressed", String(saved));
}
async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
    showToast("已複製語錄，可以分享了");
  } catch {
    const area = document.createElement("textarea");
    area.value = text; document.body.appendChild(area); area.select();
    document.execCommand("copy"); area.remove(); showToast("已複製語錄");
  }
}
async function shareQuote(quote) {
  const text = `「${quote.text}」\n— ${quote.author || "微光日記"}\n\n微光日記｜把一點光，留給今天。`;
  if (navigator.share) {
    try { await navigator.share({ title: "微光日記｜心情語錄", text, url: location.href }); }
    catch (error) { if (error.name !== "AbortError") copyText(text); }
  } else copyText(text);
}
function renderDaily() {
  const today = todayString();
  $("#today-date").textContent = today.replaceAll("-", " / ");
  const dailyId = window.dailyData?.date === today ? window.dailyData.quote_id : null;
  dailyQuote = allQuotes().find(q => q.id === dailyId) || quotes[Math.floor((Date.now() / 86400000)) % quotes.length] || quotes[0];
  $("#daily-text").textContent = dailyQuote.text;
  $("#daily-author").textContent = `— ${dailyQuote.author || "微光日記"}`;
  updateDailyFavoriteButton();
}
function renderQuotes() {
  const favSet = new Set(favorites());
  const filtered = allQuotes().filter(q => {
    const matchesSearch = !searchTerm || `${q.text} ${q.author || ""} ${q.category || ""}`.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesSearch && (!showFavorites || favSet.has(q.id));
  });
  $("#result-count").textContent = `共 ${filtered.length} 則語錄`;
  $("#quote-grid").innerHTML = filtered.map(q => `
    <article class="quote-card">
      <span class="mini-mark">“</span>
      <blockquote>${escapeHTML(q.text)}</blockquote>
      <footer><span>${escapeHTML(q.author || "微光日記")} · ${escapeHTML(q.source || "個人語錄")}</span>
        <span class="card-mini-actions">
          <button class="mini-action ${isFavorite(q.id) ? "saved" : ""}" data-favorite="${escapeHTML(q.id)}" aria-label="${isFavorite(q.id) ? "取消收藏" : "收藏"}" title="收藏">${isFavorite(q.id) ? "♥" : "♡"}</button>
          <button class="mini-action" data-share="${escapeHTML(q.id)}" aria-label="分享語錄" title="分享">↗</button>
          <button class="mini-action" data-copy="${escapeHTML(q.id)}" aria-label="複製語錄" title="複製">▢</button>
        </span>
      </footer>
    </article>`).join("");
  $("#empty-state").hidden = filtered.length > 0;
}
function wireEvents() {
  $("#daily-favorite").addEventListener("click", () => dailyQuote && toggleFavorite(dailyQuote.id));
  $("#daily-copy").addEventListener("click", () => dailyQuote && copyText(`「${dailyQuote.text}」\n— ${dailyQuote.author || "微光日記"}`));
  $("#daily-share").addEventListener("click", () => dailyQuote && shareQuote(dailyQuote));
  $("#search-input").addEventListener("input", e => { searchTerm = e.target.value.trim(); renderQuotes(); });
  $("#all-filter").addEventListener("click", () => { showFavorites = false; updateFilters(); renderQuotes(); });
  $("#favorites-filter").addEventListener("click", () => { showFavorites = true; updateFilters(); renderQuotes(); });
  $("#quote-grid").addEventListener("click", e => {
    const fav = e.target.closest("[data-favorite]");
    const share = e.target.closest("[data-share]");
    const copy = e.target.closest("[data-copy]");
    if (fav) toggleFavorite(fav.dataset.favorite);
    if (share) { const q = allQuotes().find(x => x.id === share.dataset.share); if (q) shareQuote(q); }
    if (copy) { const q = allQuotes().find(x => x.id === copy.dataset.copy); if (q) copyText(`「${q.text}」\n— ${q.author || "微光日記"}`); }
  });
  $("#own-quote").addEventListener("input", e => $("#char-count").textContent = `${e.target.value.length} / 160`);
  $("#add-form").addEventListener("submit", e => {
    e.preventDefault();
    const text = $("#own-quote").value.trim();
    if (!text) return;
    const item = { id: `mine-${Date.now()}`, text, category: "正能量", source: "個人語錄", author: "我" };
    writeStore(STORAGE_KEYS.personal, [item, ...personalQuotes()]);
    $("#own-quote").value = ""; $("#char-count").textContent = "0 / 160";
    showFavorites = false; updateFilters(); renderQuotes(); showToast("已新增到這台裝置的語錄清單");
  });
  document.addEventListener("keydown", e => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") { e.preventDefault(); $("#search-input").focus(); }
  });
}
function updateFilters() {
  $("#all-filter").classList.toggle("active", !showFavorites);
  $("#favorites-filter").classList.toggle("active", showFavorites);
}
async function init() {
  try {
    const [quotesResponse, dailyResponse] = await Promise.all([
      fetch("data/quotes.json"), fetch("data/daily.json").catch(() => null)
    ]);
    if (!quotesResponse.ok) throw new Error("無法讀取語錄資料");
    quotes = await quotesResponse.json();
    window.dailyData = dailyResponse?.ok ? await dailyResponse.json() : null;
  } catch (err) {
    $("#daily-text").textContent = "語錄資料暫時無法載入，請確認網站檔案已完整上傳。";
    console.error(err); return;
  }
  $("#year").textContent = new Date().getFullYear();
  renderDaily(); renderQuotes(); wireEvents();
}
init();