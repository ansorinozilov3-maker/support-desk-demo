"use strict";

/* ============================================================
   Панель поддержки — клиентская часть (без зависимостей)
   ============================================================ */

const $ = id => document.getElementById(id);
const NS = "http://www.w3.org/2000/svg";

/* ---------- Иконки ---------- */
const ICONS = {
  chat: '<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 8.6 8.6 0 0 1-3.6-.8L3 21l1.9-5.3A8.4 8.4 0 1 1 21 11.5z"/>',
  send: '<path d="M22 2 11 13"/><path d="M22 2 15 22l-4-9-9-4 20-7z"/>',
  clip: '<path d="m21.4 11-9.2 9.2a6 6 0 0 1-8.5-8.5l8.6-8.6A4 4 0 1 1 18 8.8l-8.6 8.6a2 2 0 0 1-2.8-2.8l8.5-8.5"/>',
  zap: '<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M6.3 17.7l-1.4 1.4M19.1 4.9l-1.4 1.4"/>',
  moon: '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',
  users: '<path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',
  logout: '<path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4M16 17l5-5-5-5M21 12H9"/>',
  search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
  x: '<path d="M18 6 6 18M6 6l12 12"/>',
  back: '<path d="m15 18-6-6 6-6"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3"/>',
  lock: '<rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/>',
  claim: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="m16 11 2 2 4-4"/>',
  undo: '<path d="M3 7v6h6"/><path d="M21 17a9 9 0 0 0-15-6.7L3 13"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  copy: '<rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/>',
  clock: '<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>',
  eye: '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/>',
  trash: '<path d="M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"/>',
  key: '<circle cx="7.5" cy="15.5" r="5.5"/><path d="m21 2-9.6 9.6M15.5 7.5l3 3"/>',
  ban: '<circle cx="12" cy="12" r="10"/><path d="m4.9 4.9 14.2 14.2"/>',
  link: '<path d="M10 13a5 5 0 0 0 7.5.5l3-3a5 5 0 0 0-7-7l-1.7 1.7"/><path d="M14 11a5 5 0 0 0-7.5-.5l-3 3a5 5 0 0 0 7 7l1.7-1.7"/>',
  inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.5 5.1 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.5-6.9A2 2 0 0 0 16.8 4H7.2a2 2 0 0 0-1.7 1.1z"/>',
  camera: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9M13.7 21a2 2 0 0 1-3.4 0"/>',
};

function icon(name) {
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("class", "i");
  svg.innerHTML = ICONS[name] || "";
  return svg;
}

function hydrateIcons(root = document) {
  root.querySelectorAll("i[data-i]").forEach(el => el.replaceWith(icon(el.dataset.i)));
}

/* ---------- Мини-конструктор DOM (без innerHTML — безопасно) ---------- */
function h(tag, props, ...kids) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(props || {})) {
    if (value == null || value === false) continue;
    if (key === "class") el.className = value;
    else if (key === "text") el.textContent = value;
    else if (key === "style") el.style.cssText = value;
    else if (key.startsWith("on")) el.addEventListener(key.slice(2), value);
    else el.setAttribute(key, value === true ? "" : value);
  }
  for (const kid of kids.flat()) {
    if (kid == null || kid === false) continue;
    el.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
  }
  return el;
}

/* ---------- Хранилище и состояние ---------- */
const store = {
  get(key, area = sessionStorage) { try { return area.getItem(key); } catch { return null; } },
  set(key, value, area = sessionStorage) { try { area.setItem(key, value); } catch {} },
  del(key, area = sessionStorage) { try { area.removeItem(key); } catch {} },
};

const ROLE = { owner: "Владелец", deputy: "Заместитель", admin: "Администратор" };
const STATUS = { open: "Свободно", in_progress: "В работе", closed: "Закрыто" };
const LABEL = {
  photo: "📷 Фото", document: "📎 Документ", voice: "🎤 Голосовое",
  audio: "🎵 Аудио", video: "🎬 Видео", video_note: "⭕ Видеосообщение",
};

const S = {
  token: "public-demo-session",
  me: null,
  brand: "Support Desk",
  maxMb: 20,
  tickets: [],
  sel: null,
  filter: "active",
  q: "",
  quick: [],
  file: null,
  canReply: false,
  sending: false,
  known: {},
  firstLoad: true,
  timers: [],
  claimTimer: null,
  stateSig: "",
  rendered: [],
  lastDay: "",
  lastSender: null,
  msgBusy: false,
};

/* ---------- Форматирование ---------- */
const parseTs = s => (s ? new Date(String(s).replace(" ", "T") + "Z") : null);
const pad = n => String(n).padStart(2, "0");
const fmtTime = d => (d ? `${pad(d.getHours())}:${pad(d.getMinutes())}` : "");

function fmtListTime(d) {
  if (!d) return "";
  const now = new Date();
  if (d.toDateString() === now.toDateString()) return fmtTime(d);
  const y = new Date(now - 864e5);
  if (d.toDateString() === y.toDateString()) return "Вчера";
  return `${pad(d.getDate())}.${pad(d.getMonth() + 1)}`;
}

function fmtDay(d) {
  if (!d) return "";
  const now = new Date();
  if (d.toDateString() === now.toDateString()) return "Сегодня";
  if (d.toDateString() === new Date(now - 864e5).toDateString()) return "Вчера";
  return d.toLocaleDateString("ru-RU", {
    day: "numeric", month: "long", year: d.getFullYear() === now.getFullYear() ? undefined : "numeric",
  });
}

const fmtFull = sec => new Date(sec * 1000).toLocaleString("ru-RU", {
  day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit",
});

function fmtDuration(sec) {
  if (sec == null) return "–";
  if (sec < 60) return "<1 мин";
  if (sec < 3600) return Math.round(sec / 60) + " мин";
  const hours = Math.floor(sec / 3600);
  return `${hours} ч ${Math.round((sec % 3600) / 60)} м`;
}

