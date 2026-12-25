import "./style.css";
import {
  Bot,
  Map,
  Users,
  Network,
  Trophy,
  Plus,
  Sun,
  Moon,
  Radio,
  Minus,
  LocateFixed,
  List,
  User,
  Focus,
  Briefcase,
  MessageCircle,
  ShoppingBag,
  ChartLine,
  Settings2,
  X,
  RotateCcw,
  Maximize,
  Play,
  Pause,
  Building2,
  Hammer,
  Landmark,
  Zap,
  Pickaxe,
  House,
  Factory,
  Store,
  Trees,
  Coins,
  Wallet,
  Banknote,
  TrendingUp,
  Award,
  BookOpen,
  ArrowUp,
  ArrowDown,
  Trash2,
  ChevronRight,
  Fish,
  Waves,
  Anchor,
  Compass,
  Activity,
  Heart,
  Search,
  Eye,
  Camera,
  MapPin,
  Shell,
  Star,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  DollarSign,
  RefreshCw,
  Cpu,
  RotateCw,
  ChartNoAxesCombined,
  Ship,
  Clock,
  Bell,
  CircleHelp,
  Layers,
  Gem,
  Telescope,
  FishSymbol,
  Book,
  Lock,
  CircleDollarSign,
  ScanLine,
  Target,
  Wind,
  Boxes,
} from "lucide";
const glyph = {
  Bot,
  Map,
  Users,
  Network,
  Trophy,
  Plus,
  Sun,
  Moon,
  Radio,
  Minus,
  LocateFixed,
  List,
  User,
  Focus,
  Briefcase,
  MessageCircle,
  ShoppingBag,
  ChartLine,
  Settings2,
  X,
  RotateCcw,
  Maximize,
  Play,
  Pause,
  Building2,
  Hammer,
  Landmark,
  Zap,
  Pickaxe,
  House,
  Factory,
  Store,
  Trees,
  Coins,
  Wallet,
  Banknote,
  TrendingUp,
  Award,
  BookOpen,
  ArrowUp,
  ArrowDown,
  Trash2,
  ChevronRight,
  Fish,
  Waves,
  Anchor,
  Compass,
  Activity,
  Heart,
  Search,
  Eye,
  Camera,
  MapPin,
  Shell,
  Star,
  Sparkles,
  ArrowRight,
  ArrowLeft,
  DollarSign,
  RefreshCw,
  Cpu,
  RotateCw,
  ChartNoAxesCombined,
  Ship,
  Clock,
  Bell,
  CircleHelp,
  Layers,
  Gem,
  Telescope,
  FishSymbol,
  Book,
  Lock,
  CircleDollarSign,
  ScanLine,
  Target,
  Wind,
  Boxes,
};
const $ = (s) => document.querySelector(s),
  icon = (key, size = 18) =>
    '<svg width="' +
    size +
    '" height="' +
    size +
    '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
    glyph[key][2]
      .map(
        ([tag, attrs]) =>
          "<" +
          tag +
          " " +
          Object.entries(attrs)
            .map(([k, v]) => k + '="' + v + '"')
            .join(" ") +
          "/>",
      )
      .join("") +
    "</svg>";
const btn = (act, ic, label = "", cls = "", tip = label) =>
  `<button data-act="${act}" class="${cls}" title="${tip}" aria-label="${tip}">${ic ? icon(ic) : ""}${label}</button>`;
const num = (n) => Math.round(n).toLocaleString("en-US"),
  pick = (a) => a[Math.floor(Math.random() * a.length)],
  rand = (n) => Math.floor(Math.random() * n);
function seeded(s) {
  return () => (s = (Math.imul(1664525, s) + 1013904223) >>> 0) / 4294967296;
}
const key = "WhaleOcean-v1",
  saved = JSON.parse(localStorage.getItem(key) || "null");
let paused = false,
  speed = 1,
  zoom = 1,
  timer,
  step = 0;
