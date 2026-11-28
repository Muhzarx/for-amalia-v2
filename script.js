/* ====== EDIT DI SINI SAJA ====== */
const CONFIG = {
  mulai: "2025-11-10T00:00:00+07:00", tampil: "10 november 2025",
  lagu: "6KC_3-An3jk", // id video youtube
  alasan: [
    ["senyum sayang", "lihat sayang senyum, capek hafizz langsung hilang. senyum paling manjur sedunia."],
    ["tawa sayang", "tawa sayang itu lagu favorit hafizz. hafizz sering sengaja bercanda garing biar bisa dengar."],
    ["perhatian sayang", "sayang selalu ingetin hafizz makan dan istirahat. dari situ hafizz tau sayang beneran peduli."],
    ["sabarnya sayang", "makasih sayanggg udah sabar ngadepin hafizz yang kadang ngeselin, dan nggak pernah nyerah."],
    ["rumah buat hafizz", "di dekat sayang, hafizz ngerasa pulang. jadi diri sendiri aja udah cukup."],
    ["ada di doa hafizz", "nama sayang selalu hafizz sebut dalam doa, diam-diam, hampir tiap hari."]
  ],
  kenangan: [
    ["10 november 2025", "hari hafizz resmi jadi milik sayang. hari terbaik di kalender hafizz."],
    ["hari-hari biasa", "jalanin hidup bareng, ngobrol panjang, ketawa tanpa alasan. yang biasa jadi luar biasa karena ada sayang."],
    ["tiap kali sayang senyum", "ada satu detik di mana dunia hafizz berhenti sebentar, lalu jalan lagi dengan lebih cerah."],
    ["hari ini", "hafizz masih di sini, masih jatuh cinta, dan masih mau milih sayang lagi dan lagi."]
  ],
  kuis: [
    ["siapa yang paling hafizz sayang?", ["aliaa", "aliaa juga", "pasti aliaa"], "jawabannya sudah pasti. dari dulu, sampai nanti."],
    ["hafizz paling suka lihat sayang lagi apa?", ["senyum", "ketawa", "dua-duanya"], "semuanya, sayanggg. apa pun yang sayang lakuin, hafizz suka."],
    ["kalau sayang lagi capek, hafizz mau apa?", ["nemenin", "peluk", "dua-duanya"], "hafizz mau jadi tempat sayang istirahat. selalu."]
  ],
  harapan: ["semoga sayang selalu bahagia", "semoga kita terus bareng", "semoga senyum sayang nggak pernah hilang",
    "semoga hari-hari sayang selalu ringan", "semoga hafizz bisa jadi rumah yang nyaman", "semoga kita sama-sama sampai tua"],
  surat:
`sayanggg aliaa,

sudah lebih dari setahun sejak 10 november 2025, dan hafizz masih jatuh cinta sama orang yang sama. bedanya, sekarang makin dalam, makin yakin.

makasih ya sayang, udah mau jalan bareng hafizz. makasih buat senyum yang bikin tenang, tawa yang bikin hari hafizz cerah, dan perhatian kecil yang sering sayang kira nggak berarti padahal itu yang paling hafizz ingat.

hafizz nggak janji jadi yang paling sempurna. tapi hafizz janji bakal terus ada, terus belajar, dan terus memilih sayang, tiap hari.

sayanggg, hafizz sayang banget sama sayang. 💗

peluk jauh,
hafizz`
};
/* ================================= */

const $ = s => document.querySelector(s);
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const visited = new Set(["waktu","alasan","kenangan","kuis","bintang","surat"].slice(0,0));

function go(id){
  document.querySelectorAll(".scene").forEach(s => s.classList.toggle("active", s.id === id));
  if(id === "surat") typeLetter(); else clearInterval(timer);
  if(id === "kuis"){ qi = 0; quiz(); }
  if(id === "kenangan") timeline();
  if(["waktu","alasan","kenangan","kuis","bintang","surat"].includes(id)) visited.add(id);
  if(id === "menu" && visited.size >= 6 && $("#finale").hidden){ $("#finale").hidden = false; burst(60); }
  scrollTo(0, 0); burst(12);
}
document.querySelectorAll("[data-go]").forEach(b => b.onclick = () => go(b.dataset.go));