function fmtLeft(sec) {
  return [Math.floor(sec / 3600), Math.floor((sec % 3600) / 60), sec % 60].map(pad).join(":");
}

function fmtSize(bytes) {
  if (bytes < 1024) return bytes + " Б";
  if (bytes < 1048576) return Math.round(bytes / 1024) + " КБ";
  return (bytes / 1048576).toFixed(1) + " МБ";
}

function initials(name) {
  const parts = String(name || "?").trim().split(/\s+/).slice(0, 2);
  return parts.map(p => p[0] || "").join("").toUpperCase() || "?";
}

function parseMsg(text) {
  if (text && text[0] === "{") {
    try {
      const o = JSON.parse(text);
      if (o && o.type && o.file) return o;
    } catch {}
  }
  return { type: "text", text: text || "" };
}

function previewOf(text) {
  const m = parseMsg(text);
  if (m.type === "text") return m.text.replace(/\s+/g, " ").trim();
  return (LABEL[m.type] || "📎 Файл") + (m.caption ? ": " + m.caption : "");
}

/* ---------- Уведомления на экране ---------- */
function toast(message) {
  const el = h("div", { class: "toast", text: message });
  $("toasts").append(el);
  setTimeout(() => el.remove(), 3400);
}

function confirmBox(title, text, okLabel = "Подтвердить") {
  return new Promise(resolve => {
    const done = value => { overlay.remove(); resolve(value); };
    const overlay = h("div", { class: "overlay", "data-esc": "1", onclick: e => { if (e.target === overlay) done(false); } },
      h("div", { class: "modal sm" },
        h("div", { class: "modal-head" }, h("h2", { text: title })),
        h("div", { class: "modal-body" },
          h("p", { class: "t", text }),
          h("div", { class: "modal-actions" },
            h("button", { class: "btn outline", text: "Отмена", onclick: () => done(false) }),
            h("button", { class: "btn", text: okLabel, onclick: () => done(true) })))));
    overlay._cancel = () => done(false);
    document.body.append(overlay);
  });
}

function lightbox(url) {
  const box = h("div", { class: "lightbox", "data-esc": "1", onclick: () => box.remove() }, h("img", { src: url, alt: "" }));
  box._cancel = () => box.remove();
  document.body.append(box);
}

let audioCtx;
function beep() {
  try {
    audioCtx = audioCtx || new (window.AudioContext || window.webkitAudioContext)();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.frequency.value = 880;
    const t = audioCtx.currentTime;
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.12, t + 0.02);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.25);
    osc.start();
    osc.stop(t + 0.26);
  } catch {}
}

async function copyText(text) {
  try {
    await navigator.clipboard.writeText(text);
  } catch {
    const tmp = h("textarea", { style: "position:fixed;opacity:0" });
    tmp.value = text;
    document.body.append(tmp);
    tmp.select();
    document.execCommand("copy");
    tmp.remove();
  }
  toast("Скопировано");
}

/* ---------- Аватарки ---------- */
function avatarNode(name, file, cls = "") {
  const el = h("div", { class: "avatar " + cls, text: initials(name) });
  if (file) {
    blobUrl(file).then(url => {
      el.style.backgroundImage = `url("${url}")`;
      el.classList.add("has-img");
      el.textContent = "";
    }).catch(() => {});
  }
  return el;
}

/* Квадратная обрезка по центру до 256×256 — фото получается лёгким */
async function squarePhoto(file, size = 256) {
  const bitmap = await createImageBitmap(file);
  const side = Math.min(bitmap.width, bitmap.height);
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = size;
  canvas.getContext("2d").drawImage(
    bitmap, (bitmap.width - side) / 2, (bitmap.height - side) / 2, side, side, 0, 0, size, size,
  );
  return new Promise((resolve, reject) =>
    canvas.toBlob(b => (b ? resolve(b) : reject(new Error("fail"))), "image/jpeg", 0.9));
}

/* ---------- Запросы к серверу ---------- */
async function api(path, opts = {}) {
  const headers = { ...(opts.headers || {}) };
  if (S.token) headers.Authorization = "Bearer " + S.token;

  let body = opts.body;
  if (body && !(body instanceof FormData) && typeof body !== "string") {
    body = JSON.stringify(body);
    headers["Content-Type"] = "application/json";
  }

  const res = await fetch(path, { method: opts.method || "GET", headers, body });

  if (res.status === 401 && S.token && !opts.noAuthRedirect) {
    logout(true);
    throw new Error("Сессия истекла. Войдите снова.");
  }

  let data = null;
  try { data = await res.json(); } catch {}

  if (!res.ok) {
    const detail = data && data.detail;
    throw new Error(typeof detail === "string" ? detail : "Проверьте введённые данные");
  }
  return data;
}

const blobs = new Map();
function blobUrl(file) {
  if (!blobs.has(file)) {
    const promise = fetch("/media/" + encodeURIComponent(file), {
      headers: { Authorization: "Bearer " + S.token },
    }).then(async res => {
      if (!res.ok) throw new Error("not found");
      return URL.createObjectURL(await res.blob());
    });
    promise.catch(() => blobs.delete(file));
    blobs.set(file, promise);
  }
  return blobs.get(file);
}

/* ============================================================
   Вход / выход
   ============================================================ */
async function loadBrand() {
  try {
    const cfg = await (await fetch("/api/config")).json();
    S.brand = cfg.brand || S.brand;
    S.maxMb = cfg.max_upload_mb || S.maxMb;
  } catch {}
  document.title = S.brand;
  $("loginBrand").textContent = S.brand;
  $("brandName").textContent = S.brand;
}