function save() {
  localStorage.setItem(key, JSON.stringify(state));
}
function init(logo, nav, action) {
  document.body.innerHTML = `<header><strong><i>${icon(logo, 25)}</i>WhaleOcean</strong><nav>${nav.map(([ic, t], i) => btn("nav" + i, ic, t, i ? "" : "active")).join("")}</nav><small class="live">本地模拟</small>${action}${btn("settings", "Settings2", "", "square", "设置")}</header>
<main><canvas></canvas><section class="stats box"></section><aside class="box"></aside><div class="tools box"></div><div class="dock box"></div><output hidden></output></main>
<dialog><div class="heading"><h2></h2>${btn("close", "X", "", "square", "关闭")}</div><article></article></dialog>`;
  document.addEventListener("click", (e) => {
    const el = e.target.closest("[data-act]");
    if (!el) return;
    const a = el.dataset.act;
    if (a == "close") closeModal();
    else if (a == "settings")
      modal(
        "偏好设置",
        `<p>本地模拟 · 数据自动保存在当前浏览器。所有账户、行情与事件均为虚构。</p><div class="row">${btn("reset", "RotateCcw", "重置存档")}${btn("expand", "Maximize", "切换全屏")}</div>`,
      );
    else if (a == "reset") {
      if (confirm("确定清空当前项目的本地存档？")) {
        localStorage.removeItem(key);
        location.reload();
      }
    } else if (a == "expand") {
      (document.fullscreenElement
        ? document.exitFullscreen()
        : document.documentElement.requestFullscreen()
      ).catch(() => toast("浏览器未允许全屏"));
    } else if (a == "feed") $("aside").classList.toggle("show");
    else if (a == "pause") {
      paused = !paused;
      refresh();
    } else if (a.startsWith("speed")) {
      speed = +a.slice(5);
      refresh();
    } else handle(a);
  });
  $("dialog").onclick = (e) => {
    if (e.target == $("dialog") && !$("dialog").matches(":hover")) closeModal();
  };
  window.addEventListener("pagehide", save);
}
function modal(t, html) {
  $("h2").textContent = t;
  $("article").innerHTML = html;
  $("dialog").showModal();
  $("article").scrollTop = 0;
}
function closeModal() {
  $("dialog").close();
}
function toast(t) {
  const o = $("output");
  o.hidden = false;
  o.textContent = t;
  clearTimeout(timer);
  timer = setTimeout(() => (o.hidden = true), 2300);
}
const clocks = () =>
  btn(
    "pause",
    paused ? "Play" : "Pause",
    "",
    "square",
    paused ? "继续" : "暂停",
  ) +
  [1, 2, 5]
    .map((v) => btn("speed" + v, "", v + "×", speed == v ? "active" : ""))
    .join("");
const feedBtn = () => btn("feed", "List", "", "mobile square", "动态");
function panel(title, ic, content, extra = "") {
  $("aside").innerHTML =
    `<div class="heading">${icon(ic)}<b>${title}</b>${extra}${btn("feed", "X", "", "mobile square", "关闭")}</div><div class="scroll">${content}</div>`;
}
function row(ic, title, desc, right = "", act = "") {
  return `<div class="row" ${act ? 'data-act="' + act + '"' : ""}><i>${icon(ic)}</i><div><b>${title}</b><small>${desc}</small></div><em>${right}</em></div>`;
}
function run(tick, delay) {
  let elapsed = 0;
  setInterval(() => {
    if (!paused && !$("dialog").open) {
      elapsed += 100 * speed;
      if (elapsed >= delay) {
        elapsed -= delay;
        tick();
        refresh();
        save();
      }
    }
  }, 100);
}
init(
  "Waves",
  [
    ["Compass", "探索"],
    ["BookOpen", "图鉴"],
    ["Activity", "大额流动"],
    ["Heart", "关注"],
  ],
  btn("chains", "Layers", "Ethereum", "primary"),
);
const chains = ["Ethereum", "Solana", "Arbitrum"],
  species = ["蓝鲸", "白鳍鲨", "月光水母", "珊瑚鱼", "星海鲸", "金尾鳐"],
  symbols = ["ETH", "SOL", "ARB"],
  shades = ["#087ea6", "#3754a2", "#066e78"];
