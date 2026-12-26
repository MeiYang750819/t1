/* =========================================================
   歌曲資料：創作理念填在 concept，單曲串流連結填在 links
   MP3 請放到 assets/music/ ，檔名需與 file 完全相同
   ========================================================= */
var ARTIST_LINKS = [
  ['KKBOX', 'https://reurl.cc/knzAMd'],
  ['Spotify', 'https://reurl.cc/NY7ele'],
  ['Apple Music', 'https://reurl.cc/qGlevE'],
  ['My Music', 'https://reurl.cc/VYdVMA']
];
var SONGS = [
  { name: '你我一起', folder: '上架歌曲', sub: '合作', info: '參與歌詞｜2020-02-10-上架', cover: 'assets/img1/AA.你我一起.jpg', file: '你我一起.mp3', concept: '', links: null },
  { name: '面具', folder: '上架歌曲', sub: '合作', info: '參與歌詞｜2020-02-10-上架', cover: 'assets/img1/AB.面具.png', file: '面具.mp3', concept: '', links: null },
  { name: '妳還記得嗎？', folder: '上架歌曲', sub: '創作', info: '復刻愛情首部曲｜2021-08-30-上架', cover: 'assets/img1/02.妳還記得嗎.jpg', file: '妳還記得嗎.mp3', concept: '', links: null },
  { name: '再見了 親愛的', folder: '上架歌曲', sub: '創作', info: '紀念愛情上部曲｜2025-05-20-上架', cover: 'assets/img1/03.再見了親愛的.jpg', file: '再見了親愛的.mp3', concept: '', links: null },
  { name: '疫起回家', folder: '上架歌曲', sub: '創作', info: '紀念愛情上部曲｜2025-08-23-上架', cover: 'assets/img1/04.疫起回家.png', file: '疫起回家.mp3', concept: '', links: null },
  { name: '告白の搖滾詩', folder: '上架歌曲', sub: '合作', info: '紀念愛情上部曲｜2025-08-29-上架', cover: 'assets/img1/AC.告白的搖滾詩.png', file: '告白的搖滾詩.mp3', concept: '', links: null },
  // 封面副檔名會先找 .jpg，找不到再找 .png
  { name: '我愛妳，依然', folder: '上架歌曲', sub: '創作', info: '復刻愛情二部曲｜2025-04-01-上架', cover: 'assets/img1/05.我愛妳依然.jpg', alt: 'assets/img1/05.我愛妳依然.png', file: '我愛妳依然.mp3', concept: '', links: null },
  { name: '愛沒有越界', folder: '協作歌曲', sub: 'AI', info: '協作歌曲｜AI', cover: 'assets/img1/BA.愛沒有越界.png', file: '愛沒有越界.mp3', concept: '', links: null }
];
var SOCIAL = [
  ['FB', 'https://reurl.cc/5bnAbn', 'assets/img1/FB.png'],
  ['IG', 'https://reurl.cc/pakE9x', 'assets/img1/IG.png'],
  ['YT', 'https://reurl.cc/vQZNpe', 'assets/img1/YT.png'],
  ['Line', 'https://line.me/R/ti/p/@mys.hr', 'assets/img1/Line.png']
];
var GAS_URL = 'https://script.google.com/macros/s/AKfycbwkA5K_rjglP5h87aXjI-9U_T64ElwtR27QM8VYlF6FOJp4XNN3fafu8-yzXgG0I5c_QQ/exec';
var MIN_WAGE = { 2026: { month: 29500, hour: 196 }, 2027: { month: 30900, hour: 205 } };