function showLogin(message) {
  $("app").hidden = true;
  $("login").hidden = false;
  $("loginErr").textContent = message || "";
  $("loginPass").value = "";
  setTimeout(() => $("loginUser").focus(), 50);
}

async function enterApp() {
  $("login").hidden = true;
  $("app").hidden = false;

  renderMe();
  $("staffBtn").hidden = !["owner", "deputy"].includes(S.me.role);
  $("tabs").querySelector('[data-f="mine"]').firstChild.textContent =
    S.me.role === "owner" ? "В работе " : "Мои ";

  S.firstLoad = true;
  S.known = {};
  closeChat();
  await Promise.all([refreshTickets(true), refreshStats(), loadQuick()]);
  S.firstLoad = false;

  stopTimers();
  S.timers.push(
    setInterval(refreshTickets, 4000),
    setInterval(refreshStats, 15000),
    setInterval(() => refreshMessages(false), 3000),
  );
}

function renderMe() {
  $("meName").textContent = S.me.username;
  $("meRole").textContent = ROLE[S.me.role] || S.me.role;

  const node = avatarNode(S.me.username, S.me.avatar, "sm");
  node.id = "meAvatar";
  node.title = "Изменить фото профиля";
  node.addEventListener("click", openProfile);
  $("meAvatar").replaceWith(node);
}

function openProfile() {
  const input = h("input", { type: "file", accept: "image/*", hidden: true });
  const holder = h("div");
  const buttons = h("div", { class: "row-btns" });
  const overlay = h("div", { class: "overlay", "data-esc": "1", onclick: e => { if (e.target === overlay) overlay.remove(); } });

  const draw = () => {
    holder.replaceChildren(avatarNode(S.me.username, S.me.avatar));
    buttons.replaceChildren(
      h("button", { class: "btn", onclick: () => input.click() }, icon("plus"), S.me.avatar ? "Заменить фото" : "Загрузить фото"),
      S.me.avatar ? h("button", { class: "btn outline", onclick: remove }, icon("trash"), "Удалить") : null);
  };

  const done = message => { S.me.avatar = message; renderMe(); draw(); };

  async function upload(file) {
    try {
      let blob;
      try { blob = await squarePhoto(file); } catch { blob = file; }
      const form = new FormData();
      form.append("file", blob, "avatar.jpg");
      const data = await api("/auth/avatar", { method: "POST", body: form });
      done(data.avatar);
      toast("Фото обновлено");
    } catch (error) {
      toast(error.message);
    }
  }

  async function remove() {
    try {
      await api("/auth/avatar", { method: "DELETE" });
      done(null);
      toast("Фото удалено");
    } catch (error) {
      toast(error.message);
    }
  }

  input.addEventListener("change", () => { if (input.files[0]) upload(input.files[0]); });

  overlay.append(h("div", { class: "modal sm" },
    h("div", { class: "modal-head" }, h("h2", { text: "Профиль" }),
      h("button", { class: "icon-btn", onclick: () => overlay.remove() }, icon("x"))),
    h("div", { class: "modal-body" },
      h("div", { class: "profile profile-box" },
        holder,
        h("h3", { text: S.me.username }),
        h("p", { text: ROLE[S.me.role] || S.me.role }),
        buttons, input,
        h("p", { class: "hint", style: "margin-top:14px", text: "Фото обрезается по центру до квадрата. Его увидят коллеги в разделе «Команда»." })))));
  overlay._cancel = () => overlay.remove();
  document.body.append(overlay);
  draw();
}

function stopTimers() {
  S.timers.forEach(clearInterval);
  S.timers = [];
  clearInterval(S.claimTimer);
}

async function logout(expired) {
  if (!expired && S.token) {
    try { await api("/auth/logout", { method: "POST", noAuthRedirect: true }); } catch {}
  }
  stopTimers();
  S.token = null;
  S.me = null;
  S.tickets = [];
  store.del("token");
  blobs.forEach(p => p.then(URL.revokeObjectURL).catch(() => {}));
  blobs.clear();
  document.title = S.brand;
  showLogin(expired ? "Сессия истекла. Войдите снова." : "");
}

$("loginForm").addEventListener("submit", async event => {
  event.preventDefault();
  const button = $("loginBtn");
  $("loginErr").textContent = "";
  button.disabled = true;
  try {
    const data = await api("/auth/login", {
      method: "POST", noAuthRedirect: true,
      body: { username: $("loginUser").value.trim(), password: $("loginPass").value },
    });
    S.token = data.access_token;
    S.me = data.admin;
    store.set("token", S.token);
    await enterApp();
  } catch (error) {
    $("loginErr").textContent = error.message;
  } finally {
    button.disabled = false;
  }
});

$("togglePw").addEventListener("click", () => {
  const input = $("loginPass");
  input.type = input.type === "password" ? "text" : "password";
});

$("logoutBtn").addEventListener("click", () => logout(false));
$("profileBtn").addEventListener("click", () => openProfile());
$("meName").parentElement.addEventListener("click", () => openProfile());

/* ---------- Тема и уведомления ---------- */
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  store.set("theme", theme, localStorage);
  $("themeBtn").replaceChildren(icon(theme === "dark" ? "sun" : "moon"));
}

$("themeBtn").addEventListener("click", () => {
  applyTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
});

$("notifyBtn").addEventListener("click", async () => {
  if (!("Notification" in window)) return toast("Браузер не поддерживает уведомления");
  const result = await Notification.requestPermission();
  toast(result === "granted" ? "Уведомления включены" : "Уведомления отключены в браузере");
});

/* ============================================================
   Список обращений
   ============================================================ */
const ticketById = id => S.tickets.find(t => t.id === id);

function matchesFilter(t) {
  const open = t.status !== "closed";
  switch (S.filter) {
    case "free": return open && t.assigned_admin_id == null;
    case "mine":
      return open && (S.me.role === "owner" ? t.assigned_admin_id != null : t.assigned_admin_id === S.me.id);
    case "closed": return !open;
    default: return open;
  }
}