const state = saved || { zone: 0, found: [], liked: [], feed: [], wallets: [] };
if (!saved) {
  let R = seeded(31);
  for (let i = 0; i < 54; i++) {
    let type = [0, 1, 2, 3, 3, 1, 2, 3, 3, 2, 1, 3, 3, 2, 3, 3, 3, 5][i % 18];
    if (i == 36) type = 4;
    let sol = i >= 18 && i < 36,
      addr = sol ? "" : "0x",
      alphabet = sol
        ? "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz"
        : "0123456789abcdef";
    for (let j = 0; j < (sol ? 44 : 40); j++)
      addr += alphabet[Math.floor(R() * alphabet.length)];
    state.wallets.push({
      addr,
      type,
      amount: Math.floor(
        (0.55 + R() * 0.8) *
          [34800000, 5400000, 850000, 60000, 83000000, 12000000][type],
      ),
      ratio: 0.5 + R() * 0.4,
    });
  }
}
const cash = (v) =>
    "$" + (v >= 1e6 ? (v / 1e6).toFixed(2) + "M" : (v / 1e3).toFixed(1) + "K"),
  short = (w) => w.addr.slice(0, 6) + "…" + w.addr.slice(-4),
  zone = (i) => Math.floor(i / 18);
let waves = [],
  clock = 0,
  hidden = false,
  labels = true;
