(function () {
  'use strict';
  var C = window.APP_CONFIG, D = window.APP_DATA, B = window.APP_BONUS, KEY = 'korean4-2-u6-ttaettaerong-v1';
  var M = D.missions, $ = function (s, r) { return (r || document).querySelector(s); }, $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var main = $('#main'), top = $('#top'), banner = $('#banner'), live = $('#live'), overlay = $('#overlay');
  var LEVELS = [[0, '작은 씨앗'], [100, '파릇한 새싹'], [220, '쑥쑥 넝쿨'], [360, '활짝 호박꽃'], [520, '커다란 호박'], [720, '랑랑별 이야기꾼']];
  var BADGES = {
    start: ['👣', '첫걸음', '첫 미션을 끝냈어요'], combo3: ['⚡', '생각 번개', '한 번에 3문제를 이어서 맞혔어요'], combo6: ['🌠', '생각 별똥별', '한 번에 6문제를 이어서 맞혔어요'],
    claw: ['🦾', '집게 명수', '낱말 호박을 한 번에 모두 땄어요'], way: ['💗', '마음 읽기 박사', '표현의 뜻과 새달이의 마음을 찾았어요'], detective: ['🕵️', '성격 탐정', '두 인물의 성격을 찾았어요'], train: ['🌿', '넝쿨 기관사', '이야기의 흐름을 이었어요'], chain: ['🔗', '사슬 장인', '원인과 결과를 이었어요'],
    writer: ['✒️', '작가 탄생', '뒷이야기를 완성했어요'], long: ['📜', '긴 글 작가', '긴 뒷이야기를 썼어요'], editor: ['🔎', '꼼꼼 편집자', '내 글을 스스로 다듬었어요'],
    master: ['👑', '호박씨 주인', '호박씨 8개를 모두 모았어요'], again: ['💪', '다시 도전왕', '헷갈린 문제를 다시 풀었어요'], bonus3: ['🗼', '보너스 탐험가', '보너스 활동 3개를 끝냈어요'], hill: ['🧑‍🌾', '호박밭 농부', '호박밭에 5가지를 꾸몄어요']
  };
  var MB = { m1: 'start', m2: 'way', m3: 'detective', m4: 'train', m5: 'chain', m6: 'writer', m7: 'editor', m8: 'master' };
  var SHOP = [['🌱', '새싹', 20], ['🌼', '호박꽃', 25], ['🐝', '꿀벌', 25], ['🥣', '호박죽', 30], ['🐔', '닭', 30], ['🐶', '강아지', 40], ['🎃', '웃는 호박', 40], ['🪜', '사다리', 45], ['🔭', '망원경', 60], ['🏮', '등불', 80], ['🌠', '별똥별', 90], ['🚀', '로켓', 100]];
  var SPOT = [[12, 88], [27, 93], [40, 62], [58, 93], [72, 88], [43, 90], [86, 92], [20, 64], [64, 68], [88, 62], [62, 18], [36, 26]];
  var COVER = { sky: [['night', '별밤'], ['day', '맑은 낮'], ['dusk', '노을'], ['pink', '분홍 아침'], ['snow', '눈 온 날']], hero: [['kid', '새달이'], ['pumpkin', '호박'], ['star', '랑랑별'], ['dog', '흰둥이']], deco: ['⭐', '🌼', '🌿', '🦋', '🌙', '🎵', '💛', '🥣'] };

  function fresh() { return { name: '', no: '', sec: 0, earned: 0, spent: 0, combo: 0, done: {}, ans: {}, text: {}, wrong: [], badges: [], items: [], gems: {}, idea: {}, lock: {}, story: { s1: '', s2: '', s3: '' }, check: {}, cover: { sky: 'night', hero: 'pumpkin', deco: ['⭐'] }, three: [], seen: {}, page: {}, big: false, view: { p: 'start' } }; }
  var S = load(), saveOk = true, drag = null, tickAt = Date.now(), readTimer = null, msg = null, retrySteps = null, lastBanner = '';
  function load() { try { var o = JSON.parse(localStorage.getItem(KEY)); if (o && o.view) return Object.assign(fresh(), o); } catch (e) { /* 새로 시작 */ } return fresh(); }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); saveOk = true; } catch (e) { saveOk = false; } }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function nl(s) { return esc(s).replace(/\n/g, '<br>'); }
  function len(s) { return String(s || '').replace(/\s/g, '').length; }
  function say(t) { live.textContent = ''; setTimeout(function () { live.textContent = t; }, 30); }
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  var orders = {}; // 화면을 다시 그려도 섞인 차례가 바뀌지 않게 한다
  function order(id, n) { if (!orders[id]) { var a = []; for (var i = 0; i < n; i++) a.push(i); orders[id] = shuffle(a); } return orders[id]; }
  function minNow() { return S.sec / 60; }

  /* ── 보상 ── */
  function level(p) { var i = 0; LEVELS.forEach(function (l, k) { if (p >= l[0]) i = k; }); return i; }
  function give(n, id) { // 같은 활동으로 두 번 받지 않는다
    if (id && S.done['$' + id]) return 0;
    if (id) S.done['$' + id] = 1;
    var a = level(S.earned); S.earned += n; var b = level(S.earned);
    if (b > a) toast('⬆️', '레벨 ' + (b + 1) + '! ' + LEVELS[b][1], '새 이름을 얻었어요.');
    return n;
  }
  function badge(k) { if (S.badges.indexOf(k) < 0) { S.badges.push(k); toast(BADGES[k][0], '새 배지: ' + BADGES[k][1], BADGES[k][2]); } }
  function hit() { S.combo++; if (S.combo >= 3) badge('combo3'); if (S.combo >= 6) badge('combo6'); }
  var tq = [];
  function toast(i, t, d) { tq.push([i, t, d]); if (tq.length === 1) nextToast(); }
  function nextToast() {
    if (!tq.length) return; var x = tq[0], e = document.createElement('div'); e.className = 'toast';
    e.innerHTML = '<span class="ti">' + x[0] + '</span><span><b>' + x[1] + '</b><br>' + x[2] + '</span>'; document.body.appendChild(e);
    setTimeout(function () { e.remove(); tq.shift(); nextToast(); }, 2200);
  }

  /* ── 진행 ── */
  function mission(id) { return M.concat(B).filter(function (m) { return m.id === id; })[0]; }
  function steps(m) {
    if (!m.retry) return m.steps;
    if (!retrySteps) retrySteps = S.wrong.map(function (id) { var o = findStep(id); var c = Object.assign({}, o, { id: 'r:' + id, src: id }); delete S.ans[c.id]; delete S.done[c.id]; return c; });
    return retrySteps;
  }
  function findStep(id) { var f = null; M.concat(B).forEach(function (m) { m.steps.forEach(function (s) { if (s.id === id) f = s; }); }); return f; }
  function mDone(m) { return m.retry ? !!S.done.b1 : m.steps.every(function (s) { return S.done[s.id]; }); }
  function isOpen(i) { return i === 0 || mDone(M[i]) || mDone(M[i - 1]) || (C.openAt[M[i].id] && minNow() >= C.openAt[M[i].id]); }
  function coreDone() { return mDone(M[7]); }
  function bonusOpen() { return mDone(M[6]) || coreDone(); }
  function nextMission() { for (var i = 0; i < M.length; i++) if (!mDone(M[i]) && isOpen(i)) { var best = i; for (var k = i + 1; k < M.length; k++) if (!mDone(M[k]) && C.openAt[M[k].id] && minNow() >= C.openAt[M[k].id]) best = k; return best; } return -1; }
  function go(v) { S.view = v; msg = null; save(); render(); window.scrollTo(0, 0); var h = $('h1,h2', main); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } }
  function open(id) {
    var m = mission(id); if (m.retry) retrySteps = null; var st = steps(m), i = 0;
    while (i < st.length - 1 && S.done[st[i].id]) i++; if (mDone(m)) i = 0; go({ p: 'm', m: id, s: i });
  }

  /* ── 위쪽 막대 ── */
  function drawTop() {
    var on = S.view.p !== 'start'; top.hidden = !on; if (!on) return;
    var lv = level(S.earned), m = Math.floor(minNow()), pct = Math.min(100, minNow() / C.classMinutes * 100);
    var a = LEVELS[lv][0], b = LEVELS[lv + 1] ? LEVELS[lv + 1][0] : a, xp = b > a ? (S.earned - a) / (b - a) * 100 : 100;
    var h = '<button class="tbtn" data-go="map">🗺️ 지도</button>' +
      '<div class="lv"><b>Lv.' + (lv + 1) + ' ' + LEVELS[lv][1] + '</b><span class="bar"><i style="width:' + xp + '%"></i></span></div>' +
      '<div class="tm"><span>' + (m >= C.classMinutes ? C.classMinutes + '분이 지났어요' : m + '분 지남 · ' + (C.classMinutes - m) + '분 남음') + '</span><span class="bar time"><i style="width:' + pct + '%"></i></span></div>' +
      '<div class="pb" aria-label="별빛 ' + (S.earned - S.spent) + '개"><i class="dot"></i>' + (S.earned - S.spent) + '</div>' +
      '<button class="tbtn" data-go="hill">🎃 내 호박밭</button><button class="tbtn" data-go="badges">🏅 배지 ' + S.badges.length + '</button>';
    if (top._h !== h) { top.innerHTML = h; top._h = h; }
  }
  function drawBanner() {
    var h = '', v = S.view, t = minNow(), cur = v.p === 'm' ? v.m : '', done6 = mDone(M[5]);
    function b(txt, id, lab) { return '<p>' + txt + '</p><button class="btn small" data-open="' + id + '">' + lab + '</button>'; }
    if (v.p !== 'start' && v.p !== 'report') {
      if (coreDone() && t >= C.classMinutes - 2) h = '<p>⏰ 수업이 끝나 가요. 하던 것을 마치고 내 책을 봐요.</p><button class="btn small" data-go="report">내 책 보기</button>';
      else if (!coreDone() && t >= C.openAt.m8 && cur !== 'm8') h = b('⏰ 마무리할 시간이에요. 쓰던 글은 저장했어요.', 'm8', '마무리하기');
      else if (!done6 && t >= C.openAt.m6 && t < C.openAt.m8 && ['m6', 'm7', 'm8'].indexOf(cur) < 0) h = b('⏰ 이제 뒷이야기를 쓸 시간이에요. 하던 활동은 나중에 해도 돼요.', 'm6', '쓰러 가기');
    }
    if (!saveOk && v.p !== 'start') h += '<p>⚠️ 이 기기에는 글이 저장되지 않아요. 끝날 때까지 이 창을 닫지 말아요.</p>';
    if (h !== lastBanner) { banner.innerHTML = h; lastBanner = h; }
  }
  setInterval(function () { // 닫아 둔 시간은 세지 않는다
    var n = Date.now(), d = (n - tickAt) / 1000; tickAt = n;
    if (S.view.p === 'start') return;
    var wasOpen = M.map(function (_, i) { return isOpen(i); }).join();
    S.sec += Math.min(d, 90); save(); drawTop(); drawBanner();
    if (S.view.p === 'map' && wasOpen !== M.map(function (_, i) { return isOpen(i); }).join()) render();
  }, 1000);

  /* ── 화면 ── */
  function render() {
    if (drag) { drag.destroy(); drag = null; } clearInterval(readTimer);
    drawTop(); drawBanner(); document.body.dataset.p = S.view.p;
    ({ start: vStart, map: vMap, m: vMission, hill: vHill, badges: vBadges, report: vReport })[S.view.p]();
  }
  function vStart() {
    var has = !!S.name;
    main.innerHTML = '<section class="start"><div class="hero">' + ART.scene('claw') + '</div><div class="sbox"><p class="unit">국어 4-2 · 6단원 · 272~280쪽</p><h1>랑랑별<br>호박씨의 비밀</h1>' +
      '<p class="lead">때때롱이 준 호박씨를 심으면 어떤 일이 생길까요?<br>호박씨 8개를 모으고, 뒷이야기 책을 완성해요.</p>' +
      (has ? '<div class="cont"><p><b>' + esc(S.no) + '번 ' + esc(S.name) + '</b> 작가가 하던 이야기가 있어요.</p><button class="btn big" id="cont">이어서 하기</button><button class="btn ghost" data-reset>처음부터 다시</button></div>' :
        '<form id="sf"><label>번호<input id="no" inputmode="numeric" maxlength="3" autocomplete="off" placeholder="예) 7"></label><label class="grow">이름<input id="nm" maxlength="10" autocomplete="off" placeholder="예) 김한글"></label><button class="btn big">시작하기</button><p id="serr" class="err" role="alert"></p></form>') +
      '<ol class="how"><li>' + (window.APP_STORY ? '이야기는 <b>화면에서</b> 읽어요.' : '<b>교과서</b>를 준비해요.') + '</li><li>혼자, 조용히 해요.</li><li>막히면 <b>힌트</b>를 읽고 다시 해요.</li></ol></div></section>';
    if (has) $('#cont').onclick = function () { go({ p: 'map' }); };
    else $('#sf').onsubmit = function (e) {
      e.preventDefault(); var n = $('#no').value.trim(), m = $('#nm').value.trim();
      if (!n || !m) { $('#serr').textContent = (!n ? '번호' : '이름') + ' 칸이 비어 있어요. 채우고 시작해요.'; $(!n ? '#no' : '#nm').focus(); return; }
      S.no = n; S.name = m; tickAt = Date.now(); go({ p: 'map' });
    };
  }
  var POS = [[11, 74], [28, 56], [45, 76], [62, 56], [84, 72], [82, 30], [58, 22], [30, 20]];
  function vMap() {
    var n = nextMission(), all = coreDone(), P = POS.map(function (p) { return [p[0] * 12, p[1] * 5.2]; });
    var segs = [[[20, 505], P[0]]].concat(P.slice(1).map(function (p, i) { return [P[i], p]; })).map(function (s, i) { // 미션 하나를 끝낼 때마다 넝쿨 한 마디가 자란다
      var a = s[0], b = s[1], q = ((a[0] + b[0]) / 2 + (i === 5 ? 90 : 0)) + ' ' + ((a[1] + b[1]) / 2 + (i === 5 ? 0 : i % 2 ? 46 : -46)), p = 'M' + a + ' Q' + q + ' ' + b, on = i === 0 || mDone(M[i - 1]);
      return on ? '<path d="' + p + '" stroke="#2f7a3c" stroke-width="16"/><path d="' + p + '" stroke="#7cc25a" stroke-width="6"/>' : '<path d="' + p + '" stroke="#fff8" stroke-width="5" stroke-dasharray="2 16"/>';
    }).join('');
    var g = M.filter(mDone).length;
    main.innerHTML = '<section class="page"><div class="mhead"><div><h1>' + (all ? (g === M.length ? '호박씨를 모두 모았어요!' : '내 책을 완성했어요!') : g ? '호박씨 ' + g + '개를 모았어요' : esc(S.name) + ' 작가, 출발해요!') + '</h1><p>' +
      (all ? (minNow() < C.classMinutes - 2 ? '아직 ' + Math.ceil(C.classMinutes - minNow()) + '분이 남았어요. 아래 보너스 탑에서 계속해요.' : '내 책을 보고 조용히 마무리해요.') : '반짝이는 호박씨를 눌러 다음 미션을 해요.') + '</p></div>' +
      (n >= 0 ? '<button class="btn big" data-open="' + M[n].id + '">' + (n + 1) + '번 미션 하기</button>' : '<button class="btn big" data-go="report">내 책 보기</button>') + '</div>' +
      '<div class="map"><svg class="mapbg" viewBox="0 0 1200 520" preserveAspectRatio="none" aria-hidden="true"><defs><linearGradient id="msky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#26305c"/><stop offset=".55" stop-color="#5a66a8"/><stop offset="1" stop-color="#d9a78f"/></linearGradient></defs><rect width="1200" height="520" fill="url(#msky)"/><g fill="#fff6cf">' + [[60, 190], [210, 150], [480, 40], [560, 190], [830, 40], [880, 190], [1120, 60], [1150, 210], [700, 260], [250, 40], [420, 210]].map(function (c, i) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + (2 + i % 3) + '"/>'; }).join('') + '</g>' + ART.star(118, 92, 1.1) + '<path d="M0 470q300-60 640-20t560-20v90H0z" fill="#4d8a52"/><path d="M0 500q300-40 640-10t560-10v40H0z" fill="#3a7344"/><g fill="none" stroke-linecap="round">' + segs + '</g></svg>' +
      M.map(function (m, i) {
        var dn = mDone(m), op = isOpen(i);
        return '<button class="node ' + (dn ? 'done' : op ? 'open' : 'lock') + (i === n ? ' now' : '') + '" style="left:' + POS[i][0] + '%;top:' + POS[i][1] + '%" ' + (op ? 'data-open="' + m.id + '"' : 'data-locked="' + i + '"') + ' aria-label="' + (i + 1) + '번 ' + m.name + (dn ? ', 끝냈어요' : op ? ', 할 수 있어요' : ', 아직 잠겨 있어요') + '">' +
          ART.gem(m.color, op) + '<b>' + (i + 1) + '. ' + m.name + '</b><small>' + (dn ? '✓ 끝냈어요' : op ? '약 ' + C.minutes[m.id] + '분' : '🔒 잠김') + '</small></button>';
      }).join('') + '</div>' +
      '<h2 class="tower-h">🗼 보너스 탑</h2><p class="sub">' + (bonusOpen() ? '하고 싶은 것부터 골라요. 수업이 끝날 때까지 계속할 수 있어요.' : '7번 미션까지 끝내면 열려요.') + '</p><div class="tower">' +
      B.map(function (b) { var none = b.retry && !S.wrong.length, dn = mDone(b); return '<button class="bcard" ' + (bonusOpen() && !none ? 'data-open="' + b.id + '"' : 'disabled') + '><span>' + b.icon + '</span><b>' + b.name + (dn && b.id !== 'b8' ? ' ✓' : '') + '</b><small>' + (none ? '다시 풀 문제가 없어요.' : b.goal) + '</small></button>'; }).join('') + '</div></section>';
  }

  function vMission() {
    var v = S.view, m = mission(v.m), st = steps(m); if (!st.length) return go({ p: 'map' }); if (v.s >= st.length) v.s = 0;
    var s = st[v.s], bonus = B.indexOf(m) >= 0, dn = !!S.done[s.id], last = v.s === st.length - 1;
    var r = R[s.type](s, dn);
    main.innerHTML = '<section class="page mission"><div class="crumb"><span class="mname" style="--c:' + (m.color || '#3f8a5a') + '">' + (bonus ? m.icon + ' ' : (M.indexOf(m) + 1) + '. ') + m.name + '</span>' + (s.type !== 'read' && scenesRead().length ? '<button class="btn ghost" id="sb">📖 이야기 다시 보기</button>' : '') + '<ol class="dots">' +
      st.map(function (x, i) { var ok = S.done[x.id] || i <= v.s || (i && S.done[st[i - 1].id]); return '<li><button data-step="' + i + '" ' + (ok ? '' : 'disabled') + ' class="' + (S.done[x.id] ? 'd ' : '') + (i === v.s ? 'c' : '') + '" aria-label="' + (i + 1) + '번째 활동' + (S.done[x.id] ? ', 끝냈어요' : '') + '">' + (S.done[x.id] ? '✓' : i + 1) + '</button></li>'; }).join('') + '</ol></div>' +
      '<div class="card ' + (r.art ? 'two' : '') + ' t-' + s.type + '">' + (r.art ? '<div class="side">' + r.art + '</div>' : '') + '<div class="work"><h2>' + s.title + '</h2>' + (s.guide ? '<p class="guide">' + s.guide + '</p>' : '') + r.html + '<div id="fb">' + (msg ? fb(msg) : '') + '</div></div></div>' +
      '<div class="foot"><span id="why">' + (dn ? '' : r.need || '') + '</span><button class="btn big" id="next" ' + (dn ? '' : 'disabled') + '>' + (last ? (S.done['$fin' + m.id] ? '지도로 가기' : '미션 끝내기') : '다음') + '</button></div></section>';
    $('#next').onclick = function () { if (last) finish(m); else go({ p: 'm', m: m.id, s: v.s + 1 }); };
    if ($('#sb')) $('#sb').onclick = openStory;
    if (r.bind) r.bind(main);
  }
  function fb(x) { return '<div class="fb ' + x[0] + '"><b>' + (x[0] === 'ok' ? '○ ' : x[0] === 'no' ? '△ ' : '💡 ') + x[1] + '</b>' + (x[2] ? '<span>' + x[2] + '</span>' : '') + '</div>'; }
  function tell(k, a, b) { msg = [k, a, b]; say(a + ' ' + (b || '')); }
  function complete(s, pts) { S.done[s.id] = 1; give(pts, s.id); save(); }
  function redraw(focusNext) { var y = window.scrollY; render(); window.scrollTo(0, y); if (focusNext) { var n = $('#next'); if (n && !n.disabled) { n.focus({ preventScroll: true }); n.scrollIntoView({ block: 'nearest' }); } var f = $('.fb'); if (f) f.scrollIntoView({ block: 'nearest' }); } }

  function finish(m) {
    var key = '$fin' + m.id; if (S.done[key]) return go({ p: 'map' });
    if (!mDone(m) && !m.retry) { // 시간 때문에 건너뛴 활동이 있으면 그곳으로
      for (var i = 0; i < m.steps.length; i++) if (!S.done[m.steps[i].id]) return go({ p: 'm', m: m.id, s: i });
    }
    S.done[key] = 1; if (m.retry) { S.done.b1 = 1; badge('again'); }
    if (MB[m.id] && m.id !== 'm8') badge(MB[m.id]);
    if (m.id === 'm8' && M.every(mDone)) badge('master');
    if (m.id === 'm6' && storyLen() >= C.longStory) badge('long');
    if (B.filter(function (b) { return S.done['$fin' + b.id]; }).length >= 3) badge('bonus3');
    var isM = M.indexOf(m) >= 0, prize = shuffle([10, 15, 25]); save();
    overlay.hidden = false;
    overlay.innerHTML = '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="mt">' + confetti() + (isM ? '<div class="biggem">' + ART.gem(m.color, true) + '</div>' : '<div class="biggem emo">' + m.icon + '</div>') +
      '<h2 id="mt" tabindex="-1">' + (isM ? m.gem + '를 얻었어요!' : m.name + ' 성공!') + '</h2><p id="pt">선물 주머니를 하나만 골라요.</p><div class="bags">' + prize.map(function (_, i) { return '<button data-bag="' + i + '" aria-label="' + (i + 1) + '번 주머니">🎁</button>'; }).join('') + '</div><button class="btn big" id="mnext" hidden>' + (m.id === 'm8' ? '내 책 보기' : '지도로 가기') + '</button></div>';
    $('#mt').focus();
    $$('[data-bag]', overlay).forEach(function (b) {
      b.onclick = function () {
        var k = +b.dataset.bag; give(prize[k], 'bag' + m.id); save(); drawTop();
        $$('[data-bag]', overlay).forEach(function (x, i) { x.disabled = true; x.innerHTML = '<span class="pz">+' + prize[i] + '</span>'; x.classList.toggle('sel', i === k); });
        $('#pt').textContent = '별빛 ' + prize[k] + '개를 받았어요!'; say('별빛 ' + prize[k] + '개를 받았어요!'); $('#mnext').hidden = false; $('#mnext').focus();
      };
    });
    $('#mnext').onclick = function () { closeO(); go({ p: m.id === 'm8' ? 'report' : 'map' }); };
  }
  function closeO() { overlay.hidden = true; overlay.innerHTML = ''; }
  function confetti() { var s = '', c = ['#d9412e', '#f0bd2d', '#3f8a5a', '#2f86b5', '#b0437e']; for (var i = 0; i < 26; i++) s += '<i style="left:' + (i * 37 % 100) + '%;background:' + c[i % 5] + ';animation-delay:' + (i % 7 * .09) + 's"></i>'; return '<div class="conf" aria-hidden="true">' + s + '</div>'; }

  /* ── 활동 종류 ── */
  var R = {};
  var STORY = window.APP_STORY;
  function pagesOf(s) { // 원문이 있으면 원문을, 없으면 줄거리를 두 문단씩 보여 준다
    if (STORY && STORY.scenes[s.id]) return STORY.scenes[s.id];
    if (s.page) return [{ p: s.text }];
    var o = []; for (var i = 0; i < s.text.length; i += 2) o.push({ p: s.text.slice(i, i + 2) }); return o;
  }
  function para(t, words) { var h = esc(t); (words || []).forEach(function (w) { h = h.replace(esc(w[0]), '<mark>' + esc(w[0]) + '</mark>'); }); return '<p>' + h + '</p>'; }
  function scenesRead() { return M[0].steps.filter(function (s) { return s.type === 'read' && S.done[s.id] && STORY && STORY.scenes[s.id]; }); }
  function openStory() {
    var back = document.activeElement;
    overlay.hidden = false;
    overlay.innerHTML = '<div class="modal reader" role="dialog" aria-modal="true" aria-label="이야기 다시 보기"><div class="rh"><h2>' + STORY.title + '</h2><button class="btn" id="rx">닫기</button></div><div class="rbody story" tabindex="0">' + scenesRead().map(function (s) { return '<h3>' + s.title + '</h3>' + STORY.scenes[s.id].map(function (p) { return p.p.map(function (t) { return para(t); }).join(''); }).join(''); }).join('') + '<p class="src">' + STORY.by + ' · ' + STORY.source + '</p></div></div>';
    function shut() { overlay.onkeydown = null; closeO(); if (back && back.isConnected) back.focus({ preventScroll: true }); }
    $('#rx').onclick = shut; overlay.onkeydown = function (e) { if (e.key === 'Escape') shut(); }; $('#rx').focus();
  }
  R.read = function (s, dn) {
    var full = !!(STORY && STORY.scenes[s.id]), P = pagesOf(s), n = P.length, i = Math.min(S.page[s.id] || 0, n - 1), pg = P[i], last = i === n - 1, seen = dn || i < (S.seen[s.id] || 0);
    return {
      art: ART.scene(s.art) + (pg.words ? '<div class="note words"><b>📘 낱말 도움</b>' + pg.words.map(function (w) { return '<p><mark>' + w[0] + '</mark> ' + w[1] + '</p>'; }).join('') + '</div>' : ''),
      need: '끝까지 읽으면 다음으로 갈 수 있어요.',
      html: (pg.h ? '<h3>' + pg.h + '</h3>' : '') + (s.page && !full ? '<div class="task"><b>① 교과서 ' + s.page + '을 마음속으로 읽어요.</b><b>② 아래 줄거리로 내용을 떠올려요.</b></div>' : '<p class="tipline">마음속으로 천천히 읽어요.' + (pg.words ? ' 색칠한 낱말은 뜻이 나와 있어요.' : '') + '</p>') +
        '<div class="story page-t ' + (S.big ? 'big' : '') + '" id="pt0">' + pg.p.map(function (t) { return para(t, pg.words); }).join('') + '</div>' +
        '<div class="row pager">' + (i ? '<button class="btn ghost" id="rb">이전 쪽</button>' : '') + '<b>' + (i + 1) + ' / ' + n + '쪽</b>' + (dn && last ? '' : '<button class="btn" id="rd"></button>') + '<button class="btn ghost" id="rz" aria-pressed="' + !!S.big + '">' + (S.big ? '글자 작게' : '글자 크게') + '</button></div>' +
        (full ? '<p class="src">' + STORY.title + ' · ' + STORY.by + ' · ' + STORY.source + ' ' + s.page + '</p>' : ''),
      bind: function () {
        function turn(k) { S.page[s.id] = k; msg = null; save(); render(); var c = $('.card'); if (c.getBoundingClientRect().top < 0) c.scrollIntoView(); say((k + 1) + '쪽'); }
        $('#rz').onclick = function () { S.big = !S.big; save(); $('#pt0').classList.toggle('big', S.big); this.textContent = S.big ? '글자 작게' : '글자 크게'; this.setAttribute('aria-pressed', S.big); };
        if (i) $('#rb').onclick = function () { turn(i - 1); };
        var b = $('#rd'); if (!b) return; var left = seen ? 0 : C.readSeconds;
        function t() { b.disabled = left > 0; b.textContent = left > 0 ? '천천히 읽어요 (' + left + '초)' : last ? '다 읽었어요' : '다음 쪽'; if (left-- <= 0) clearInterval(readTimer); }
        t(); readTimer = setInterval(t, 1000);
        b.onclick = function () {
          S.seen[s.id] = Math.max(S.seen[s.id] || 0, i + 1);
          if (!last) return turn(i + 1);
          complete(s, 5); tell('ok', '잘 읽었어요. 별빛 5개를 얻었어요.', '“다음”을 눌러요.'); redraw(true);
        };
      }
    };
  };
  R.poll = function (s, dn) {
    var a = S.ans[s.id];
    return { art: ART.scene(s.art), need: '하나를 고르면 다음으로 갈 수 있어요.', html: '<p class="q">' + s.q + '</p><div class="opts">' + s.options.map(function (o, i) { return '<button data-o="' + i + '" class="opt ' + (a === i ? 'good' : '') + '">' + o + '</button>'; }).join('') + '</div>',
      bind: function () { $$('[data-o]').forEach(function (b) { b.onclick = function () { S.ans[s.id] = +b.dataset.o; complete(s, 5); tell('ok', '내 상상을 골랐어요.', s.after); redraw(true); }; }); } };
  };
  R.choice = function (s, dn) {
    var a = S.ans[s.id] || { miss: [] };
    return {
      art: ART.scene(s.art), need: '맞는 답을 찾으면 다음으로 갈 수 있어요.',
      html: '<p class="q">' + s.q + '</p><div class="opts">' + order(s.id, s.options.length).map(function (i) {
        var bad = a.miss.indexOf(i) >= 0, ok = dn && i === s.answer;
        return '<button data-o="' + i + '" class="opt ' + (ok ? 'good' : bad ? 'bad' : '') + '" ' + (dn || bad ? 'disabled' : '') + '>' + (ok ? '○ ' : bad ? '✕ ' : '') + s.options[i] + '</button>';
      }).join('') + '</div>' + (dn && !msg ? fb(['ok', '까닭', s.why]) : ''),
      bind: function () {
        $$('[data-o]').forEach(function (b) {
          b.onclick = function () {
            var i = +b.dataset.o; S.ans[s.id] = a;
            if (i === s.answer) {
              if (!a.miss.length) hit(); else S.combo = 0;
              var p = a.miss.length ? 5 : 10; complete(s, p); if (s.src) S.wrong = S.wrong.filter(function (x) { return x !== s.src; });
              tell('ok', '맞아요! 별빛 ' + p + '개를 얻었어요.' + (S.combo > 1 ? ' ⚡' + S.combo + '번 이어서 맞혔어요.' : ''), s.why); save(); return redraw(true);
            }
            a.miss.push(i); S.combo = 0; if (!s.src && S.wrong.indexOf(s.id) < 0) S.wrong.push(s.id);
            if (a.miss.length < 2) tell('no', '다시 생각해 봐요.', s.hint);
            else { complete(s, 2); tell('hint', '정답은 ‘' + s.options[s.answer] + '’예요.', s.why); }
            save(); redraw(a.miss.length >= 2);
          };
        });
      }
    };
  };
  R.claw = function (s, dn) {
    var a = S.ans[s.id] || (S.ans[s.id] = { r: 0, miss: 0, bad: [], slip: 0 }), n = s.rounds.length, r = s.rounds[a.r];
    var got = s.rounds.slice(0, a.r), left = order(s.id, n).filter(function (i) { return i >= a.r; });
    return {
      need: '낱말 호박 ' + (n - a.r) + '개를 더 따면 다음으로 갈 수 있어요.',
      html: (r ? '<p class="q clawq">🔎 ' + r.q + '</p><div class="clawb"><div class="arm" aria-hidden="true"><i></i>' + ART.claw() + '</div><div class="pks">' + left.map(function (i) { var bad = a.bad.indexOf(i) >= 0; return '<button class="pk" data-pk="' + i + '" ' + (bad ? 'disabled' : '') + '>' + ART.pumpkin() + '<b>' + (bad ? '✕ ' : '') + s.rounds[i].a + '</b></button>'; }).join('') + '</div></div>' : '') +
        (got.length ? '<div class="note got"><b>🧺 딴 호박 ' + got.length + ' / ' + n + '</b>' + got.map(function (x) { return '<p><mark>' + x.a + '</mark> ' + x.q + '</p>'; }).join('') + '</div>' : ''),
      bind: function () {
        var busy = false;
        function grab(then) { // 집게가 정답 호박으로 가서 들어 올린다
          busy = true; var box = $('.clawb'), arm = $('.arm'), b = $('[data-pk="' + a.r + '"]'), A = box.getBoundingClientRect(), Q = b.getBoundingClientRect();
          if (window.matchMedia('(prefers-reduced-motion:reduce)').matches) return then();
          arm.style.transform = 'translate(' + (Q.left - A.left + Q.width / 2) + 'px,-30px)';
          var here = S.view.m + S.view.s, ok = function (f, t) { setTimeout(function () { if (box.isConnected) f(); else if (S.view.p === 'm' && S.view.m + S.view.s === here) busy = false; }, t); };
          ok(function () { arm.style.transform = 'translate(' + (Q.left - A.left + Q.width / 2) + 'px,' + (Q.top - A.top + 10) + 'px)'; }, 380);
          ok(function () { arm.style.transform = 'translate(' + (Q.left - A.left + Q.width / 2) + 'px,-90px)'; b.classList.add('up'); }, 800);
          ok(then, 1250);
        }
        $$('[data-pk]').forEach(function (b) {
          b.onclick = function () {
            if (busy) return; var i = +b.dataset.pk, hitIt = i === a.r;
            if (!hitIt) { a.miss++; a.slip++; a.bad.push(i); S.combo = 0; }
            if (!hitIt && a.miss < 2) { tell('no', '다시 생각해 봐요.', r.hint); save(); return redraw(); }
            grab(function () {
              var p = a.miss ? 2 : 5; give(p, s.id + '#' + a.r);
              if (hitIt && !a.miss) hit();
              tell(hitIt ? 'ok' : 'hint', hitIt ? '‘' + r.a + '’ 호박을 땄어요! 별빛 ' + p + '개를 얻었어요.' : '알맞은 말은 ‘' + r.a + '’예요. 집게가 대신 따 주었어요.', r.why);
              a.r++; a.miss = 0; a.bad = [];
              if (a.r === n) { complete(s, 10); if (!a.slip) badge('claw'); }
              save(); redraw(a.r === n);
              if (a.r < n) { var f = $('.pk'); if (f) f.focus({ preventScroll: true }); }
            });
          };
        });
      }
    };
  };
  R.sort = function (s, dn) {
    var a = S.ans[s.id] || (S.ans[s.id] = { put: {}, miss: {} }), left = s.cards.length - Object.keys(a.put).length;
    function card(i, fixed) { return fixed ? '<div class="chipc fixed">✓ ' + s.cards[i].t + '</div>' : '<div class="chipc" data-c="' + i + '">' + s.cards[i].t + '</div>'; }
    return {
      need: '카드 ' + left + '장을 더 붙이면 다음으로 갈 수 있어요.',
      html: '<p class="tipline">카드를 끌어다 놓아요. 카드를 누르고 빈칸을 눌러도 돼요.</p><div class="sortw ' + (s.one ? 'one' : 'many') + '"><div class="zones">' + s.zones.map(function (z) {
        var inn = Object.keys(a.put).filter(function (i) { return a.put[i] === z.id; });
        return '<div class="zone" data-z="' + z.id + '" aria-label="' + esc(z.label) + ' 칸"><div class="zl">' + nl(z.label) + '</div><div class="zd">' + inn.map(function (i) { return card(i, true); }).join('') + (s.one && !inn.length ? '<span class="ph">여기에 붙여요</span>' : '') + '</div></div>';
      }).join('') + '</div>' + (left ? '<div class="tray"><b>카드 ' + left + '장</b>' + order(s.id, s.cards.length).filter(function (i) { return !(i in a.put); }).map(function (i) { return card(i); }).join('') + '</div>' : '') + '</div>',
      bind: function () {
        if (dn) return;
        drag = PointerDrag.attach({
          root: $('.sortw'), itemSelector: '[data-c]', zoneSelector: '.zone',
          canDrop: function (it, z) { return !(s.one && $('.fixed', z)); },
          onDrop: function (it, z) {
            var i = +it.dataset.c, c = s.cards[i], ok = z.dataset.z === c.z;
            if (!ok) { a.miss[i] = (a.miss[i] || 0) + 1; S.combo = 0; }
            if (ok || a.miss[i] >= 2) {
              a.put[i] = c.z; give(a.miss[i] ? 1 : 3, s.id + '#' + i);
              if (ok) { if (!a.miss[i]) hit(); tell('ok', '잘 붙였어요!', c.why); } else tell('hint', '이 카드는 알맞은 칸에 붙여 두었어요.', c.why);
              if (Object.keys(a.put).length === s.cards.length) { complete(s, 5); tell(msg[0], msg[1] + ' 모두 붙였어요.', msg[2]); }
            } else tell('no', '다시 생각해 봐요.', c.hint);
            save(); redraw(!!S.done[s.id]);
          }
        });
      }
    };
  };
  R.order = function (s, dn) {
    var n = s.items.length, a = S.ans[s.id] || (S.ans[s.id] = { slot: {}, tries: 0 }), used = Object.keys(a.slot).map(function (k) { return a.slot[k]; });
    function slot(i) { var c = a.slot[i], has = c != null; return '<div class="zone slot" data-z="' + i + '" aria-label="' + (i + 1) + '번 칸"><span class="num">' + (i + 1) + '</span>' + (has ? '<div class="chipc ' + (dn ? 'fixed' : '') + '" ' + (dn ? '' : 'data-c="' + c + '"') + '>' + s.items[c] + '</div>' : '<span class="ph">여기에 놓아요</span>') + '</div>'; }
    return {
      need: '카드 6장을 모두 놓고 “차례 확인하기”를 눌러요.',
      html: '<p class="tipline">카드를 끌어다 놓아요. 잘못 놓은 카드는 다른 칸으로 옮겨도 돼요.</p><div class="sortw ord"><div class="zones">' + s.items.map(function (_, i) { return slot(i); }).join('') + '</div>' + (dn ? '' : '<div class="tray zone" data-z="tray"><b>카드 보관함</b>' + order(s.id, n).filter(function (i) { return used.indexOf(i) < 0; }).map(function (i) { return '<div class="chipc" data-c="' + i + '">' + s.items[i] + '</div>'; }).join('') + (used.length === n ? '<button class="btn" id="chk">차례 확인하기</button>' : '') + '</div>') + '</div>',
      bind: function () {
        if (dn) return;
        drag = PointerDrag.attach({
          root: $('.sortw'), itemSelector: '[data-c]', zoneSelector: '.zone', canDrop: function (it, z) { return z.dataset.z === 'tray' || !$('[data-c]', z); },
          onDrop: function (it, z) { var c = +it.dataset.c; Object.keys(a.slot).forEach(function (k) { if (a.slot[k] === c) delete a.slot[k]; }); if (z.dataset.z !== 'tray') a.slot[z.dataset.z] = c; msg = null; save(); redraw(); }
        });
        var b = $('#chk'); if (b) b.onclick = function () {
          var bad = []; for (var i = 0; i < n; i++) if (a.slot[i] !== i) bad.push(i);
          if (!bad.length) { if (!a.tries) hit(); var p = a.tries ? 15 : 25; complete(s, p); tell('ok', '차례가 딱 맞아요! 별빛 ' + p + '개를 얻었어요.', s.why); return redraw(true); }
          a.tries++; S.combo = 0;
          if (a.tries >= 3) { for (i = 0; i < n; i++) a.slot[i] = i; complete(s, 8); tell('hint', '알맞은 차례로 놓아 두었어요. 1번부터 읽어 봐요.', s.why); return redraw(true); }
          bad.forEach(function (k) { delete a.slot[k]; }); tell('no', '카드 ' + bad.length + '장의 차례를 다시 생각해 봐요.', a.tries > 1 ? s.hint2 : s.hint); save(); redraw();
        };
      }
    };
  };
  function judge(t, min) {
    var n = len(t), x = String(t).replace(/\s/g, '');
    if (!n) return '비어 있어요. 도움 말을 눌러 시작해 봐요.';
    if (n < min) return (min - n) + '글자를 더 써요.';
    if (/(.)\1{4,}/.test(x) || /(.{2,10})\1{3,}/.test(x) || (x.match(/[ㄱ-ㅎㅏ-ㅣ]/g) || []).length > n * .2 || new Set(x).size < Math.min(10, min * .5)) return '뜻이 통하는 문장으로 써 봐요.';
    return '';
  }
  function chips(list, id) { return '<div class="chips" aria-label="도움 말">' + list.map(function (c) { return '<button type="button" data-ins="' + esc(c) + '" data-for="' + id + '">' + esc(c.trim()) + '</button>'; }).join('') + '</div>'; }
  function insert(el, t) { var a = el.selectionStart, b = el.selectionEnd, v = el.value; if (a && !/\s|“/.test(v[a - 1]) && t !== '”') t = ' ' + t; if (el.maxLength > 0 && v.length + t.length > el.maxLength) return; el.value = v.slice(0, a) + t + v.slice(b); el.focus(); el.selectionStart = el.selectionEnd = a + t.length; el.dispatchEvent(new Event('input')); }
  function bindChips() { $$('[data-ins]').forEach(function (b) { b.onclick = function () { insert($('#' + b.dataset.for), b.dataset.ins); }; }); $$('textarea,input', main).forEach(function (t) { t.addEventListener('focus', function () { setTimeout(function () { t.scrollIntoView({ block: 'nearest' }); }, 250); }); }); }
  function ideaBox() { var i = S.idea; if (!i.who) return ''; return '<div class="note"><b>🎴 내가 뽑은 상상 카드</b><ul><li>' + i.who + '</li><li>' + i.when + '</li><li>' + i.how + '</li></ul></div>'; }
  R.write = function (s, dn) {
    var side = s.art ? ART.scene(s.art) : s.recall ? '<div class="note story">' + findStep(s.recall).text.map(function (t) { return '<p>' + t + '</p>'; }).join('') + '</div>' : s.idea ? ideaBox() + ART.scene('giant') : s.book ? '<div class="note story"><b>내가 쓴 뒷이야기</b>' + storyHtml() + '</div>' : '';
    return {
      art: side, need: '칸을 채우고 “다 썼어요”를 눌러요.',
      html: (s.given ? '<p class="given">' + s.given + '</p>' : '') + s.fields.map(function (f) {
        var id = 'f-' + f.k, v = esc(S.text[s.id + '.' + f.k]);
        return '<div class="field"><label for="' + id + '">' + f.label + '</label>' + (f.max ? '<input id="' + id + '" maxlength="' + f.max + '" value="' + v + '" placeholder="' + f.ph + '" autocomplete="off">' : '<textarea id="' + id + '" maxlength="1500" rows="' + (f.rows || 2) + '" placeholder="' + f.ph + '">' + v + '</textarea>') + '<div class="under">' + chips(f.chips || [], id) + '<span class="cnt" id="n-' + f.k + '"></span></div></div>';
      }).join('') + (s.example ? '<details><summary>막힐 때 예시 보기</summary><p>' + s.example + '</p></details>' : '') + '<button class="btn" id="wd">' + (dn ? '고쳐 썼어요' : '다 썼어요') + '</button>',
      bind: function () {
        bindChips();
        s.fields.forEach(function (f) { var el = $('#f-' + f.k); function u() { S.text[s.id + '.' + f.k] = el.value; var n = len(el.value); $('#n-' + f.k).textContent = n >= f.min ? '✓ ' + n + '글자' : n + ' / ' + f.min + '글자'; save(); } el.addEventListener('input', u); u(); });
        $('#wd').onclick = function () {
          for (var i = 0; i < s.fields.length; i++) { var f = s.fields[i], e = judge(S.text[s.id + '.' + f.k], f.min); if (e) { tell('no', '‘' + f.label + '’ 칸을 살펴봐요.', e); $('#fb').innerHTML = fb(msg); $('#f-' + f.k).focus(); return; } }
          var first = !dn, p = s.fields.length * 8 + (s.fields[0].min >= 80 ? 30 : 0); complete(s, p); tell('ok', first ? '잘 썼어요! 별빛 ' + p + '개를 얻었어요.' : '고친 글을 저장했어요.', '소리 없이 한 번 더 읽어 봐요.'); redraw(true);
        };
      }
    };
  };
  R.idea = function (s, dn) {
    var K = ['who', 'when', 'how'], n = S.idea.n || 0, has = !!S.idea.who;
    return {
      need: '카드를 뽑고 “이걸로 할래요”를 눌러요.',
      html: '<div class="slots">' + K.map(function (k) { return '<div class="sl ' + (S.lock[k] ? 'lk' : '') + '"><b>' + D.ideas[k].label + '</b><div class="face">' + (S.idea[k] || '?') + '</div><button class="btn ghost small" data-lk="' + k + '" ' + (has ? '' : 'disabled') + ' aria-pressed="' + !!S.lock[k] + '">' + (S.lock[k] ? '🔒 잠갔어요' : '🔓 잠그기') + '</button></div>'; }).join('') + '</div><div class="row"><button class="btn" id="spin">' + (has ? '다시 뽑기' : '카드 뽑기') + '</button>' + (has ? '<button class="btn" id="keep">이걸로 할래요</button>' : '') + '</div><p class="tipline">카드와 다르게 상상해도 좋아요. 카드는 생각을 돕는 씨앗이에요.</p>',
      bind: function () {
        $$('[data-lk]').forEach(function (b) { b.onclick = function () { S.lock[b.dataset.lk] = !S.lock[b.dataset.lk]; save(); redraw(); }; });
        $('#spin').onclick = function () { K.forEach(function (k) { if (S.lock[k] && S.idea[k]) return; var l = D.ideas[k].list.filter(function (x) { return x !== S.idea[k]; }); S.idea[k] = l[Math.floor(Math.random() * l.length)]; }); S.idea.n = n + 1; msg = n >= 5 ? ['hint', '벌써 여러 번 뽑았어요.', '마음에 드는 카드로 이야기를 떠올려 봐요.'] : null; save(); redraw(); $$('.face').forEach(function (f) { f.classList.add('flip'); }); say(K.map(function (k) { return S.idea[k]; }).join(', ')); };
        var k = $('#keep'); if (k) k.onclick = function () { complete(s, 5); tell('ok', '이야기 씨앗을 골랐어요!', '이 카드로 다음 칸을 채워 봐요.'); redraw(true); };
      }
    };
  };
  function storyLen() { return len(S.story.s1 + S.story.s2 + S.story.s3); }
  function storyHtml() { return ['s1', 's2', 's3'].map(function (k) { return S.story[k].trim() ? '<p>' + nl(S.story[k].trim()) + '</p>' : ''; }).join('') || '<p>아직 쓴 글이 없어요.</p>'; }
  R.story = function (s, dn) {
    var ask = S.ans[s.id] || 0, T = function (k) { return S.text['m5-w1.' + k]; }, plan = { s1: ['c2'], s2: ['c3', 'c4'], s3: ['c5'] }[s.part].map(T).filter(Boolean), prev = { s2: 's1', s3: 's2' }[s.part], min = C.storyMinPerPart;
    return {
      art: '<div class="note"><b>📝 내 계획</b>' + (plan.length ? plan.map(function (p) { return '<p>' + esc(p) + '</p>'; }).join('') : '<p>계획이 없어도 괜찮아요. 아래 질문에 답하며 써 봐요.</p>') + '</div>' + (prev && S.story[prev] ? '<div class="note story"><b>바로 앞에 쓴 글</b><p>' + nl(S.story[prev]) + '</p></div>' : ART.scene('plant')) + '<div class="note ask"><b>💬 막힐 때 질문 카드</b><p id="askt">' + s.asks[ask % s.asks.length] + '</p><button class="btn ghost small" id="askb">다른 질문 보기</button></div>',
      need: '띄어쓰기를 빼고 ' + min + '글자가 넘으면 “다 썼어요”를 눌러요.',
      html: '<div class="starts"><b>첫 문장이 어려우면 골라요</b>' + chips(s.starts, 'st') + '</div><textarea id="st" class="paper" rows="9" maxlength="3000" aria-label="' + s.title + '" placeholder="' + s.ph + '">' + esc(S.story[s.part]) + '</textarea><div class="under">' + chips(D.connectors, 'st') + '</div><div class="gauge"><span class="bar"><i id="gi"></i></span><b id="gt"></b></div><button class="btn" id="wd">' + (dn ? '고쳐 썼어요' : '다 썼어요') + '</button>',
      bind: function () {
        bindChips(); var el = $('#st');
        function u() { S.story[s.part] = el.value; var n = len(el.value); $('#gi').style.width = Math.min(100, n / min * 100) + '%'; $('#gt').textContent = n < min ? n + ' / ' + min + '글자' : '✓ ' + n + '글자 · 모두 ' + storyLen() + '글자'; save(); }
        el.addEventListener('input', u); u();
        $('#askb').onclick = function () { ask++; S.ans[s.id] = ask; $('#askt').textContent = s.asks[ask % s.asks.length]; save(); };
        $('#wd').onclick = function () { var e = judge(el.value, min); if (e) { tell('no', '조금만 더 해 봐요.', e); $('#fb').innerHTML = fb(msg); el.focus(); return; } complete(s, 30); tell('ok', dn ? '고친 글을 저장했어요.' : '멋지게 이어 썼어요! 별빛 30개를 얻었어요.', '더 쓰고 싶으면 계속 써도 돼요.'); redraw(true); };
      }
    };
  };
  function review() {
    var t = [S.story.s1, S.story.s2, S.story.s3].filter(function (x) { return x.trim(); }), all = t.join('\n'), o = [];
    o.push(/그래서|때문|그러자|바람에|덕분|아서|어서|니까/.test(all) ? [1, '까닭을 이어 주는 말이 있어요.'] : [0, '‘그래서’, ‘때문에’ 같은 말로 까닭을 이어 봐요.']);
    o.push(/호박|씨앗|넝쿨/.test(all) ? [1, '호박씨 이야기가 들어 있어요.'] : [0, '호박씨는 어떻게 되었나요? 한 문장 넣어 봐요.']);
    o.push(/["“”']/.test(all) ? [1, '인물이 한 말이 들어 있어요.'] : [0, '인물이 한 말을 큰따옴표로 넣으면 더 생생해요.']);
    o.push(t.every(function (x) { return /[.!?…"”'’~]$/.test(x.trim()); }) ? [1, '부분마다 끝에 문장 부호가 있어요.'] : [0, '문장 부호 없이 끝난 부분이 있어요. 끝을 살펴봐요.']);
    if (all.split(/[.!?\n…]/).some(function (x) { return len(x) > 70; })) o.push([0, '아주 긴 문장이 있어요. 둘로 나누면 읽기 쉬워요.']);
    return o;
  }
  R.check = function (s, dn) {
    function rv() { return '<b>🤖 도우미가 살펴봤어요</b><ul>' + review().map(function (r) { return '<li>' + (r[0] ? '✓ ' : '💡 ') + r[1] + '</li>'; }).join('') + '</ul>'; }
    return {
      art: '<div class="edits">' + [['s1', '처음'], ['s2', '가운데'], ['s3', '끝']].map(function (p) { return '<label for="e-' + p[0] + '">' + p[1] + '</label><textarea id="e-' + p[0] + '" rows="5" placeholder="예) 비어 있는 부분을 써 봐요.">' + esc(S.story[p[0]]) + '</textarea>'; }).join('') + '</div>',
      need: '다섯 가지에 모두 “잘됐어요”를 누르면 다음으로 갈 수 있어요.',
      html: '<div class="note" id="rv">' + rv() + '</div><ul class="chk">' + s.items.map(function (it, i) { var v = S.check[i]; return '<li><span>' + (i + 1) + '. ' + it.t + '</span><span class="two-b"><button data-k="' + i + '" data-v="1" aria-pressed="' + (v === 1) + '">○ 잘됐어요</button><button data-k="' + i + '" data-v="0" aria-pressed="' + (v === 0) + '">✎ 고칠래요</button></span>' + (v === 0 ? '<p class="tip">💡 ' + it.tip + ' 고친 다음 “잘됐어요”를 눌러요.</p>' : '') + '</li>'; }).join('') + '</ul>',
      bind: function () {
        ['s1', 's2', 's3'].forEach(function (k) { $('#e-' + k).addEventListener('input', function (e) { S.story[k] = e.target.value; $('#rv').innerHTML = rv(); save(); }); });
        $$('[data-k]').forEach(function (b) { b.onclick = function () { if (storyLen() < C.storyMinPerPart) { tell('no', '먼저 글을 조금 더 써요.', '세 칸을 합쳐 ' + C.storyMinPerPart + '글자가 넘어야 해요.'); $('#fb').innerHTML = fb(msg); $('#e-s1').focus(); return; } S.check[b.dataset.k] = +b.dataset.v; var all = s.items.every(function (_, i) { return S.check[i] === 1; }); if (all && !dn) { complete(s, 25); tell('ok', '꼼꼼하게 다듬었어요! 별빛 25개를 얻었어요.'); } save(); redraw(all); }; });
      }
    };
  };
  function title() { return S.text['m6-4.title'] || '랑랑별 때때롱의 뒷이야기'; }
  function coverHtml() { var c = S.cover; return '<div class="cover">' + ART.cover(c.sky, c.hero) + '<div class="ct">' + esc(title()) + '</div><div class="cd">' + c.deco.map(function (d, i) { return '<span style="left:' + [8, 82, 45][i] + '%;top:' + [40, 34, 32][i] + '%">' + d + '</span>'; }).join('') + '</div><div class="ca">글 ' + esc(S.name) + '</div></div>'; }
  R.cover = function (s, dn) {
    function g(k, n, list) { return '<fieldset><legend>' + n + '</legend><div class="pick">' + list.map(function (x) { return '<button data-cv="' + k + '" data-v="' + x[0] + '" aria-pressed="' + (S.cover[k] === x[0]) + '">' + x[1] + '</button>'; }).join('') + '</div></fieldset>'; }
    return {
      art: coverHtml(), need: '마음에 들면 “표지 완성”을 눌러요.',
      html: g('sky', '바탕', COVER.sky) + g('hero', '주인공', COVER.hero) + '<fieldset><legend>장식 (3개까지)</legend><div class="pick">' + COVER.deco.map(function (d) { return '<button data-deco="' + d + '" aria-label="장식 ' + d + '" aria-pressed="' + (S.cover.deco.indexOf(d) >= 0) + '">' + d + '</button>'; }).join('') + '</div></fieldset><button class="btn" id="cv">표지 완성</button>',
      bind: function () {
        $$('[data-cv]').forEach(function (b) { b.onclick = function () { S.cover[b.dataset.cv] = b.dataset.v; save(); redraw(); }; });
        $$('[data-deco]').forEach(function (b) { b.onclick = function () { var d = S.cover.deco, i = d.indexOf(b.dataset.deco); if (i >= 0) d.splice(i, 1); else { if (d.length > 2) d.shift(); d.push(b.dataset.deco); } save(); redraw(); }; });
        $('#cv').onclick = function () { complete(s, 10); tell('ok', '멋진 표지예요! 별빛 10개를 얻었어요.'); redraw(true); };
      }
    };
  };
  R.memory = function (s, dn) {
    return {
      need: '짝 6쌍을 모두 찾으면 끝나요.', html: '<div class="mem"></div><p id="mc" class="tipline"></p><button class="btn ghost" id="mr">새로 섞기</button>',
      bind: function () {
        var up = [], ok = 0, turn = 0, busy = false, cards = shuffle(s.pairs.reduce(function (a, p, i) { return a.concat([[i, p[0], 'w'], [i, p[1], 'd']]); }, []));
        $('.mem').innerHTML = cards.map(function (_, i) { return '<button data-i="' + i + '" aria-label="' + (i + 1) + '번 카드">?</button>'; }).join('');
        $('#mr').onclick = function () { redraw(); };
        $$('.mem button').forEach(function (b) {
          b.onclick = function () {
            var i = +b.dataset.i; if (busy || up.indexOf(i) >= 0 || b.classList.contains('ok')) return;
            b.textContent = cards[i][1]; b.setAttribute('aria-label', cards[i][1]); b.classList.add('up', cards[i][2]); up.push(i); if (up.length < 2) return;
            turn++; var x = cards[up[0]], y = cards[up[1]], el = up.map(function (k) { return $('.mem [data-i="' + k + '"]'); }); up = [];
            if (x[0] === y[0]) { el.forEach(function (e) { e.classList.add('ok'); }); ok++; $('#mc').textContent = '짝을 찾았어요! ' + ok + '쌍 / 6쌍'; say('짝을 찾았어요!'); if (ok === s.pairs.length) { complete(s, 25); tell('ok', turn + '번 만에 모두 찾았어요!', '“새로 섞기”로 더 적은 횟수에 도전해도 좋아요.'); $('#fb').innerHTML = fb(msg); $('#next').disabled = false; $('#why').textContent = ''; } }
            else { busy = true; $('#mc').textContent = '다른 카드예요. 자리를 기억해요.'; setTimeout(function () { el.forEach(function (e) { e.textContent = '?'; e.className = ''; e.setAttribute('aria-label', (+e.dataset.i + 1) + '번 카드'); }); busy = false; }, 1500); }
          };
        });
      }
    };
  };
  R.three = function (s, dn) {
    var w = S.ans[s.id]; if (!w) { w = S.ans[s.id] = shuffle(s.words).slice(0, 3); save(); }
    return {
      need: '짧은 이야기를 하나 완성하면 끝낼 수 있어요.',
      html: '<div class="slots">' + w.map(function (x) { return '<div class="sl"><div class="face">' + x + '</div></div>'; }).join('') + '</div><button class="btn ghost small" id="rw">낱말 바꾸기</button><div class="field"><label for="t3">짧은 이야기</label><textarea id="t3" rows="5" maxlength="1500" placeholder="예) 안개 낀 새벽, 아이는 돌담 앞에서 단추 하나를 주웠어요…">' + esc(S.text.t3) + '</textarea><span class="cnt" id="t3n"></span></div><button class="btn" id="wd">다 썼어요</button>' + (S.three.length ? '<div class="note"><b>내가 쓴 짧은 이야기 ' + S.three.length + '편</b>' + S.three.map(function (x) { return '<p>' + nl(x) + '</p>'; }).join('') + '</div>' : ''),
      bind: function () {
        var el = $('#t3'); function u() { S.text.t3 = el.value; $('#t3n').textContent = len(el.value) + ' / 40글자 · ' + w.map(function (x) { return (el.value.indexOf(x) >= 0 ? '✓' : '○') + x; }).join(' '); save(); } el.oninput = u; u();
        $('#rw').onclick = function () { delete S.ans[s.id]; msg = null; redraw(); };
        $('#wd').onclick = function () {
          var no = w.filter(function (x) { return el.value.indexOf(x) < 0; }), e = no.length ? '‘' + no.join('’, ‘') + '’도 넣어 봐요.' : judge(el.value, 40);
          if (e) { tell('no', '조금만 더 해 봐요.', e); $('#fb').innerHTML = fb(msg); el.focus(); return; }
          S.three.push(el.value.trim()); S.text.t3 = ''; delete S.ans[s.id]; S.done[s.id] = 1; give(20); tell('ok', S.three.length + '번째 이야기를 완성했어요! 별빛 20개를 얻었어요.', '새 낱말로 또 써 봐요.'); save(); redraw(true);
        };
      }
    };
  };

  function vHill() {
    var bal = S.earned - S.spent;
    main.innerHTML = '<section class="page"><div class="mhead"><div><h1>내 호박밭 꾸미기</h1><p>모은 별빛으로 호박밭을 꾸며요. 지금 ' + bal + '개가 있어요.</p></div><button class="btn big" data-go="map">지도로 가기</button></div><div class="hillw"><div class="hill">' + ART.scene('field') + S.items.map(function (i) { return '<span style="left:' + SPOT[i][0] + '%;top:' + SPOT[i][1] + '%">' + SHOP[i][0] + '</span>'; }).join('') + '</div><div class="shop">' +
      SHOP.map(function (x, i) { var own = S.items.indexOf(i) >= 0; return '<button data-buy="' + i + '" ' + (own || bal < x[2] ? 'disabled' : '') + '><span>' + x[0] + '</span><b>' + x[1] + '</b><small>' + (own ? '✓ 놓았어요' : bal < x[2] ? x[2] - bal + '개 더 모아요' : '별빛 ' + x[2] + '개') + '</small></button>'; }).join('') + '</div></div></section>';
    $$('[data-buy]').forEach(function (b) { b.onclick = function () { var i = +b.dataset.buy; if (S.items.indexOf(i) >= 0 || S.earned - S.spent < SHOP[i][2]) return; S.spent += SHOP[i][2]; S.items.push(i); if (S.items.length >= 5) badge('hill'); save(); say(SHOP[i][1] + ' 놓았어요.'); redraw(); }; });
  }
  function vBadges() {
    main.innerHTML = '<section class="page"><div class="mhead"><div><h1>내 배지 ' + S.badges.length + '개</h1><p>활동을 하면 배지가 하나씩 켜져요.</p></div><button class="btn big" data-go="map">지도로 가기</button></div><div class="badges">' + Object.keys(BADGES).map(function (k) { var o = S.badges.indexOf(k) >= 0, b = BADGES[k]; return '<div class="bdg ' + (o ? 'on' : '') + '"><span>' + (o ? b[0] : '🔒') + '</span><b>' + b[1] + '</b><small>' + b[2] + '</small></div>'; }).join('') + '</div></section>';
  }
  function vReport() {
    var T = function (k) { return S.text[k] ? esc(S.text[k]) : ''; }, d = new Date(), over = minNow() >= C.classMinutes - 2;
    function row(h, items) { items = items.filter(Boolean); return items.length ? '<section class="rs"><h3>' + h + '</h3>' + items.map(function (x) { return '<p>' + x + '</p>'; }).join('') + '</section>' : ''; }
    var pairs = [['때때롱의 일기', 'b5-w.di'], ['흰둥이의 이야기', 'b6-w.li'], ['두리의 뒷이야기', 'b4-w.st'], ['또 다른 결말', 'b7-w.al']];
    main.innerHTML = '<section class="page"><div class="mhead noprint"><div><h1>내 책이 완성됐어요</h1><p>' + (over ? '오늘 공부를 모두 마쳤어요. 내 책을 조용히 읽으며 기다려요.' : '아직 시간이 남았어요. 지도 아래 보너스 탑에서 더 해 봐요.') + '</p></div><div class="row">' + (over ? '' : '<button class="btn big" data-go="map">더 해 보기</button>') + '<button class="btn" id="pr">인쇄하기</button><button class="btn" id="im">그림으로 저장</button></div></div><p id="imsg" class="noprint" role="status"></p>' +
      '<article class="book" id="book"><div class="bk1">' + coverHtml() + '<div class="who"><b>' + esc(S.no) + '번 ' + esc(S.name) + '</b><span>' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일</span><span>Lv.' + (level(S.earned) + 1) + ' ' + LEVELS[level(S.earned)][1] + '</span><span>모은 별빛 ' + S.earned + '개</span><span class="gems">' + M.map(function (m) { return ART.gem(m.color, mDone(m)); }).join('') + '</span><span class="bl">' + S.badges.map(function (k) { return BADGES[k][0]; }).join(' ') + '</span></div></div>' +
      '<section class="rs tale"><h2>' + esc(title()) + '</h2>' + storyHtml() + '</section>' + row('작가의 말', [T('m7-w1.praise')]) + row('오늘 알게 된 점', [T('m8-w1.learn')]) +
      '<h3 class="rec">나의 학습 기록</h3>' + row('내가 새달이라면', [T('m2-w1.me')]) + row('인물의 성격', [T('m3-w1.sae') && '새달이: ' + T('m3-w1.sae'), T('m3-w1.ttae') && '때때롱: ' + T('m3-w1.ttae'), T('m3-w2.guess')]) + row('이야기의 흐름', ['f2', 'f3', 'f4', 'f5'].map(function (k, i) { var v = T('m4-w1.' + k); return v && ['②', '③', '④', '⑤'][i] + ' ' + v; })) + row('원인과 결과 사슬', ['c2', 'c3', 'c4', 'c5'].map(function (k, i) { var v = T('m5-w1.' + k); return v && ['②', '③', '④', '⑤'][i] + ' ' + v; })) +
      pairs.map(function (p) { return row(p[0], [T(p[1])]); }).join('') + row('세 낱말 이야기', S.three.map(esc)) + '</article><div class="row noprint end"><button class="btn ghost" data-go="map">지도로 가기</button><button class="btn ghost" data-reset>처음부터 다시</button></div></section>';
    $('#pr').onclick = function () { window.print(); };
    $('#im').onclick = function () {
      var b = this, m = $('#imsg'); b.disabled = true; m.textContent = '그림을 만들고 있어요.';
      function fail() { b.disabled = false; m.textContent = '잘 안 됐어요. “인쇄하기”를 누르고 PDF로 저장해요.'; }
      if (!window.html2canvas) return fail();
      Promise.resolve(document.fonts && document.fonts.ready).then(function () { return html2canvas($('#book'), { scale: 1.5, backgroundColor: '#fffdf6', logging: false }); }).then(function (c) { c.toBlob(function (bl) { if (!bl) return fail(); var a = document.createElement('a'); a.href = URL.createObjectURL(bl); a.download = S.no + '번_뒷이야기.png'; a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 5000); b.disabled = false; m.textContent = '그림을 저장했어요. 내려받은 파일에서 볼 수 있어요.'; }); }).catch(fail);
    };
  }

  document.addEventListener('click', function (e) {
    var b = e.target.closest('button'); if (!b || b.disabled) return; var d = b.dataset;
    if (d.go) go({ p: d.go }); else if (d.open) open(d.open); else if (d.step != null) go({ p: 'm', m: S.view.m, s: +d.step });
    else if (d.locked) toast('🔒', '아직 잠겨 있어요', d.locked + '번 미션을 끝내면 열려요.');
    else if ('reset' in d) {
      overlay.hidden = false; overlay.innerHTML = '<div class="modal" role="dialog" aria-modal="true"><h2 tabindex="-1">정말 처음부터 다시 할까요?</h2><p>쓴 글과 모은 별빛이 모두 지워져요.</p><div class="row"><button class="btn big" id="no2">그대로 둘래요</button><button class="btn ghost" id="yes2">모두 지울래요</button></div></div>'; $('#no2').focus(); $('#no2').onclick = closeO;
      $('#yes2').onclick = function () { S = fresh(); orders = {}; retrySteps = null; try { localStorage.removeItem(KEY); } catch (x) { /* 무시 */ } closeO(); go({ p: 'start' }); };
    }
  });
  // 창이 떠 있는 동안 Tab이 뒤 화면으로 나가지 않게 한다
  overlay.addEventListener('keydown', function (e) { if (e.key !== 'Tab') return; var f = $$('button,[tabindex="0"]', overlay).filter(function (x) { return !x.disabled && !x.hidden; }); if (!f.length) return e.preventDefault(); var i = f.indexOf(document.activeElement); e.preventDefault(); f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus(); });

  if (S.name) S.view = { p: 'start' }; // 다른 학생의 기록을 바로 열지 않고 이름을 먼저 보여 준다
  render();
})();