function visibleTickets() {
  const q = S.q.trim().toLowerCase();
  return S.tickets.filter(t => {
    if (!matchesFilter(t)) return false;
    if (!q) return true;
    return [t.full_name, t.username, String(t.id), t.title, previewOf(t.last_message)]
      .some(v => String(v || "").toLowerCase().includes(q));
  });
}

function renderTabCounts() {
  const saved = S.filter;
  document.querySelectorAll("#tabs button").forEach(button => {
    S.filter = button.dataset.f;
    button.querySelector("em").textContent = S.tickets.filter(matchesFilter).length;
    button.classList.toggle("on", button.dataset.f === saved);
  });
  S.filter = saved;
}

function renderList() {
  const list = $("list");
  const items = visibleTickets();

  if (!items.length) {
    const texts = {
      active: ["Пока пусто", "Новые обращения появятся здесь автоматически."],
      free: ["Свободных нет", "Все обращения уже взяты в работу."],
      mine: ["Ничего в работе", "Откройте свободное обращение и нажмите «Взять в работу»."],
      closed: ["Архив пуст", "Закрытые обращения будут храниться здесь."],
    }[S.filter];
    const none = S.q.trim() ? ["Ничего не найдено", "Попробуйте изменить запрос."] : texts;
    list.replaceChildren(h("div", { class: "empty" }, icon("inbox"), h("b", { text: none[0] }), none[1]));
    return;
  }

  list.replaceChildren(...items.map(t => {
    const name = t.full_name || "Без имени";
    const holder = t.assigned_admin_id == null ? null
      : (t.assigned_admin_id === S.me.id ? "вы" : t.assigned_admin_username);
    const label = t.status === "closed" ? "Закрыто"
      : holder ? "В работе · " + holder : "Свободно";
    const prefix = t.last_sender === "admin" ? "Поддержка: " : "";

    return h("div", {
      class: "row" + (S.sel === t.id ? " on" : "") + (t.unread_count ? " unread" : ""),
      onclick: () => openTicket(t.id),
    },
      h("div", { class: "avatar" + (t.status === "closed" ? " ghost" : ""), text: initials(name) }),
      h("div", { class: "row-body" },
        h("div", { class: "row-head" },
          h("span", { class: "row-name", text: name }),
          h("span", { class: "row-time", text: fmtListTime(parseTs(t.last_message_at || t.updated_at)) })),
        h("div", { class: "row-prev", text: prefix + (previewOf(t.last_message) || t.title || "") }),
        h("div", { class: "row-meta" },
          h("span", { class: "dot " + t.status }),
          h("span", { text: label }),
          h("span", { text: "· №" + t.id }),
          h("span", { class: "sp" }),
          t.rating ? h("span", { text: "★ " + t.rating }) : null,
          t.unread_count ? h("span", { class: "badge", text: t.unread_count }) : null)));
  }));
}

function detectNew(list) {
  let unread = 0;
  for (const t of list) {
    unread += t.unread_count || 0;
    const before = S.known[t.id] || 0;

    if (!S.firstLoad && t.unread_count > before && t.id !== S.sel) {
      beep();
      if ("Notification" in window && Notification.permission === "granted") {
        const note = new Notification(S.brand, {
          body: `${t.full_name || "Клиент"}: ${previewOf(t.last_message)}`,
          tag: "ticket-" + t.id,
        });
        note.onclick = () => { window.focus(); openTicket(t.id); note.close(); };
      }
    }
    S.known[t.id] = t.unread_count || 0;
  }
  document.title = (unread ? `(${unread}) ` : "") + S.brand;
}

async function refreshTickets(initial) {
  try {
    const list = await api("/tickets");
    detectNew(list);
    S.tickets = list;
    renderTabCounts();
    renderList();

    if (S.sel) {
      const t = ticketById(S.sel);
      if (!t) {
        toast("Обращение больше недоступно");
        closeChat();
      } else {
        syncState(t);
      }
    }
  } catch (error) {
    if (initial === true) toast(error.message);
  }
}

async function refreshStats() {
  try {
    const s = await api("/stats");
    $("statFree").textContent = s.open_count;
    $("statWork").textContent = s.in_progress_count;
    $("statResp").textContent = fmtDuration(s.avg_first_response);
    $("statRate").textContent = s.avg_rating ? s.avg_rating.toFixed(1) + " ★" : "–";
  } catch {}
}

$("tabs").addEventListener("click", event => {
  const button = event.target.closest("button[data-f]");
  if (!button) return;
  S.filter = button.dataset.f;
  renderTabCounts();
  renderList();
});

let searchTimer;
$("q").addEventListener("input", event => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => { S.q = event.target.value; renderList(); }, 150);
});

/* ============================================================
   Чат
   ============================================================ */
function showChat(visible) {
  $("chat").hidden = !visible;
  $("placeholder").hidden = visible;
  $("app").classList.toggle("chat-open", visible);
}

function closeChat() {
  S.sel = null;
  S.stateSig = "";
  clearInterval(S.claimTimer);
  hideHist();
  closeQR();
  clearFile();
  showChat(false);
  if (S.me) renderList();
}

async function openTicket(id) {
  const t = ticketById(id);
  if (!t) return;

  S.sel = id;
  S.stateSig = "";
  S.rendered = [];
  S.lastDay = "";
  S.lastSender = null;
  hideHist();
  closeQR();
  clearFile();

  $("msgs").replaceChildren();
  showChat(true);
  renderHead(t);
  syncState(t, true);
  renderList();

  await refreshMessages(true);
  if (S.canReply && window.innerWidth > 860) $("text").focus();
}

$("backBtn").addEventListener("click", closeChat);