/* ================= 五幅畫 ================= */
function sky(id, inner) {
  return '<svg viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
    '<defs><linearGradient id="g-' + id + '" x1="0" y1="0" x2="0" y2="1"><stop class="sky1" offset="0"/><stop class="sky2" offset="1"/></linearGradient></defs>' +
    '<rect width="400" height="300" fill="url(#g-' + id + ')"/>' +
    '<circle class="sun" cx="330" cy="60" r="28" fill="#ffd54a"/>' +
    '<path class="moon" fill="#fff3c4" d="M338 32a30 30 0 1 0 20 50a26 26 0 0 1-20-50z"/>' +
    '<g class="stars" fill="#fff"><circle cx="40" cy="30" r="2"/><circle cx="120" cy="55" r="1.5"/><circle cx="200" cy="24" r="2"/><circle cx="260" cy="70" r="1.5"/><circle cx="80" cy="90" r="1.5"/></g>' +
    inner + '</svg>';
}
function flow(y, opacity) {
  return '<path class="a-wave" d="M0 ' + y + 'q20-10 40 0t40 0' + new Array(10).join(' t40 0') + '" fill="none" stroke="#fff" stroke-width="3" opacity="' + opacity + '"/>';
}
var ART = {
  // 音樂沙灘：海、沙灘、舞台、彩旗、觀眾
  music: '<rect class="sea" y="150" width="400" height="60"/><path class="a-wave" d="M0 170q20-10 40 0t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/><path d="M0 200Q100 180 200 200T400 196V300H0Z" fill="#f0d49a"/>' +
    '<path d="M95 210V105h210v105" fill="none" stroke="#4a3b5c" stroke-width="10"/><rect x="80" y="205" width="240" height="22" fill="#7a4b32"/>' +
    '<path d="M95 108Q200 150 305 108" fill="none" stroke="#333" stroke-width="2"/>' +
    '<g class="a-sway"><path d="M115 115l10 22l10-18z" fill="#e8564f"/><path d="M155 124l10 22l10-20z" fill="#f4b942"/><path d="M195 128l9 22l10-22z" fill="#3fae8c"/><path d="M235 125l10 21l10-23z" fill="#5b7fd6"/><path d="M272 119l10 19l10-23z" fill="#d86aa8"/></g>' +
    '<g fill="#2b2430"><circle cx="200" cy="170" r="10"/><path d="M188 182h24l5 24h-34z"/><rect x="105" y="172" width="30" height="33" rx="3"/><rect x="265" y="172" width="30" height="33" rx="3"/></g>' +
    '<ellipse cx="200" cy="192" rx="15" ry="9" fill="#c9772e" transform="rotate(-30 200 192)"/><path d="M206 188l26-16" stroke="#5a3416" stroke-width="4"/>' +
    '<g class="a-jump" fill="#3a2f3f"><circle cx="60" cy="262" r="15"/><circle cx="105" cy="274" r="17"/><circle cx="155" cy="260" r="14"/><circle cx="205" cy="276" r="18"/><circle cx="258" cy="262" r="15"/><circle cx="305" cy="275" r="17"/><circle cx="350" cy="260" r="14"/></g>' +
    '<path d="M60 248l-12-26M158 246l14-28M300 258l-6-30" stroke="#3a2f3f" stroke-width="6" stroke-linecap="round"/>',
  // 系統工坊：螢幕、筆電、伺服器、印表機、手機、齒輪
  sys: '<rect y="232" width="400" height="68" fill="#8a5f3d"/>' +
    '<rect x="25" y="70" width="70" height="162" rx="6" fill="#2e3440"/><g class="a-blink" fill="#5eead4"><circle cx="40" cy="92" r="4"/><circle cx="40" cy="132" r="4"/><circle cx="40" cy="172" r="4"/></g><path d="M52 92h30M52 132h30M52 172h30M36 205h48M36 215h48" stroke="#8b93a5" stroke-width="4"/>' +
    '<rect x="115" y="100" width="130" height="88" rx="6" fill="#1f2430"/><rect x="123" y="108" width="114" height="72" fill="#e9f4ff"/><svg x="123" y="108" width="114" height="72" viewBox="123 108 114 72"><path class="a-scroll" d="M133 122h60M133 138h90M145 154h45M133 170h75M133 186h60M133 202h90M145 218h45M133 234h75" stroke="#3b82c4" stroke-width="6"/></svg><path d="M170 188h20l6 36h-32z" fill="#596070"/><rect x="145" y="222" width="70" height="10" fill="#3c4250"/>' +
    '<rect x="255" y="150" width="80" height="55" rx="4" fill="#3c4250"/><rect x="261" y="156" width="68" height="43" fill="#bde7d4"/><g fill="#1f7a5c"><rect class="a-grow" x="267" y="163" width="52" height="6"/><rect class="a-grow" style="animation-delay:-.7s" x="267" y="175" width="40" height="6"/><rect class="a-grow" style="animation-delay:-1.3s" x="267" y="187" width="56" height="6"/></g><path d="M245 205h100l12 18H233z" fill="#aab2c0"/>' +
    '<rect x="120" y="248" width="120" height="18" rx="4" fill="#d9dee8"/><rect x="255" y="244" width="22" height="32" rx="10" fill="#d9dee8"/>' +
    '<rect x="300" y="248" width="70" height="30" rx="5" fill="#596070"/><rect x="312" y="232" width="46" height="24" fill="#fff"/>' +
    '<rect x="355" y="160" width="28" height="52" rx="6" fill="#1f2430"/><rect class="a-blink" x="359" y="167" width="20" height="34" fill="#ffd98a"/>' +
    '<g fill="none" stroke="#6b7890" stroke-width="11" stroke-dasharray="9 7"><circle class="a-spin" cx="145" cy="52" r="24"/><circle class="a-spin" style="animation-direction:reverse" cx="188" cy="76" r="14"/></g>',
  // 勞資燈塔
  law: '<rect class="sea" y="200" width="400" height="100"/>' + flow(218, '.55') + flow(246, '.6') + flow(278, '.45') + '<path d="M110 300Q130 215 200 210T300 300Z" fill="#5e564f"/>' +
    '<g class="beam" fill="#ffe680"><path d="M180 82L0 30v100z"/><path d="M220 82L400 30v100z"/></g>' +
    '<path d="M172 222l12-124h32l12 124z" fill="#fff"/><path d="M180 140h40l3 26h-46zM175 190h50l2 22h-54z" fill="#d0453b"/>' +
    '<rect x="176" y="92" width="48" height="8" fill="#333"/><rect x="184" y="70" width="32" height="24" fill="#ffd54a" stroke="#333" stroke-width="3"/><path d="M180 70l20-24l20 24z" fill="#d0453b"/><rect x="192" y="200" width="16" height="22" fill="#4a3426"/>' +
    '',
  // 人資承辦：辦公桌、文件、印章、計算機
  biz: '<rect y="190" width="400" height="110" fill="#9a6b45"/>' +
    '<g transform="rotate(-8 120 190)"><rect x="60" y="110" width="120" height="160" fill="#fff"/><path d="M78 140h84M78 162h84M78 184h60M78 206h84" stroke="#8a93a0" stroke-width="5"/><circle cx="145" cy="240" r="18" fill="none" stroke="#c0392b" stroke-width="5"/></g>' +
    '<rect x="215" y="150" width="90" height="120" rx="8" fill="#2e3440"/><rect x="226" y="162" width="68" height="24" fill="#bde7d4"/><rect class="a-blink" x="278" y="167" width="10" height="14" fill="#1f7a5c"/><g fill="#d9dee8"><circle cx="238" cy="207" r="8"/><circle cx="260" cy="207" r="8"/><circle cx="282" cy="207" r="8"/><circle cx="238" cy="230" r="8"/><circle cx="260" cy="230" r="8"/><circle cx="282" cy="230" r="8"/><circle cx="238" cy="253" r="8"/><circle cx="260" cy="253" r="8"/></g><circle cx="282" cy="253" r="8" fill="#e8a33d"/>' +
    '<g class="a-stamp"><path d="M330 215h44v-14l-14-6v-30a12 12 0 1 0-16 0v30l-14 6z" fill="#7a2e28"/><rect x="326" y="215" width="52" height="14" fill="#c0392b"/></g>',
  // 留言碼頭：木棧道、小船、瓶中信
  mail: '<rect class="sea" y="170" width="400" height="130"/>' +
    '<path class="a-wave" d="M0 190q20-10 40 0t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/><path class="a-wave" d="M0 235q20-10 40 0t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="#fff" stroke-width="3" opacity=".45"/><path class="a-wave" d="M0 280q20-10 40 0t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0 t40 0" fill="none" stroke="#fff" stroke-width="3" opacity=".35"/>' +
    '<path d="M95 300L172 180h56l77 120z" fill="#a8743f"/><path d="M160 200h80M145 223h110M128 249h144M110 278h180" stroke="#6f4a26" stroke-width="4"/>' +
    '<g stroke="#5a3b1e" stroke-width="10" stroke-linecap="round"><path d="M168 165v35M232 165v35M133 210v45M267 210v45M96 265v35M304 265v35"/></g>' +
    '<g class="a-bob"><path d="M25 215h90l-18 26H43z" fill="#c0392b"/><path d="M70 212v-70l38 58z" fill="#fff"/><path d="M70 212v-72" stroke="#5a3b1e" stroke-width="4"/></g>' +
    '<g class="a-float"><rect x="325" y="228" width="44" height="22" rx="10" fill="#bfe8d8" opacity=".9"/><rect x="367" y="234" width="12" height="10" fill="#8a5f3d"/><rect x="334" y="233" width="22" height="12" fill="#fff6d8"/></g>'
};
var ROOMS = {
  music: { title: '音樂沙灘', intro: '沙灘上的小音樂祭。點歌名就播放。' },
  sys: { title: '系統工坊', intro: '各大系統的操作流程都在這裡。' },
  law: { title: '勞資燈塔', intro: '勞資知識補給站與試算工具。' },
  biz: { title: '人資承辦', intro: '以下業務皆可洽詢報價。' },
  mail: { title: '留言碼頭' }
};