function tick() {
  let ids = [0, 1, 5, 10, 17].map((i) => state.zone * 18 + i),
    i = pick(ids),
    j = pick(ids.filter((n) => n != i));
  let w = state.wallets[i],
    amount = Math.round(w.amount * (0.005 + Math.random() * 0.06));
  if (w.amount < 1500000) return;
  w.amount -= amount;
  state.wallets[j].amount += amount;
  state.feed.unshift({
    i,
    j,
    amount,
    time: new Date().toLocaleTimeString("zh-CN", { hour12: false }),
  });
  state.feed = state.feed.slice(0, 60);
  waves.push({ i, start: clock });
}
if (!saved) {
  for (let i = 0; i < 6; i++) tick();
  waves = [];
}
function log(n) {
  return (
    state.feed
      .filter((e) => zone(e.i) == state.zone)
      .slice(0, n)
      .map((e) =>
        row(
          "ArrowRight",
          short(state.wallets[e.i]),
          e.time + " → " + short(state.wallets[e.j]),
          cash(e.amount),
          "tx" + state.feed.indexOf(e),
        ),
      )
      .join("") || "<p>正在监听这片海域…</p>"
  );
}
function refresh() {
  let list = state.wallets.slice(state.zone * 18, state.zone * 18 + 18);
  $(".stats").innerHTML =
    "<div><small>海域资产</small><b>" +
    cash(list.reduce((s, w) => s + w.amount, 0)) +
    "</b></div><div><small>活跃地址</small><b>18</b></div><div><small>物种发现</small><b>" +
    state.found.length +
    " / 6</b></div>";
  $(".primary").innerHTML = icon("Layers") + chains[state.zone];
  panel(
    "大额流动",
    "Activity",
    log(6),
    '<small class="live">' + (paused ? "暂停" : "监听中") + "</small>",
  );
  $(".tools").innerHTML =
    btn(
      "pause",
      paused ? "Play" : "Pause",
      "",
      "square",
      paused ? "继续" : "暂停",
    ) +
    btn("labels", "Eye", "", labels ? "active square" : "square", "地址标签") +
    btn("search", "Search", "", "square", "搜索钱包") +
    btn("hide", "Maximize", "", "square", "沉浸观赏") +
    feedBtn();
  $(".dock").innerHTML = chains
    .map((t, i) => btn("zone" + i, "", t, i == state.zone ? "active" : ""))
    .join("");
}
const walletCard = (i) => {
  let w = state.wallets[i];
  return row(
    "Fish",
    species[w.type] + " · " + short(w),
    chains[zone(i)],
    cash(w.amount),
    "w" + i,
  );
};
function handle(a) {
  if (a == "search") {
    modal(
      "海域钱包",
      '<input placeholder="输入地址片段或物种名"><div id="results"></div>',
    );
    let input = $("input");
    input.oninput = () => {
      $("#results").innerHTML =
        state.wallets
          .map((w, i) =>
            zone(i) == state.zone &&
            (w.addr + species[w.type])
              .toLowerCase()
              .includes(input.value.toLowerCase())
              ? walletCard(i)
              : "",
          )
          .join("") || "<p>找不到匹配的钱包</p>";
    };
    input.oninput();
  }
  if (a == "labels") {
    labels = !labels;
    refresh();
  }
  if (a == "hide") {
    hidden = !hidden;
    document.body.classList.toggle("immersive", hidden);
    if (hidden) toast("点击海水空白处退出观赏");
  }
  if (a == "nav0" || a == "chains")
    modal(
      "选择海域",
      chains
        .map((t, i) =>
          row(
            "Waves",
            t,
            ["蔚蓝大陆架", "暮光海沟", "翡翠环礁"][i],
            i == state.zone ? "当前" : "进入",
            "zone" + i,
          ),
        )
        .join(""),
    );
  if (a.startsWith("zone")) {
    state.zone = +a.slice(4);
    waves = [];
    closeModal();
    tick();
    refresh();
    save();
    background();
  }
  if (a == "nav1")
    modal(
      "海洋图鉴 · " + state.found.length + " / 6",
      "<p>点击游动的生物或打开钱包卡片即可记录物种。</p>" +
        species
          .map((t, i) =>
            row(
              state.found.includes(i) ? "Fish" : "Lock",
              t,
              [
                "体型庞大的深海居民",
                "频繁穿梭于洋流间",
                "在暗处发出微光",
                "常成群游动",
                "仅出没于翡翠环礁",
                "留意海底的金色身影",
              ][i],
              state.found.includes(i) ? "已发现" : "未发现",
            ),
          )
          .join(""),
    );
  if (a == "nav2") modal(chains[state.zone] + " · 大额流动", log(60));
  if (a == "nav3")
    modal(
      "关注的钱包",
      state.liked.map(walletCard).join("") ||
        "<p>点击海洋生物，在详情中关注钱包。</p>",
    );
  if (a.startsWith("tx")) {
    let e = state.feed[+a.slice(2)];
    modal(
      "转账 · " + cash(e.amount),
      "<p>模拟转出 · " +
        e.time +
        "</p>" +
        walletCard(e.i) +
        "<p>模拟接收</p>" +
        walletCard(e.j),
    );
  }
  if (a.startsWith("like")) {
    let i = +a.slice(4);
    state.liked = state.liked.includes(i)
      ? state.liked.filter((j) => j != i)
      : [...state.liked, i];
    save();
    handle("w" + i);
  }
  if (a.startsWith("w")) {
    let i = +a.slice(1),
      w = state.wallets[i];
    if (!state.found.includes(w.type)) {
      state.found.push(w.type);
      refresh();
      save();
    }
    let s = Math.round(w.amount * w.ratio);
    modal(
      species[w.type] + " · " + chains[zone(i)],
      '<p class="address">' +
        w.addr +
        "</p><h2>$" +
        num(w.amount) +
        "</h2>" +
        row(
          "Gem",
          symbols[zone(i)],
          Math.round(w.ratio * 100) + "%",
          "$" + num(s),
        ) +
        row(
          "Coins",
          "USDC",
          100 - Math.round(w.ratio * 100) + "%",
          "$" + num(w.amount - s),
        ) +
        btn(
          "like" + i,
          "Heart",
          state.liked.includes(i) ? "取消关注" : "关注钱包",
          "primary",
        ) +
        "<h3>最近转账</h3>" +
        (state.feed
          .filter((e) => e.i == i || e.j == i)
          .slice(0, 4)
          .map((e) =>
            row(
              "ArrowRight",
              e.i == i ? "转出" : "收到",
              e.time,
              cash(e.amount),
              "tx" + state.feed.indexOf(e),
            ),
          )
          .join("") || "<p>暂无记录</p>"),
    );
  }
}
const canvas = $("canvas"),
  ctx = canvas.getContext("2d"),
  bg = document.createElement("canvas");
let c = ctx,
  W,
  H,
  hit = [];