function renderHead(t) {
  const name = t.full_name || "Без имени";
  $("cAvatar").textContent = initials(name);
  $("cName").textContent = name;
  $("cSub").replaceChildren(
    t.username ? h("span", { text: "@" + t.username }) : null,
    h("span", { text: "№" + t.id }),
    h("span", { class: "pill " + (t.status === "closed" ? "line" : "inv") },
      h("span", { class: "dot " + t.status, style: t.status === "closed" ? "" : "background:currentColor;box-shadow:none" }),
      STATUS[t.status] || t.status),
    t.rating ? h("span", { class: "pill line", text: "★ " + t.rating }) : null);
}

function syncState(t, force) {
  const sig = [t.status, t.assigned_admin_id, t.first_response_at ? 1 : 0, t.rating].join("|");
  if (!force && sig === S.stateSig) return;
  S.stateSig = sig;
  renderHead(t);
  applyState(t);
}

function actionButton(label, iconName, handler, primary) {
  return h("button", { class: "btn sm" + (primary ? "" : " outline"), onclick: handler },
    icon(iconName), h("span", { text: label }));
}

function applyState(t) {
  const owner = S.me.role === "owner";
  const mine = t.assigned_admin_id === S.me.id;
  const free = t.assigned_admin_id == null;
  const claim = $("claim");
  const actions = $("cActions");

  clearInterval(S.claimTimer);
  actions.replaceChildren();
  claim.replaceChildren();
  claim.hidden = false;

  const info = h("span", { class: "msg" });
  claim.append(info);

  if (t.status === "closed") {
    info.textContent = t.rating
      ? `Обращение закрыто. Клиент оценил работу поддержки: ${t.rating} из 5.`
      : "Обращение закрыто. Если клиент напишет снова, откроется новое обращение.";
    S.canReply = false;
    setComposer(false, "Обращение закрыто");
    return;
  }

  if (free) {
    info.replaceChildren("Обращение свободно. ", h("b", { text: owner ? "Вы можете отвечать как владелец." : "Возьмите его в работу, чтобы ответить." }));
    if (!owner) actions.append(actionButton("Взять в работу", "claim", claimTicket, true));
    S.canReply = owner;
  } else if (mine) {
    const left = t.claim_seconds_left;
    if (left == null) {
      info.textContent = "Обращение закреплено за вами.";
    } else {
      const deadline = Date.now() + left * 1000;
      const tick = () => {
        const rest = Math.max(0, Math.round((deadline - Date.now()) / 1000));
        if (rest === 0) {
          info.textContent = "Время вышло — обращение возвращается в очередь.";
          clearInterval(S.claimTimer);
          setTimeout(refreshTickets, 1500);
          return;
        }
        info.replaceChildren("Ответьте клиенту в течение ", h("b", { text: fmtLeft(rest) }), " — иначе обращение вернётся в очередь.");
      };
      tick();
      S.claimTimer = setInterval(tick, 1000);
    }
    actions.append(actionButton("Отпустить", "undo", releaseTicket));
    S.canReply = true;
  } else {
    info.replaceChildren("В работе у ", h("b", { text: t.assigned_admin_username || "другого сотрудника" }), ".");
    if (owner) actions.append(actionButton("Снять", "undo", releaseTicket));
    S.canReply = owner;
  }

  if (mine || owner) actions.append(actionButton("Закрыть", "lock", closeTicket));
  setComposer(S.canReply, free ? "Возьмите обращение, чтобы ответить" : "Обращение ведёт другой сотрудник");
}

async function act(promise, okMessage) {
  try {
    await promise;
    if (okMessage) toast(okMessage);
  } catch (error) {
    toast(error.message);
  }
  await refreshTickets();
}

const claimTicket = () => act(api(`/tickets/${S.sel}/claim`, { method: "POST" }), "Обращение закреплено за вами");

async function releaseTicket() {
  const ok = await confirmBox("Вернуть в очередь?", "Обращение снова станет свободным, его сможет взять другой сотрудник.", "Вернуть");
  if (ok) await act(api(`/tickets/${S.sel}/release`, { method: "POST" }), "Обращение возвращено в очередь");
}

async function closeTicket() {
  const ok = await confirmBox("Закрыть обращение?", "Клиент получит уведомление и сможет оценить работу поддержки.", "Закрыть");
  if (ok) await act(api(`/tickets/${S.sel}/status`, { method: "PATCH", body: { status: "closed" } }), "Обращение закрыто");
}

/* ---------- История клиента ---------- */
function hideHist() { $("hist").hidden = true; }

$("histBtn").addEventListener("click", () => {
  const box = $("hist");
  if (!box.hidden) return hideHist();

  const current = ticketById(S.sel);
  if (!current) return;
  const others = S.tickets.filter(t => t.user_id === current.user_id).sort((a, b) => b.id - a.id);

  box.replaceChildren(
    h("h4", { text: "Обращения клиента" }),
    ...others.map(t => h("div", { class: "hist-item" + (t.id === S.sel ? " on" : ""), onclick: () => openTicket(t.id) },
      h("span", { class: "dot " + t.status }),
      h("div", {}, h("b", { text: `№${t.id} · ${previewOf(t.title) || "Обращение"}` }),
        h("span", { text: `${STATUS[t.status]} · ${fmtListTime(parseTs(t.created_at))}${t.rating ? " · ★ " + t.rating : ""}` })))));
  box.hidden = false;
});