/* ================= 展品清單 ================= */
var items = [];
var SONG_ORDER = ['合作', '創作', 'AI'];
SONGS.slice().sort(function (a, b) { return SONG_ORDER.indexOf(a.sub) - SONG_ORDER.indexOf(b.sub); }).forEach(function (s) { items.push({ id: 'music/' + s.name, room: 'music', group: '上架作品', title: s.name, song: s }); });
document.querySelectorAll('template[data-room]').forEach(function (t) {
  items.push({ id: t.dataset.room + '/' + t.dataset.group + '/' + t.dataset.title, room: t.dataset.room, group: t.dataset.group, title: t.dataset.title, tpl: t });
});
items.push({ id: 'law/tool/ot', room: 'law', group: '🧮 試算工具', title: '加班費試算', tool: overtimeTool });
items.push({ id: 'law/tool/sev', room: 'law', group: '🧮 試算工具', title: '資遣費試算', tool: severanceTool });

function $(id) { return document.getElementById(id); }
function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

/* ================= LOGO 印章 ================= */
var KEY = 'mys-seen-v1', seen = {};
try { seen = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}

function updateStamp() {
  var n = items.filter(function (i) { return seen[i.id]; }).length, total = items.length;
  $('stampFill').style.clipPath = 'inset(' + (100 - n / total * 100) + '% 0 0 0)';
  $('stamp').setAttribute('aria-label', '已點亮 ' + n + ' / ' + total);
  $('stamp').classList.toggle('done', n === total);
}
function mark(item) {
  seen[item.id] = 1;
  try { localStorage.setItem(KEY, JSON.stringify(seen)); } catch (e) {}
  updateStamp();
}
function toast(button) {
  var t = $('toast'), r = button.getBoundingClientRect();
  t.style.left = (r.left + r.width / 2) + 'px';
  t.style.top = r.top + 'px';
  t.textContent = '✨ 已點亮';
  t.classList.remove('show');
  void t.offsetWidth; // 重新播放動畫
  t.classList.add('show');
}
/* ================= 依時間自動切換 ================= */
// 05–07 清晨（蛋黃色）、07–17 白天（藍）、17–19 傍晚、19–05 夜晚
function setTime() {
  var h = new Date().getHours();
  var t = h >= 5 && h < 7 ? 'dawn' : h >= 7 && h < 17 ? 'morning' : h >= 17 && h < 19 ? 'evening' : 'night';
  document.body.dataset.time = t;
  $('greeting').textContent = { dawn: '早安！', morning: '早安！', evening: '傍晚好！', night: '晚安！' }[t];
  // 只有夜晚用白色字 LOGO，其他淺色背景用深色字
  var logo = 'assets/img1/MYs_logo_' + (t === 'night' ? '去背' : '去背1') + '.png';
  document.querySelectorAll('.logo-swap').forEach(function (img) {
    if (img.getAttribute('src') !== logo) img.setAttribute('src', logo);
  });
}
setTime();
setInterval(setTime, 60000);