function gradient(y, h, ...colors) {
  let g = c.createLinearGradient(0, y, 0, h);
  colors.forEach((col, i) => g.addColorStop(i / (colors.length - 1), col));
  return g;
}
function path(s, f, l, w = 1) {
  let p = new Path2D(s);
  if (f) {
    c.fillStyle = f;
    c.fill(p);
  }
  if (l) {
    c.strokeStyle = l;
    c.lineWidth = w;
    c.stroke(p);
  }
}
function dot(x, y, r, col) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fillStyle = col;
  c.fill();
}
function background() {
  W = canvas.clientWidth;
  H = canvas.clientHeight;
  let d = Math.min(2, devicePixelRatio);
  canvas.width = W * d;
  canvas.height = H * d;
  ctx.scale(d, d);
  bg.width = W;
  bg.height = H;
  c = bg.getContext("2d");
  c.fillStyle = gradient(
    0,
    H,
    shades[state.zone],
    "#033559",
    "#031633",
    "#020e1c",
  );
  c.fillRect(0, 0, W, H);
  let R = seeded(44),
    g = c.createRadialGradient(0.38 * W, 0, 1, 0.38 * W, 0, H * 0.75);
  g.addColorStop(0, "#76feff9c");
  g.addColorStop(1, "#4dfdff00");
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
  for (let i = 0; i < 52; i++) {
    let x = R() * W,
      a = (x - W * 0.55) * 0.6;
    c.beginPath();
    c.moveTo(x, 0);
    c.lineTo(x + R() * 55, 0);
    c.lineTo(x + a + 150, H * 0.92);
    c.lineTo(x + a, H * 0.92);
    c.fillStyle = gradient(0, H * 0.82, "#b4fbff0b", "#acefff00");
    c.fill();
  }
  for (let j = 0; j < 650; j++) {
    let y = R() ** 3 * 68;
    c.fillStyle = "#bcffff1f";
    c.fillRect(R() * W, y, R() * 42, 1 + R() * 2);
  }
  for (let layer = 0; layer < 4; layer++) {
    let f = ["#073150", "#042443", "#041932", "#020e20"][layer];
    for (let x = 0; x < W + 80; x += 22) {
      let y =
        H *
        (0.72 +
          layer * 0.082 +
          0.065 * Math.sin(x / 95 + layer) -
          0.2 * (Math.abs(x / W - 0.5) * 2) ** 5 -
          R() * 0.07);
      c.fillStyle = f;
      c.fillRect(x - 35, y, 76, H);
      dot(x, y, 34, f);
      if (layer > 1 && R() > 0.35) {
        for (let j = 0; j < 8; j++) {
          c.save();
          c.translate(x, y);
          c.rotate((R() - 0.5) * 1.1);
          c.scale(0.5 + R(), 0.5 + R());
          path(
            "M0 0 Q-23 -37 -6 -66 Q7 -80 0 -110 Q23 -84 9 -55 Q-5 -22 12 0",
            layer == 2 ? "#03213a" : "#03162b",
          );
          c.restore();
        }
      }
    }
  }
  for (let i = 0; i < 260; i++)
    dot(R() * W, H * (0.83 + R() * 0.17), R() * 2, "#38effc70");
  c = ctx;
}
function animal(type, t) {
  let wave = Math.sin(t * 2),
    rare = type == 4;
  if (type == 2) {
    c.shadowColor = "#e09aff";
    c.shadowBlur = 15;
    for (let a = -3; a <= 3; a++)
      path(
        `M${a * 8} 4 q${wave * 15} 21 0 40 t${a * 4 + wave * 9} ${30 + Math.sin(a) * 18}`,
        null,
        "#edacffbb",
        2,
      );
    c.scale(1 + wave * 0.06, 1 - wave * 0.05);
    path(
      "M-42 3 C-36 -55 36 -55 42 3 Q29 14 22 6 Q12 16 0 6 Q-18 15 -23 6 Q-33 14 -42 3",
      gradient(-42, 12, "#ffecff", "#a367f589", "#ff9eee"),
      "#f9bcff",
      2,
    );
    for (let a = -2; a <= 2; a++)
      path(
        "M0 -36 Q" + a * 13 + " -30 " + a * 18 + " 4",
        null,
        "#ffdeff88",
        1.5,
      );
    return;
  }
  if (type == 5) {
    c.scale(1, 0.85 + wave * 0.2);
    path(
      "M-50 0 Q-25 -10 25 -60 Q4 -28 31 -4 L104 4 L31 4 Q3 27 25 60 Q-20 18 -50 0",
      gradient(-50, 44, "#fff4b4", "#ffad4f", "#974534"),
      "#ffe683",
      2,
    );
    dot(-22, -4, 3, "#502721");
    return;
  }
  if (type == 3) {
    path(
      "M-39 0 Q-7 -27 27 0 Q-7 27 -39 0 M18 0 L44 -16 L40 15Z",
      gradient(-13, 13, "#c5ffff", "#26c6df", "#0473a2"),
    );
    dot(-24, -2, 2.8, "#01132b");
    return;
  }
  if (type == 1) {
    path(
      "M-99 1 Q-68 -14 -23 -16 Q-21 -32 -11 -44 L6 -16 Q48 -11 74 -3 L101 -38 L86 0 L101 22 L73 5 Q20 8 -15 16 L8 38 L-39 16 Q-83 12 -99 1",
      gradient(-23, 18, "#92ddef", "#376a99", "#ddfbff"),
    );
    dot(-68, 0, 2.6, "#03132c");
    return;
  }
  // Whale body, articulated fluke, ventral grooves and pectoral fin
  c.save();
  c.translate(91, 0);
  c.rotate(wave * 0.19);
  path(
    "M-6 -8 Q28 -6 45 -37 Q76 -54 92 -84 Q95 -47 72 -30 Q104 -30 110 -13 Q88 -19 63 -9 Q35 10 -4 12Z",
    gradient(-67, 14, rare ? "#ffbc75" : "#61dcff", "#18508b", "#0e2c55"),
    "#68d6ee",
    1,
  );
  c.restore();
  path(
    "M-143 0 C-147 -49 -70 -64 -13 -46 Q28 -41 49 -50 L43 -36 Q78 -14 106 -9 L106 11 Q59 15 30 28 C-26 57 -111 53 -143 0",
    gradient(
      -54,
      46,
      rare ? "#fec678" : "#83f5ff",
      rare ? "#9968cc" : "#238abd",
      "#174779",
      "#092445",
    ),
    "#89dfff",
    1,
  );
  path(
    "M-142 3 Q-97 22 -61 13 Q-17 42 55 19 C-16 60 -107 57 -142 3",
    gradient(7, 49, "#cdf7f5", "#528db0"),
  );
  for (let j = 0; j < 8; j++)
    path(
      `M${-134 + j * 8} ${10 + j} Q${-97 + j * 8} 46 ${-48 + j * 10} ${46 - j * 2}`,
      null,
      "#2e6c955c",
      1,
    );
  path("M-141 1 Q-110 20 -70 12", null, "#081f42", 2.1);
  dot(-60, 5, 5, "#93d4e0");
  dot(-60, 5, 4, "#061530");
  dot(-61, 4, 1.5, "white");
  c.save();
  c.translate(-36, 16);
  c.rotate(wave * 0.12);
  path(
    "M0 0 C7 28 62 59 81 52 Q53 30 33 8 Q16 -5 0 0",
    gradient(0, 54, "#266699", "#082850", "#42a8dc"),
    "#3c99be",
  );
  c.restore();
  let R = seeded(33);
  for (let j = 0; j < 78; j++)
    dot(-113 + R() * 154, -18 - R() * 16, R() * 1.6, "#b4f8ff70");
}
const pos = [
  [0.36, 0.4],
  [0.64, 0.63],
  [0.12, 0.61],
  [0.45, 0.68],
  [0.66, 0.32],
  [0.16, 0.24],
  [0.57, 0.22],
  [0.33, 0.8],
  [0.18, 0.47],
  [0.72, 0.43],
  [0.25, 0.69],
  [0.52, 0.54],
  [0.1, 0.34],
  [0.46, 0.81],
  [0.58, 0.73],
  [0.69, 0.81],
  [0.54, 0.32],
  [0.14, 0.81],
];
let last = performance.now(),
  pointer;