/* ---------- Сообщения ---------- */
function attachment(p) {
  const holder = h("div", {}, h("div", { class: "att-load", text: "Загрузка…" }));

  blobUrl(p.file).then(url => {
    let node;
    if (p.type === "photo") {
      node = h("img", { class: "att-img", src: url, alt: "Фото", onclick: () => lightbox(url) });
    } else if (p.type === "video" || p.type === "video_note") {
      node = h("video", { class: "att-vid" + (p.type === "video_note" ? " round" : ""), src: url, controls: true, preload: "metadata" });
    } else if (p.type === "voice" || p.type === "audio") {
      node = h("audio", { class: "att-aud", src: url, controls: true, preload: "metadata" });
    } else {
      node = h("a", { class: "att-doc", href: url, download: p.name || p.file },
        h("div", { class: "ic" }, icon("file")),
        h("div", {}, h("b", { text: p.name || "Файл" }), h("span", { text: "Скачать" })),
        icon("download"));
    }
    holder.replaceChildren(node);
  }).catch(() => holder.replaceChildren(h("div", { class: "att-load", text: "Файл недоступен" })));

  return holder;
}

function bubble(m, date, first) {
  const out = m.sender === "admin";
  const p = parseMsg(m.text);
  const el = h("div", { class: `msg ${out ? "out" : "in"}${first ? " tail" : ""}` });

  if (p.type === "text") {
    el.append(h("div", { class: "txt", text: p.text }));
  } else {
    el.append(attachment(p));
    if (p.caption) el.append(h("div", { class: "cap", text: p.caption }));
  }

  el.append(h("div", { class: "meta", text: fmtTime(date) }));
  return el;
}

function appendMessages(list) {
  const box = $("msgs");
  for (const m of list) {
    const d = parseTs(m.created_at);
    const day = d ? d.toDateString() : "";
    if (day !== S.lastDay) {
      box.append(h("div", { class: "day", text: fmtDay(d) }));
      S.lastDay = day;
      S.lastSender = null;
    }
    box.append(bubble(m, d, S.lastSender !== m.sender));
    S.lastSender = m.sender;
  }
}

async function refreshMessages(force) {
  const id = S.sel;
  if (!id || (S.msgBusy && !force)) return;
  S.msgBusy = true;

  try {
    const list = await api(`/tickets/${id}/messages`);
    if (id !== S.sel) return;

    const ids = list.map(m => m.id);
    const known = S.rendered;
    const box = $("msgs");
    const nearBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 160;

    if (ids.length === known.length && ids.every((v, i) => v === known[i])) return;

    const isAppend = known.length > 0 && ids.length > known.length && known.every((v, i) => v === ids[i]);

    if (isAppend) {
      appendMessages(list.slice(known.length));
    } else {
      box.replaceChildren();
      S.lastDay = "";
      S.lastSender = null;
      appendMessages(list);
    }

    S.rendered = ids;

    if (force || !isAppend || nearBottom) {
      box.scrollTop = box.scrollHeight;
    }
    if (isAppend && list[list.length - 1].sender === "user") beep();
  } catch (error) {
    if (force) toast(error.message);
  } finally {
    S.msgBusy = false;
  }
}

/* ============================================================
   Поле ответа, файлы, быстрые ответы
   ============================================================ */
const ta = $("text");

function updateSend() {
  $("sendBtn").disabled = !S.canReply || S.sending || (!ta.value.trim() && !S.file);
}

function setComposer(enabled, hint) {
  ta.disabled = !enabled;
  $("attachBtn").disabled = !enabled;
  $("qrBtn").disabled = !enabled;
  $("dock").classList.toggle("off", !enabled);
  ta.placeholder = enabled ? "Напишите ответ клиенту…" : (hint || "Выберите обращение");
  if (!enabled) closeQR();
  updateSend();
}

function autosize() {
  ta.style.height = "auto";
  ta.style.height = Math.min(ta.scrollHeight, 160) + "px";
}

ta.addEventListener("input", () => { autosize(); updateSend(); });

ta.addEventListener("keydown", event => {
  if (event.key === "Enter" && !event.shiftKey && !event.isComposing) {
    event.preventDefault();
    sendMessage();
  }
});

ta.addEventListener("paste", event => {
  const file = [...(event.clipboardData?.files || [])][0];
  if (file && S.canReply) {
    event.preventDefault();
    setFile(file);
  }
});

function setFile(file) {
  if (file.size > S.maxMb * 1048576) return toast(`Файл больше ${S.maxMb} МБ`);
  clearFile();
  S.file = file;

  const preview = file.type.startsWith("image/")
    ? h("img", { src: URL.createObjectURL(file), alt: "" })
    : h("div", { class: "ic" }, icon("file"));

  $("chip").replaceChildren(h("div", { class: "chip" },
    preview,
    h("div", {}, h("b", { text: file.name || "Изображение" }), h("span", { text: fmtSize(file.size) })),
    h("button", { class: "icon-btn", title: "Убрать", onclick: clearFile }, icon("x"))));
  $("chip").hidden = false;
  updateSend();
}

function clearFile() {
  S.file = null;
  $("fileInput").value = "";
  $("chip").replaceChildren();
  $("chip").hidden = true;
  updateSend();
}

$("attachBtn").addEventListener("click", () => $("fileInput").click());
$("fileInput").addEventListener("change", event => {
  if (event.target.files[0]) setFile(event.target.files[0]);
});

// Перетаскивание файлов в чат
let dragDepth = 0;
const pane = $("chat");
pane.addEventListener("dragenter", event => {
  if (!S.canReply || !event.dataTransfer?.types?.includes("Files")) return;
  event.preventDefault();
  dragDepth++;
  $("drop").hidden = false;
});
pane.addEventListener("dragover", event => { if (!$("drop").hidden) event.preventDefault(); });
pane.addEventListener("dragleave", () => { if (--dragDepth <= 0) { dragDepth = 0; $("drop").hidden = true; } });
pane.addEventListener("drop", event => {
  event.preventDefault();
  dragDepth = 0;
  $("drop").hidden = true;
  if (S.canReply && event.dataTransfer.files[0]) setFile(event.dataTransfer.files[0]);
});