/* ================= 首頁畫作牆 ================= */
['music', 'biz', 'law', 'sys', 'mail'].forEach(function (key) {
  var a = el('a', 'painting', '<span class="frame">' + sky(key, ART[key]) + '</span><span class="plaque">' + ROOMS[key].title + '</span>');
  a.href = '#' + key;
  $('wall').appendChild(a);
});

/* ================= 展間 ================= */
function openItem(item, button) {
  document.querySelectorAll('.exhibit.current').forEach(function (b) { b.classList.remove('current'); });
  button.classList.add('current');
  var panel = $('panel');
  panel.hidden = false;
  panel.parentNode.classList.add('open');
  panel.innerHTML = '';
  panel.classList.toggle('song', !!item.song);
  if (!item.song) drawProp(item.room, item.title, true);
  panel.appendChild(el('h2', '', item.title));
  if (item.song) showSong(panel, item.song);
  else if (item.tool) item.tool(panel);
  else {
    var box = el('div', 'content modal-body');
    box.appendChild(item.tpl.content.cloneNode(true));
    panel.appendChild(box);
  }
  var first = !seen[item.id];
  mark(item);
  if (first) toast(button); // 版面排好後才抓按鈕位置
  // 窄畫面：等「已點亮」飄完再捲到內容，避免文字跟按鈕分開
  if (window.innerWidth < 860) setTimeout(function () { $('turntable').scrollIntoView({ behavior: 'smooth' }); }, 700);
}

function linkRow(links) {
  return '<p class="links">' + links.map(function (l) { return '<a href="' + l[1] + '" target="_blank" rel="noopener">' + l[0] + ' &raquo;</a>'; }).join('') + '</p>';
}

/* ================= 黑膠唱盤（在音樂沙灘介面上） ================= */
var DISC_COLORS = ['#e8705a', '#7fb4a3', '#e9b44c', '#8d9be0', '#9fc46b', '#d96fa0', '#f08a4b', '#5fb6d9'];
function drawRecord(color) {
  var grooves = [80, 68, 56, 45].map(function (r) { return '<circle r="' + r + '"/>'; }).join('');
  $('turntable').innerHTML = '<svg viewBox="0 0 320 250" role="img" aria-label="黑膠唱盤">' +
    '<defs><linearGradient id="tt-top" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b9824f"/><stop offset="1" stop-color="#7a4a2a"/></linearGradient>' +
    '<linearGradient id="tt-metal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f4f6f8"/><stop offset="1" stop-color="#8c939d"/></linearGradient></defs>' +
    '<ellipse cx="160" cy="232" rx="150" ry="14" fill="#000" opacity=".22"/>' +
    // 機身：側面厚度＋木質上蓋
    '<rect x="10" y="42" width="300" height="186" rx="18" fill="#4a2b17"/>' +
    '<rect x="10" y="18" width="300" height="186" rx="18" fill="url(#tt-top)"/>' +
    '<rect x="14" y="22" width="292" height="178" rx="15" fill="none" stroke="#e0b083" stroke-opacity=".5" stroke-width="2"/>' +
    // 轉盤與唱片（壓扁成斜視角度，裡面照常旋轉）
    '<g transform="translate(138 109) scale(1 .82)"><circle cy="9" r="96" fill="#5b616b"/><circle r="96" fill="url(#tt-metal)"/><circle cy="-4" r="90" fill="#08070a"/>' +
    '<g transform="translate(0 -4)"><g class="disc"><g fill="none" stroke="#34303c">' + grooves + '</g><circle r="34" fill="' + color + '"/><rect x="-4" y="-28" width="8" height="14" rx="3" fill="#17131f"/></g>' +
    // 反光固定不轉
    '<path d="M0 0L-78-45A90 90 0 0 1-45-78ZM0 0L78 45A90 90 0 0 1 45 78Z" fill="#fff" opacity=".09"/><circle r="6" fill="url(#tt-metal)"/></g></g>' +
    // 唱臂（轉軸在白色底座正中心）
    '<ellipse cx="268" cy="64" rx="21" ry="17" fill="#5b616b"/><ellipse cx="268" cy="59" rx="21" ry="17" fill="url(#tt-metal)"/>' +
    '<g class="arm"><g class="arm-bob"><path d="M268 59L268 132L246 158" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="7" stroke-linejoin="round" transform="translate(5 8)"/><path d="M268 59L268 132L246 158" fill="none" stroke="#e8ebef" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/><rect x="236" y="152" width="18" height="24" rx="4" fill="#23262d" transform="rotate(40 245 164)"/></g></g>' +
    '<circle cx="268" cy="59" r="9" fill="#3c424d"/><circle cx="268" cy="59" r="3" fill="#c9ced6"/>' +
    // 旋鈕與指示燈
    '<circle cx="280" cy="180" r="11" fill="#3c424d"/><circle cx="280" cy="177" r="11" fill="url(#tt-metal)"/><circle class="led" cx="40" cy="180" r="5"/></svg>';
}
function spinRecord(s) {
  drawRecord(DISC_COLORS[SONGS.indexOf(s) % DISC_COLORS.length]);
  $('turntable').classList.add('spin');
}