/* musik youtube */
let yt, ytReady = false, wantPlay = false;
const s = document.createElement("script"); s.src = "https://www.youtube.com/iframe_api"; document.head.appendChild(s);
window.onYouTubeIframeAPIReady = () => {
  yt = new YT.Player("yt", { videoId: CONFIG.lagu, playerVars: { loop: 1, playlist: CONFIG.lagu, playsinline: 1 },
    events: { onReady: () => { ytReady = true; if(wantPlay) yt.playVideo(); } } });
};
function music(on){
  wantPlay = on; $("#mus").classList.toggle("on", on);
  if(ytReady) on ? yt.playVideo() : yt.pauseVideo();
}
$("#mus").onclick = () => music(!$("#mus").classList.contains("on"));

/* 1. tombol "tidak" yang kabur */
const yes = $("#yes"), no = $("#no");
const lines = ["tidak","yakin?","coba lagi","masa sih?","jangan dong 🥺","klik mau aja deh"];
let n = 0;
function dodge(e){
  e.preventDefault(); n++;
  no.textContent = lines[Math.min(n, lines.length - 1)];
  no.style.position = "fixed";
  const p = 12, w = no.offsetWidth, h = no.offsetHeight;
  no.style.left = p + Math.random() * (innerWidth - w - 2 * p) + "px";
  no.style.top = p + Math.random() * (innerHeight - h - 2 * p) + "px";
  yes.style.setProperty("--s", Math.min(1 + n * .12, 2));
}
["pointerenter","touchstart","click"].forEach(ev => no.addEventListener(ev, dodge, {passive:false}));
yes.onclick = () => { $("#mus").hidden = false; music(true); go("menu"); };

/* 2. waktu */
const start = new Date(CONFIG.mulai).getTime();
$("#since").textContent = CONFIG.tampil;
function tick(){
  const t = Date.now(), sec = Math.max(0, Math.floor((t - start) / 1000)), a = new Date(start), b = new Date(t);
  let y = b.getFullYear() - a.getFullYear(), m = b.getMonth() - a.getMonth(), d = b.getDate() - a.getDate();
  if(d < 0){ m--; d += new Date(b.getFullYear(), b.getMonth(), 0).getDate(); }
  if(m < 0){ y--; m += 12; }
  $("#ymd").textContent = `${y} tahun ${m} bulan ${d} hari`;
  $("#d").textContent = Math.floor(sec / 86400).toLocaleString("id-ID");
  $("#h").textContent = Math.floor(sec % 86400 / 3600);
  $("#m").textContent = Math.floor(sec % 3600 / 60);
  $("#s").textContent = sec % 60;
}
tick(); setInterval(tick, 1000);

/* 3. kartu alasan */
CONFIG.alasan.forEach(([judul, teks]) => {
  const c = document.createElement("button");
  c.className = "card"; c.setAttribute("aria-label", "buka kartu: " + judul);
  c.innerHTML = `<span class="inner"><span class="face front">${judul}<small>ketuk, sayang</small></span><span class="face back-f"><b>${judul}</b>${teks}</span></span>`;
  c.onclick = () => { if(!c.classList.contains("open")){ c.classList.add("open"); burst(6); } };
  $("#cards").appendChild(c);
});

/* 4. cerita kita */
function timeline(){
  $("#tl").innerHTML = CONFIG.kenangan.map(([t, x], i) => `<li style="animation-delay:${i * .35}s"><b>${t}</b>${x}</li>`).join("");
}