async function sendMessage() {
  const t = ticketById(S.sel);
  const text = ta.value.trim();
  if (!t || S.sending || !S.canReply || (!text && !S.file)) return;

  S.sending = true;
  updateSend();

  try {
    if (S.file) {
      const form = new FormData();
      form.append("user_id", t.user_id);
      form.append("ticket_id", t.id);
      form.append("text", text);
      form.append("file", S.file);
      await api("/reply-file", { method: "POST", body: form });
    } else {
      await api("/reply", { method: "POST", body: { user_id: t.user_id, ticket_id: t.id, text } });
    }

    ta.value = "";
    autosize();
    clearFile();
    await refreshMessages(true);
    await refreshTickets();
  } catch (error) {
    toast(error.message);
  } finally {
    S.sending = false;
    updateSend();
  }
}

$("sendBtn").addEventListener("click", sendMessage);

/* ---------- Быстрые ответы ---------- */
const isManager = () => ["owner", "deputy"].includes(S.me?.role);

async function loadQuick() {
  try { S.quick = await api("/quick-replies"); } catch {}
}

function closeQR() { $("qr").hidden = true; }

function insertText(text) {
  ta.value = ta.value ? ta.value.replace(/\s*$/, " ") + text : text;
  autosize();
  updateSend();
  ta.focus();
}

function renderQR() {
  const box = $("qr");
  box.replaceChildren(h("h4", { text: "Быстрые ответы" }));

  if (!S.quick.length) {
    box.append(h("p", { class: "hint", style: "padding:8px 10px", text: "Шаблонов пока нет." }));
  }

  S.quick.forEach(q => box.append(
    h("div", { class: "qr-item", onclick: () => { insertText(q.text); closeQR(); } },
      h("div", {}, h("b", { text: q.title }), h("span", { text: q.text })),
      isManager() ? h("button", {
        class: "icon-btn", title: "Удалить шаблон",
        onclick: async event => {
          event.stopPropagation();
          try { await api(`/quick-replies/${q.id}`, { method: "DELETE" }); } catch (e) { toast(e.message); }
          await loadQuick();
          renderQR();
        },
      }, icon("trash")) : null)));

  if (isManager()) {
    const title = h("input", { class: "input", placeholder: "Название", maxlength: "40" });
    const text = h("textarea", { class: "input", placeholder: "Текст шаблона", maxlength: "1000" });
    box.append(h("div", { class: "qr-form" }, title, text,
      h("button", {
        class: "btn sm",
        onclick: async () => {
          try {
            await api("/quick-replies", { method: "POST", body: { title: title.value, text: text.value } });
            await loadQuick();
            renderQR();
          } catch (e) { toast(e.message); }
        },
      }, icon("plus"), "Добавить шаблон")));
  }
}

$("qrBtn").addEventListener("click", () => {
  if (!$("qr").hidden) return closeQR();
  renderQR();
  $("qr").hidden = false;
});

/* ============================================================
   Команда: сотрудники и приглашения
   ============================================================ */
function linkBox(url, note) {
  const input = h("input", { readonly: true, value: url, onclick: e => e.target.select() });
  return h("div", { style: "margin-top:10px" },
    h("div", { class: "linkbox" }, input,
      h("button", { class: "btn sm", onclick: () => copyText(url) }, icon("copy"), "Копировать")),
    h("p", { class: "hint", text: note }));
}

function safe(fn) {
  return async (...args) => {
    try { await fn(...args); } catch (error) { toast(error.message); }
  };
}

function tinyButton(label, iconName, handler) {
  return h("button", { class: "btn sm outline", onclick: safe(handler) }, icon(iconName), label);
}

function staffCard(a, reload) {
  const owner = S.me.role === "owner";
  const protectedTarget = a.role === "owner" || a.id === S.me.id;
  const active = !!a.is_active;
  const slot = h("div");
  const actions = h("div", { class: "card-actions" });

  if (!protectedTarget) {
    if (owner) {
      const next = a.role === "admin" ? "deputy" : "admin";
      actions.append(tinyButton(
        a.role === "admin" ? "Сделать заместителем" : "Сделать администратором", "claim",
        async () => {
          await api(`/admins/${a.id}/role`, { method: "PATCH", body: { role: next } });
          toast("Роль изменена");
          reload();
        }));
    }

    actions.append(tinyButton("Ссылка для смены пароля", "key", async () => {
      const data = await api(`/admins/${a.id}/password-reset-link`, { method: "POST" });
      slot.replaceChildren(linkBox(data.reset_url, "Ссылка действует 30 минут и сработает один раз. Передайте её сотруднику."));
    }));

    actions.append(tinyButton(active ? "Заблокировать" : "Разблокировать", "ban", async () => {
      if (active && !await confirmBox("Заблокировать сотрудника?", `«${a.username}» не сможет войти, его обращения вернутся в очередь.`, "Заблокировать")) return;
      await api(`/admins/${a.id}/status`, { method: "PATCH", body: { is_active: !active } });
      toast(active ? "Сотрудник заблокирован" : "Сотрудник разблокирован");
      reload();
    }));

    actions.append(tinyButton("Удалить", "trash", async () => {
      if (!await confirmBox("Удалить сотрудника?", `Аккаунт «${a.username}» будет удалён, его обращения вернутся в очередь.`, "Удалить")) return;
      await api(`/admins/${a.id}`, { method: "DELETE" });
      toast("Сотрудник удалён");
      reload();
    }));
  }

  return h("div", { class: "card" },
    h("div", { class: "card-top" },
      avatarNode(a.username, a.avatar, "sm" + (active ? "" : " ghost")),
      h("div", {}, h("b", { text: a.username + (a.id === S.me.id ? " (вы)" : "") }),
        h("span", { text: "В команде с " + (parseTs(a.created_at)?.toLocaleDateString("ru-RU") || "—") })),
      h("span", { class: "pill " + (a.role === "owner" ? "inv" : "line"), text: ROLE[a.role] || a.role }),
      h("span", { class: "pill " + (active ? "line" : "inv"), text: active ? "Активен" : "Заблокирован" })),
    actions.children.length ? actions : null,
    slot);
}