/* ================= 人資／燈塔／工坊的互動擺設 ================= */
function esc(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
var PROPS = {
  // 人資承辦：蓋章的合約桌
  biz: { hint: '點一項業務，蓋上印章', label: '合約與印章', draw: function (title) {
    return '<ellipse cx="160" cy="232" rx="150" ry="14" fill="#000" opacity=".22"/>' +
      '<rect x="10" y="42" width="300" height="186" rx="18" fill="#4a2b17"/><rect x="10" y="18" width="300" height="186" rx="18" fill="#9a6b45"/>' +
      '<g transform="rotate(-4 130 112)"><rect x="42" y="36" width="170" height="154" rx="4" fill="#000" opacity=".2" transform="translate(5 6)"/><rect x="42" y="36" width="170" height="154" rx="4" fill="#fffdf6"/>' +
      '<text x="127" y="62" text-anchor="middle" font-size="15" font-weight="bold" fill="#3d2f12">' + esc(title || '服務洽詢單') + '</text>' +
      '<path d="M60 80h134M60 96h134M60 112h100M60 128h120" stroke="#b9c0ca" stroke-width="5"/>' +
      '<g class="seal"><circle cx="164" cy="158" r="25" fill="none" stroke="#c0392b" stroke-width="4"/><text x="164" y="163" text-anchor="middle" font-size="13" font-weight="bold" fill="#c0392b">可洽詢</text></g></g>' +
      '<g class="stamper"><ellipse cx="255" cy="166" rx="30" ry="9" fill="#000" opacity=".25"/><rect x="228" y="140" width="54" height="22" rx="4" fill="#c0392b"/><path d="M240 140h30l-9-14v-26a17 17 0 1 0-12 0v26z" fill="#7a2e28"/></g>';
  } },
  // 勞資燈塔：點燈
  law: { hint: '點一個主題，燈塔亮燈', label: '燈塔', draw: function (title) {
    var wave = function (y) { return '<path class="w" d="M-80 ' + y + 'q20-10 40 0t40 0' + new Array(13).join(' t40 0') + '" fill="none" stroke="#fff" stroke-width="3" opacity=".55"/>'; };
    return '<defs><clipPath id="lh-clip"><rect x="10" y="10" width="300" height="230" rx="18"/></clipPath></defs><g clip-path="url(#lh-clip)">' +
      '<rect width="320" height="250" fill="#1d2a52"/><g fill="#fff"><circle cx="40" cy="40" r="2"/><circle cx="92" cy="70" r="1.5"/><circle cx="250" cy="34" r="2"/><circle cx="286" cy="96" r="1.5"/></g>' +
      '<g class="rays" fill="#ffe680"><path d="M160 74L-10 30v88z"/><path d="M160 74L330 30v88z"/></g>' +
      '<rect y="166" width="320" height="84" fill="#1f5575"/>' + wave(182) + wave(208) +
      '<path d="M78 222Q100 162 160 158T242 222Z" fill="#5e564f"/>' +
      '<path d="M138 172l10-88h24l10 88z" fill="#fff"/><path d="M145 110h30l2 20h-34zM141 142h38l2 16h-42z" fill="#d0453b"/>' +
      '<rect x="141" y="80" width="38" height="7" fill="#222"/><rect class="lamp" x="148" y="62" width="24" height="20" stroke="#222" stroke-width="3"/><path d="M144 62l16-20l16 20z" fill="#d0453b"/>' +
      '<rect x="40" y="208" width="240" height="26" rx="13" fill="#fffaf0"/><text x="160" y="226" text-anchor="middle" font-size="14" font-weight="bold" fill="#2a2622">' + esc(title || '點燈照亮你的權益') + '</text></g>';
  } },
  // 系統工坊：會開機的電腦
  sys: { hint: '點一個系統，電腦開啟畫面', label: '電腦', draw: function (title) {
    var keys = '';
    for (var r = 0; r < 2; r++) for (var i = 0; i < 11; i++) keys += '<rect class="key" style="animation-delay:' + ((i * 3 + r) % 7 * .09) + 's" x="' + (58 + i * 16) + '" y="' + (206 + r * 11) + '" width="12" height="8" rx="2"/>';
    return '<ellipse cx="160" cy="234" rx="150" ry="13" fill="#000" opacity=".22"/>' +
      '<rect x="262" y="52" width="46" height="150" rx="6" fill="#2e3440"/><g class="leds"><circle cx="275" cy="72" r="4"/><circle cx="275" cy="90" r="4"/><circle cx="275" cy="108" r="4"/></g><path d="M272 168h26M272 178h26M272 188h26" stroke="#8b93a5" stroke-width="3"/>' +
      '<path d="M122 164h36l8 26h-52z" fill="#596070"/><rect x="100" y="188" width="80" height="8" rx="3" fill="#3c4250"/>' +
      '<rect x="18" y="20" width="236" height="148" rx="12" fill="#1f2430"/><rect class="screen" x="28" y="30" width="216" height="128" rx="4"/>' +
      (title
        ? '<g class="boot"><text x="42" y="58" font-size="12" fill="#5eead4" font-family="monospace">&gt; 系統啟動中...</text><text x="136" y="96" text-anchor="middle" font-size="18" font-weight="bold" fill="#fff">' + esc(title) + '</text><rect x="52" y="112" width="168" height="9" rx="4" fill="#3c4659"/><rect class="load" x="52" y="112" width="168" height="9" rx="4" fill="#5eead4"/><text class="done" x="136" y="143" text-anchor="middle" font-size="12" fill="#ffd54a">✔ 已開啟</text></g>'
        : '<text x="42" y="58" font-size="12" fill="#5eead4" font-family="monospace">&gt; 請選擇系統<tspan class="cursor">_</tspan></text>') +
      '<rect x="50" y="200" width="190" height="30" rx="6" fill="#d9dee8"/>' + keys + '<rect x="250" y="206" width="22" height="28" rx="10" fill="#d9dee8"/>';
  } }
};
var propRoom = '', propTitle = '';
function drawProp(key, title, on) {
  var prop = PROPS[key], box = $('turntable');
  propRoom = key;
  propTitle = title;
  box.innerHTML = '<svg viewBox="0 0 320 250" role="button" tabindex="0" aria-label="' + prop.label + '，點一下重播">' + prop.draw(title) + '</svg><p class="prop-hint">' + prop.hint + '</p>';
  if (on) replay();
}
function replay() {
  var box = $('turntable');
  box.classList.remove('on');
  void box.offsetWidth; // 重新播放動畫
  box.classList.add('on');
}
// 直接點擺設：燈塔開關燈，其他重播一次
$('turntable').addEventListener('click', function () {
  if (!propRoom) return;
  if (propRoom === 'law') this.classList.toggle('on'); else if (propTitle) replay();
});
$('turntable').addEventListener('keydown', function (e) {
  if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); this.click(); }
});