function frame(now) {
  let dt = Math.min(0.06, (now - last) / 1000);
  last = now;
  if (!paused && !$("dialog").open) clock += dt;
  c.drawImage(bg, 0, 0);
  hit = [];
  for (let i = 0; i < 260; i++)
    dot(
      (i * 73.03 + Math.sin(clock + i) * 12) % W,
      H - ((i * 109.1 + clock * (5 + (i % 13))) % H),
      (i % 7) * 0.31,
      "#9bfaff65",
    );
  for (let i = 0; i < 44; i++) {
    c.save();
    c.translate(
      (i * 37 + W * 3 + ((clock * 17) % W)) % W,
      H * (0.55 + 0.06 * Math.sin(i * 97) + 0.09 * Math.sin(i * 0.18)),
    );
    c.scale(-0.15, 0.15);
    c.globalAlpha = 0.32;
    animal(3, clock);
    c.restore();
  }
  waves = waves.filter((w) => clock - w.start < 3);
  for (let j = 17; j >= 0; j--) {
    let i = state.zone * 18 + j,
      w = state.wallets[i],
      k = w.type,
      [u, v] = pos[j],
      t = clock * (0.18 + (j % 4) * 0.06) + j * 42;
    let x =
        (u + (W <= 880 ? u * 0.19 : 0) + Math.sin(t) * (j ? 0.075 : 0.044)) * W,
      y = H * v + Math.sin(t * 2) * H * 0.036;
    let scale =
      Math.min(W / 1200, H / 740) *
      (W < 680 ? 1.55 : 1) *
      [1.4, 0.85, 0.82, 0.55, 1.48, 1.1][k] *
      Math.max(
        0.75,
        Math.min(
          1.28,
          (w.amount / [34e6, 5e6, 85e4, 6e4, 83e6, 12e6][k]) ** 0.22,
        ),
      );
    let radius = [145, 94, 44, 38, 145, 65][k] * scale;
    hit.push({
      i,
      x,
      y,
      r: Math.max(16, radius),
      h: Math.max(18, k == 2 || k == 5 ? radius : radius * 0.43),
    });
    for (let a of waves)
      if (a.i == i) {
        c.beginPath();
        c.arc(x, y, (clock - a.start) * 90, 0, Math.PI * 2);
        c.strokeStyle = "rgba(99,239,255," + (1 - (clock - a.start) / 3) + ")";
        c.stroke();
      }
    c.save();
    c.translate(x, y);
    c.scale((Math.cos(t) > 0 ? -1 : 1) * scale, scale);
    c.rotate(0.06 * Math.sin(t));
    if (pointer == i) {
      c.shadowBlur = 22;
      c.shadowColor = "#58fcff";
    }
    animal(k, clock + i);
    c.restore();
    if (
      labels &&
      !hidden &&
      (j < 3 || j == 17 || pointer == i || state.liked.includes(i))
    ) {
      let width = W < 700 ? 102 : 143,
        tx = Math.max(8, Math.min(W - width - 6, x - width / 2)),
        ty = y - Math.max(31, radius * 0.46) - 33;
      c.fillStyle = "#031b35bc";
      c.strokeStyle = "#52e6ff88";
      c.beginPath();
      c.roundRect(tx, ty, width, 27, 10);
      c.fill();
      c.stroke();
      c.font = "bold 12px Arial";
      c.fillStyle = "#bbfaff";
      c.textAlign = "center";
      c.fillText(
        (W < 700 ? species[k] : short(w)) + "  " + cash(w.amount),
        tx + width / 2,
        ty + 18,
      );
    }
  }
  requestAnimationFrame(frame);
}
function target(e) {
  return [...hit]
    .reverse()
    .find(
      (o) =>
        ((e.offsetX - o.x) / o.r) ** 2 + ((e.offsetY - o.y) / o.h) ** 2 < 1.2,
    )?.i;
}
canvas.onpointermove = (e) => {
  pointer = target(e);
  canvas.style.cursor = pointer != null ? "pointer" : "default";
};
canvas.onclick = (e) => {
  let i = target(e);
  if (i != null) handle("w" + i);
  else if (hidden) handle("hide");
};
window.onresize = background;
window.onkeydown = (e) => {
  if (e.key == "Escape" && hidden) handle("hide");
};
background();
refresh();
run(tick, 5800);
requestAnimationFrame(frame);