/* 5. kuis cinta */
let qi = 0;
function quiz(){
  const [q, o, a] = CONFIG.kuis[qi];
  $("#q").innerHTML = `<p class="qq">${q}</p>` + o.map(t => `<button class="btn ghost opt">${t}</button>`).join("") + `<p id="qa" class="sub"></p>`;
  $("#qn").hidden = true; $("#qn").textContent = qi < CONFIG.kuis.length - 1 ? "lanjut" : "selesai 💗";
  document.querySelectorAll(".opt").forEach(b => b.onclick = () => {
    $("#qa").textContent = a; burst(10);
    document.querySelectorAll(".opt").forEach(x => x.disabled = true);
    b.classList.remove("ghost"); $("#qn").hidden = false;
  });
}
$("#qn").onclick = () => { if(qi < CONFIG.kuis.length - 1){ qi++; quiz(); } else go("menu"); };

/* 6. langit harapan */
let stars = 0;
$("#sky").onclick = e => {
  const sky = $("#sky"), r = sky.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
  const st = document.createElement("span"); st.className = "st"; st.textContent = "✦";
  st.style.cssText = `left:${x}px;top:${y}px;animation-delay:${Math.random() * 2}s`;
  const w = document.createElement("span"); w.className = "wish"; w.textContent = CONFIG.harapan[stars % CONFIG.harapan.length];
  w.style.cssText = `left:${Math.min(Math.max(x, 100), r.width - 100)}px;top:${y + 18}px`;
  sky.append(st, w); setTimeout(() => w.remove(), 3500);
  $("#sc").textContent = ++stars; burst(4);
};
$("#sky").onkeydown = e => { if(e.key === "Enter" || e.key === " "){ e.preventDefault(); const r = $("#sky").getBoundingClientRect(); $("#sky").onclick({ clientX: r.left + Math.random() * r.width, clientY: r.top + Math.random() * r.height }); } };

/* 7. surat dengan efek ketik */
let timer;
function typeLetter(){
  const box = $("#text"); clearInterval(timer);
  if(reduce){ box.textContent = CONFIG.surat; return; }
  box.textContent = ""; box.classList.add("typing");
  let i = 0;
  timer = setInterval(() => {
    box.textContent = CONFIG.surat.slice(0, ++i);
    if(i >= CONFIG.surat.length){ clearInterval(timer); box.classList.remove("typing"); burst(30); }
  }, 45);
}
$("#text").onclick = () => { clearInterval(timer); $("#text").classList.remove("typing"); $("#text").textContent = CONFIG.surat; };
$("#replay").onclick = typeLetter;

/* hati melayang */
const cv = $("#bg"), cx = cv.getContext("2d"); let W, H, hearts = [];
function size(){ W = cv.width = innerWidth; H = cv.height = innerHeight; }
addEventListener("resize", size); size();
function heart(x, y, b){
  return { x, y, r: 6 + Math.random() * 12, vy: -(.3 + Math.random() * .8) * (b ? 2.2 : 1), vx: (Math.random() - .5) * (b ? 2 : .5),
    a: b ? 1 : .15 + Math.random() * .3, c: ["#ff6f93","#ffc979","#ffdce5"][Math.random() * 3 | 0] };
}
function burst(k){ if(reduce) return; for(let i = 0; i < k; i++) hearts.push(heart(Math.random() * W, H + 10, true)); if(hearts.length > 220) hearts.splice(0, hearts.length - 220); }
if(!reduce) for(let i = 0; i < 24; i++) hearts.push(heart(Math.random() * W, Math.random() * H));
function draw(){
  cx.clearRect(0, 0, W, H);
  hearts.forEach(h => {
    h.x += h.vx; h.y += h.vy; const r = h.r;
    cx.globalAlpha = h.a; cx.fillStyle = h.c; cx.beginPath();
    cx.moveTo(h.x, h.y + r * .35);
    cx.bezierCurveTo(h.x - r, h.y - r * .6, h.x - r * .2, h.y - r * 1.2, h.x, h.y - r * .4);
    cx.bezierCurveTo(h.x + r * .2, h.y - r * 1.2, h.x + r, h.y - r * .6, h.x, h.y + r * .35);
    cx.fill();
    if(h.y < -30){ h.y = H + 20; h.x = Math.random() * W; h.vy = -(.3 + Math.random() * .8); h.vx = (Math.random() - .5) * .5; h.a = .15 + Math.random() * .3; }
  });
  requestAnimationFrame(draw);
}
if(!reduce) draw();