/* ================= 播放次數 =================
   目前存在這台裝置的瀏覽器；日後接後端只要改這兩個函式 */
var PLAY_KEY = 'mys-plays-v1';
function allPlays() { try { return JSON.parse(localStorage.getItem(PLAY_KEY)) || {}; } catch (e) { return {}; } }
var plays = allPlays();
function getPlays(name) { return plays[name] || 0; }
function recordPlay(name) {
  plays[name] = getPlays(name) + 1;
  try { localStorage.setItem(PLAY_KEY, JSON.stringify(plays)); } catch (e) {}
}
// 實際聽滿 15 秒才算一次（拖曳進度條不算）
function countPlays(audio, name, label) {
  var heard = 0, last = 0, counted = false;
  function show() { label.textContent = '▶ 播放次數：' + getPlays(name); }
  audio.addEventListener('timeupdate', function () {
    var step = audio.currentTime - last;
    last = audio.currentTime;
    if (!audio.seeking && step > 0 && step < 1.5) heard += step;
    if (!counted && heard >= 15) { counted = true; recordPlay(name); show(); }
  });
  audio.addEventListener('seeking', function () { last = audio.currentTime; });
  audio.addEventListener('ended', function () { heard = 0; last = 0; counted = false; });
  show();
}

function showSong(panel, s) {
  var cover = el('img', 'cover zoom');
  cover.alt = s.name;
  cover.onerror = function () { if (s.alt && !cover.dataset.tried) { cover.dataset.tried = 1; cover.src = s.alt; } };
  cover.src = s.cover;
  var audio = el('audio');
  audio.controls = true;
  var warn = el('p', 'note', '尚未找到音檔，請放到 assets/music/' + s.file);
  warn.hidden = true;
  audio.onerror = function () { warn.hidden = false; };
  audio.src = 'assets/music/' + s.file;
  spinRecord(s);
  audio.onpause = function () { if (audio.isConnected) $('turntable').classList.remove('spin'); };
  audio.onplay = function () { $('turntable').classList.add('spin'); };
  var count = el('p', 'plays');
  countPlays(audio, s.name, count);
  panel.append(cover, el('p', 'song-info', s.info), audio, count, warn);
  panel.appendChild(el('h3', '', '創作理念'));
  var p = el('p');
  p.style.whiteSpace = 'pre-line';
  p.textContent = s.concept || '（創作理念撰寫中）';
  panel.appendChild(p);
  panel.appendChild(el('h3', '', '串流平台'));
  panel.appendChild(el('div', '', linkRow(s.links || ARTIST_LINKS)));
  var play = audio.play();
  if (play) play.catch(function () {});
}

// 同一列的分類按鈕，一次展開一個，再點一次收合
function addFolder(tabs, name, box) {
  var tab = el('button', 'folder');
  tab.type = 'button';
  tab.textContent = name;
  tab.setAttribute('aria-expanded', 'false');
  tab.box = box;
  tab.onclick = function () {
    var open = box.hidden;
    Array.prototype.forEach.call(tabs.children, function (t) {
      t.box.hidden = true;
      t.setAttribute('aria-expanded', 'false');
    });
    box.hidden = !open;
    tab.setAttribute('aria-expanded', String(open));
  };
  tabs.appendChild(tab);
}