async function renderStaff(body) {
  body.replaceChildren(h("p", { class: "hint", text: "Загрузка…" }));
  try {
    const list = await api("/admins");
    body.replaceChildren(...list.map(a => staffCard(a, () => renderStaff(body))));
    if (!list.length) body.replaceChildren(h("p", { class: "hint", text: "Сотрудников пока нет." }));
  } catch (error) {
    body.replaceChildren(h("p", { class: "hint", text: error.message }));
  }
}

const INVITE_STATE = { used: "Использовано", revoked: "Отозвано", expired: "Истекло" };

function inviteCard(invite, reload) {
  const live = invite.state === "active";
  const who = S.me.role === "owner" && invite.created_by_username ? ` · создал ${invite.created_by_username}` : "";

  return h("div", { class: "card" },
    h("div", { class: "card-top" },
      h("div", { class: "avatar sm ghost" }, icon("link")),
      h("div", {},
        h("b", { text: `Приглашение №${invite.id} · Администратор` }),
        h("span", { text: (live ? "Действует до " + fmtFull(invite.expires_at)
          : "Создано " + fmtFull(invite.created_at)) + who })),
      live ? null : h("span", { class: "pill line", text: INVITE_STATE[invite.state] || invite.state }),
      live ? h("button", {
        class: "btn sm outline",
        onclick: safe(async () => {
          if (!await confirmBox("Отозвать приглашение?", "Ссылка перестанет работать, зарегистрироваться по ней будет нельзя.", "Отозвать")) return;
          await api(`/admin-invites/${invite.id}`, { method: "DELETE" });
          toast("Приглашение отозвано");
          reload();
        }),
      }, icon("x"), "Отозвать") : null));
}

async function renderInvites(body) {
  const slot = h("div");
  const list = h("div");

  const load = async () => {
    list.replaceChildren(h("p", { class: "hint", text: "Загрузка…" }));
    try {
      const invites = await api("/admin-invites");
      const active = invites.filter(i => i.state === "active");
      const history = invites.filter(i => i.state !== "active");

      list.replaceChildren(
        h("div", { class: "sec-title", text: `Активные · ${active.length}` }),
        ...(active.length ? active.map(i => inviteCard(i, load)) : [h("p", { class: "hint", text: "Активных приглашений нет." })]),
        history.length ? h("div", { class: "sec-title", text: "История" }) : null,
        ...history.map(i => inviteCard(i, load)));
    } catch (error) {
      list.replaceChildren(h("p", { class: "hint", text: error.message }));
    }
  };

  body.replaceChildren(
    h("p", { class: "t", style: "color:var(--muted);margin-bottom:14px", text: "Отправьте ссылку новому сотруднику — он сам придумает логин и пароль. Ссылка действует 24 часа и сработает один раз." }),
    h("button", {
      class: "btn block",
      onclick: safe(async () => {
        const data = await api("/admin-invites", { method: "POST", body: {} });
        slot.replaceChildren(linkBox(data.invite_url, "Скопируйте ссылку и отправьте сотруднику. Позже её уже не показать — создайте новую."));
        load();
      }),
    }, icon("plus"), "Создать приглашение"),
    slot, list);

  await load();
}

function openTeam() {
  const body = h("div", { class: "modal-body" });
  const tabs = { staff: h("button", { text: "Сотрудники" }), invites: h("button", { text: "Приглашения" }) };

  const show = name => {
    Object.entries(tabs).forEach(([key, el]) => el.classList.toggle("on", key === name));
    (name === "staff" ? renderStaff : renderInvites)(body);
  };
  tabs.staff.onclick = () => show("staff");
  tabs.invites.onclick = () => show("invites");

  const overlay = h("div", { class: "overlay", "data-esc": "1", onclick: e => { if (e.target === overlay) overlay.remove(); } },
    h("div", { class: "modal" },
      h("div", { class: "modal-head" }, h("h2", { text: "Команда" }),
        h("button", { class: "icon-btn", onclick: () => overlay.remove() }, icon("x"))),
      h("div", { class: "seg" }, tabs.staff, tabs.invites),
      body));
  overlay._cancel = () => overlay.remove();
  document.body.append(overlay);
  show("staff");
}

$("staffBtn").addEventListener("click", openTeam);

/* ---------- Горячие клавиши и клики вне окон ---------- */
document.addEventListener("keydown", event => {
  if (event.key !== "Escape") return;
  const layers = document.querySelectorAll("[data-esc]");
  if (layers.length) return layers[layers.length - 1]._cancel?.();
  if (!$("qr").hidden) return closeQR();
  if (!$("hist").hidden) return hideHist();
});

document.addEventListener("click", event => {
  if (!$("qr").hidden && !event.target.closest("#qr, #qrBtn")) closeQR();
  if (!$("hist").hidden && !event.target.closest("#hist, #histBtn")) hideHist();
});

document.addEventListener("visibilitychange", () => {
  if (!document.hidden && S.me) { refreshTickets(); refreshMessages(false); }
});

/* ============================================================
   Старт
   ============================================================ */
(async function init() {
  hydrateIcons();
  applyTheme(document.documentElement.dataset.theme === "light" ? "light" : "dark");
  await loadBrand();

  if (!S.token) return showLogin();

  try {
    const data = await api("/auth/me", { noAuthRedirect: true });
    S.me = data.admin;
    await enterApp();
  } catch {
    S.token = null;
    store.del("token");
    showLogin();
  }
})();