function renderRoom(key) {
  $('view-room').dataset.room = key;
  var table = $('turntable');
  table.hidden = false;
  table.className = 'turntable prop-' + key;
  propRoom = '';
  if (key === 'music') drawRecord('#5a5266'); else drawProp(key, '', false);
  $('room-title').textContent = ROOMS[key].title;
  $('room-intro').textContent = ROOMS[key].intro;
  var list = $('exhibits'), grid, group, folder, box, tabs;
  list.innerHTML = '';
  items.filter(function (i) { return i.room === key; }).forEach(function (item) {
    var f = item.song && item.song.folder, g = item.song ? item.song.sub : item.group;
    if (f && f !== folder) {
      folder = f;
      if (!tabs) { tabs = el('div', 'folders'); list.appendChild(tabs); }
      box = el('div', 'folder-box');
      box.hidden = true;
      list.appendChild(box);
      addFolder(tabs, f, box);
      group = null;
    }
    var parent = f ? box : list;
    if (g !== group) {
      group = g;
      parent.appendChild(el('h2', 'group', g));
      grid = el('div', 'grid');
      parent.appendChild(grid);
    }
    var b = el('button', 'exhibit');
    b.type = 'button';
    b.textContent = item.title;
    b.onclick = function () { openItem(item, b); };
    grid.appendChild(b);
  });
  if (key === 'music') {
    list.appendChild(el('h2', 'group', '收聽與追蹤'));
    list.appendChild(el('div', '', linkRow(ARTIST_LINKS)));
    list.appendChild(el('div', 'social', SOCIAL.map(function (s) {
      return '<a href="' + s[1] + '" target="_blank" rel="noopener"><img src="' + s[2] + '" alt="' + s[0] + '"></a>';
    }).join('')));
  }
}

function route() {
  var key = location.hash.slice(1);
  if (!ROOMS[key]) key = 'home';
  var view = key === 'home' || key === 'mail' ? key : 'room';
  ['home', 'room', 'mail'].forEach(function (v) { $('view-' + v).hidden = v !== view; });
  document.querySelectorAll('.nav a').forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + key); });
  $('panel').innerHTML = ''; // 離開展間時停止音樂
  $('panel').hidden = true;
  $('panel').parentNode.classList.remove('open');
  if (view === 'room') renderRoom(key);
  window.scrollTo(0, 0);
  var active = document.querySelector('.nav a.active'), nav = document.querySelector('.nav');
  if (active) nav.scrollLeft = active.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2;
}
window.addEventListener('hashchange', route);

/* ================= 加班費試算 ================= */
function thisYear() { return new Date().getFullYear() >= 2027 ? 2027 : 2026; }
function money(n) { return Math.ceil(n - 1e-6).toLocaleString('en-US'); }

// 回傳 [說明, 金額] 清單；type: month/hour；day: work/rest/holiday/regular
function overtimeLines(type, day, rate, hours) {
  var lines = [];
  function tier(from, to, mult) {
    var h = Math.min(hours, to) - from;
    if (h > 0) lines.push([(Math.round(h * 100) / 100) + ' 小時 × ' + mult, rate * h * mult]);
  }
  if (day === 'work') { tier(0, 2, 1.34); tier(2, 4, 1.67); tier(4, 24, 2); }
  else if (day === 'rest') { tier(0, 2, 1.34); tier(2, 8, 1.67); tier(8, 12, 2.67); }
  else if (hours > 0) {
    if (type === 'month') lines.push(['8 小時內：加給一日工資', rate * 8]);
    else lines.push([(Math.round(Math.min(hours, 8) * 100) / 100) + ' 小時 × 2（含當日原工資）', rate * Math.min(hours, 8) * 2]);
    if (day === 'holiday') { tier(8, 10, 1.34); tier(10, 12, 1.67); }
    else tier(8, 12, 2);
  }
  return lines;
}

function overtimeTool(panel) {
  var y = thisYear();
  var f = el('form', '',
    '<div class="row"><label>年度<select name="year"><option value="2026">2026</option><option value="2027">2027</option></select></label>' +
    '<label>薪資制度<select name="type"><option value="month">月薪制</option><option value="hour">時薪制</option></select></label>' +
    '<label><span id="wageLabel">月薪（含經常性給與）</span><input name="wage" type="number" min="0" step="1"></label></div>' +
    '<label>加班日<select name="day"><option value="work">平日（正常工時 8 小時後）</option><option value="rest">休息日</option><option value="holiday">國定假日／特休</option><option value="regular">例假日（限天災、事變、突發事件）</option></select></label>' +
    '<div class="row"><label><span id="hourLabel">加班</span>：小時<input name="h" type="number" min="0" max="12" value="2"></label><label>分鐘<input name="m" type="number" min="0" max="59" value="0"></label></div>' +
    '<div class="result" id="otResult"></div>');
  f.onsubmit = function (e) { e.preventDefault(); };
  panel.appendChild(f);
  f.year.value = y;
  function fillWage() { f.wage.value = MIN_WAGE[f.year.value][f.type.value]; }
  function calc() {
    var type = f.type.value, day = f.day.value, wage = Number(f.wage.value) || 0;
    var rate = type === 'month' ? wage / 240 : wage;
    var hours = Math.max(0, (Number(f.h.value) || 0) + (Number(f.m.value) || 0) / 60);
    var max = day === 'work' ? 4 : 12;
    f.querySelector('#wageLabel').textContent = type === 'month' ? '月薪（含經常性給與）' : '時薪';
    f.querySelector('#hourLabel').textContent = day === 'work' ? '加班' : '當日出勤';
    var lines = overtimeLines(type, day, rate, Math.min(hours, 12));
    var sum = lines.reduce(function (a, l) { return a + l[1]; }, 0);
    var notes = [];
    if (hours > max) notes.push(day === 'work' ? '平日超過 4 小時（單日逾 12 小時）限天災、事變或突發事件。' : '單日上限 12 小時，超過部分未計入。');
    if (day === 'regular') notes.push('例假日出勤另須給予補休。');
    if (wage < MIN_WAGE[f.year.value][type]) notes.push('輸入金額低於該年度最低工資。');
    f.querySelector('#otResult').innerHTML = '平均時薪 ' + rate.toFixed(2) + ' 元<strong>$' + money(sum) + '</strong>' +
      lines.map(function (l) { return '<div><span>' + l[0] + '</span><span>' + l[1].toFixed(1) + '</span></div>'; }).join('') +
      '<p class="small">' + notes.concat('試算僅供參考，總額無條件進位到元。').join('<br>') + '</p>';
  }
  f.year.onchange = f.type.onchange = function () { fillWage(); calc(); };
  f.oninput = calc;
  fillWage(); calc();
}

/* ================= 資遣費試算 ================= */
// 年資：回傳 {y, m, d, dim}，end 為最後在職日
function seniority(start, end) {
  var stop = new Date(end.getFullYear(), end.getMonth(), end.getDate() + 1);
  function addMonths(n) {
    var last = new Date(start.getFullYear(), start.getMonth() + n + 1, 0).getDate();
    return new Date(start.getFullYear(), start.getMonth() + n, Math.min(start.getDate(), last));
  }
  var months = (stop.getFullYear() - start.getFullYear()) * 12 + stop.getMonth() - start.getMonth();
  if (addMonths(months) > stop) months--;
  var anchor = addMonths(months);
  var d = Math.round((stop - anchor) / 86400000);
  var dim = new Date(anchor.getFullYear(), anchor.getMonth() + 1, 0).getDate();
  return { y: Math.floor(months / 12), m: months % 12, d: d, dim: dim, months: months };
}
function severanceBase(s, system) {
  if (system === 'new') return Math.min(6, (s.y + (s.m + s.d / s.dim) / 12) / 2);
  return s.y + (s.m + (s.d > 0 ? 1 : 0)) / 12;
}
function noticeDays(s) { return s.months < 3 ? 0 : s.y < 1 ? 10 : s.y < 3 ? 20 : 30; }

function severanceTool(panel) {
  var f = el('form', '',
    '<label>退休金制度<select name="system"><option value="new">勞退新制（2005/07/01 後到職或改選新制）</option><option value="old">勞退舊制</option></select></label>' +
    '<div class="row"><label>到職日<input name="start" type="date"></label><label>最後在職日<input name="end" type="date"></label></div>' +
    '<label>離職前 6 個月工資總額<input name="total" type="number" min="0" step="1" placeholder="例如 180000"></label>' +
    '<div class="result" id="sevResult"></div>');
  f.onsubmit = function (e) { e.preventDefault(); };
  panel.appendChild(f);
  f.oninput = function () {
    var out = f.querySelector('#sevResult');
    var start = f.start.value ? new Date(f.start.value + 'T00:00') : null;
    var end = f.end.value ? new Date(f.end.value + 'T00:00') : null;
    var total = Number(f.total.value);
    if (!start || !end || !total) { out.textContent = '請填寫到職日、最後在職日與工資總額。'; return; }
    if (end < start) { out.textContent = '最後在職日不可早於到職日。'; return; }
    var s = seniority(start, end);
    if (s.months < 6) { out.textContent = '年資未滿 6 個月時，平均工資算法不同（工資總額 ÷ 工作總日數），此試算不適用。'; return; }
    var avg = total / 6, base = severanceBase(s, f.system.value), days = noticeDays(s);
    out.innerHTML = '資遣費<strong>$' + Math.round(avg * base).toLocaleString('en-US') + '</strong>' +
      '<div><span>年資</span><span>' + s.y + ' 年 ' + s.m + ' 個月 ' + s.d + ' 天</span></div>' +
      '<div><span>月平均工資</span><span>' + Math.round(avg).toLocaleString('en-US') + '</span></div>' +
      '<div><span>基數</span><span>' + base.toFixed(4) + '</span></div>' +
      '<div><span>預告期間</span><span>' + days + ' 天</span></div>' +
      '<p class="small">未依規定預告者須另給預告期間工資。同時有新、舊制年資須分段計算後合計。試算僅供參考。</p>';
  };
  f.oninput();
}

/* ================= 圖片放大 ================= */
document.addEventListener('click', function (e) {
  var t = e.target;
  if (t.matches('.panel .content img, img.zoom') && !t.closest('a')) {
    $('lightboxImage').src = t.src;
    $('lightbox').hidden = false;
  } else if (t.closest('#lightbox') && t.id !== 'lightboxImage') {
    $('lightbox').hidden = true;
  }
  var q = t.closest('[data-quote]');
  if (q) {
    var form = $('contactForm');
    form.category.value = q.dataset.category;
    form.details.value = '想洽詢「' + q.dataset.quote + '」的報價：\n';
    location.hash = 'mail';
  }
});
document.addEventListener('keydown', function (e) { if (e.key === 'Escape') $('lightbox').hidden = true; });

/* ================= 聯絡表單 ================= */
$('contactForm').addEventListener('submit', function (e) {
  e.preventDefault();
  var form = e.target, btn = $('submitBtn');
  var data = new URLSearchParams(new FormData(form));
  btn.disabled = true;
  btn.textContent = '⏳ 傳送中...';
  function restore() { btn.disabled = false; btn.textContent = '送出訊息'; }
  // GAS 跨域回應讀不到內容，只要請求有送出即視為成功
  fetch(GAS_URL, { method: 'POST', mode: 'no-cors', body: data }).then(function () {
    btn.textContent = '✅ 送出成功';
    setTimeout(function () { form.reset(); restore(); }, 1500);
  }).catch(function () {
    alert('傳送失敗，請稍後再試。');
    restore();
  });
});

updateStamp();
route();
