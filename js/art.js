/* 장면 그림. 모두 이 앱을 위해 새로 그린 SVG입니다. 때때롱의 모습은 학생이 상상하도록 그리지 않았습니다. */
(function () {
  'use strict';
  var INK = '#2b2a3d';
  var LINE = 'stroke="' + INK + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"';
  function g(x, y, s, body, cls, flip) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (flip ? -s : s) + ' ' + s + ')"><g class="' + (cls || '') + '">' + body + '</g></g>';
  }
  // 사람과 동물의 원점은 발밑 가운데
  function kid(shirt, up) {
    return '<g ' + LINE + '><path d="M-13-34v30h11v-30zM2-34v30h11v-30z" fill="#4a5a8c"/><path d="M-15-6h14v6h-16zM1-6h14l2 6H1z" fill="#6b4a35"/>' +
      (up ? '<path d="M-16-62l-16-26 7-5 17 24zM16-62l16-26-7-5-17 24z" fill="#f0c49c"/>' : '<path d="M-17-62l-8 24 7 3 8-20zM17-62l14 16 6-5-14-20z" fill="#f0c49c"/>') +
      '<path d="M-19-34q-1-34 19-34t19 34z" fill="' + shirt + '"/><circle cx="0" cy="-88" r="24" fill="#f6d2ad"/>' +
      '<path d="M-25-88q-3-28 25-28t25 28q-6-12-14-14-12 6-26 2-6 4-10 12z" fill="#3a2b25"/></g>' +
      '<circle cx="-8" cy="-88" r="3" fill="' + INK + '"/><circle cx="9" cy="-88" r="3" fill="' + INK + '"/><circle cx="-14" cy="-80" r="4" fill="#ee9d86" opacity=".7"/><circle cx="15" cy="-80" r="4" fill="#ee9d86" opacity=".7"/>' +
      (up ? '<ellipse cx="0" cy="-77" rx="4" ry="4.5" fill="#8c3b34"/>' : '<path d="M-5-78q5 5 10 0" fill="none" ' + LINE + '/>');
  }
  function mom() {
    return '<g ' + LINE + '><path d="M-9-14v12h8v-12zM3-14v12h8v-12z" fill="#f0c49c"/><path d="M-12-4h12v5h-13zM2-4h12l1 5H2z" fill="#6b4a35"/><path d="M-32-12q6-74 32-74t32 74z" fill="#7a9a6b"/><path d="M-17-14q2-44 17-44t17 44z" fill="#fff6e4"/>' +
      '<path d="M-20-76l-20 26 7 6 20-20zM20-76l26 14-4 8-26-10z" fill="#f0c49c"/><circle cx="0" cy="-138" r="12" fill="#3a2b25"/><circle cx="0" cy="-106" r="25" fill="#f6d2ad"/><path d="M-26-104q-3-30 26-30t26 30q-10-16-26-18-16 2-26 18z" fill="#3a2b25"/></g>' +
      '<circle cx="-8" cy="-105" r="3" fill="' + INK + '"/><circle cx="9" cy="-105" r="3" fill="' + INK + '"/><ellipse cx="0" cy="-94" rx="4" ry="4" fill="#8c3b34"/>';
  }
  function dog() {
    return '<g ' + LINE + '><path d="M-34-34q-16-6-14-22" fill="none" stroke-width="8"/><path d="M-34-34q-16-6-14-22" fill="none" stroke="#fff" stroke-width="4"/><path d="M-28-22v22h9v-22zM10-22v22h9v-22z" fill="#f3f0ea"/><rect x="-36" y="-44" width="60" height="28" rx="14" fill="#fff"/>' +
      '<circle cx="28" cy="-54" r="19" fill="#fff"/><path d="M14-66q-10 4-8 20 8 0 13-10zM40-68q12 2 10 18-7 1-13-8z" fill="#d9c7ae"/></g><circle cx="24" cy="-56" r="2.8" fill="' + INK + '"/><circle cx="36" cy="-56" r="2.8" fill="' + INK + '"/><ellipse cx="31" cy="-48" rx="4" ry="3" fill="' + INK + '"/><path d="M31-45q-5 6-9 1M31-45q5 6 9 1" fill="none" ' + LINE + '/>';
  }
  function pumpkin(face) {
    return '<g ' + LINE + '><path d="M-5-62q-3-18 10-22l7 6q-8 5-6 17z" fill="#4d8a3f"/><ellipse cx="-26" cy="-32" rx="24" ry="29" fill="#dd7524"/><ellipse cx="26" cy="-32" rx="24" ry="29" fill="#dd7524"/><ellipse cx="0" cy="-32" rx="24" ry="32" fill="#f1933a"/></g><path d="M-38-46q4-8 10-9" fill="none" stroke="#ffd29b" stroke-width="5" stroke-linecap="round"/>' +
      (face ? '<circle cx="-12" cy="-36" r="4" fill="' + INK + '"/><circle cx="12" cy="-36" r="4" fill="' + INK + '"/><path d="M-9-24q9 9 18 0" fill="none" ' + LINE + '/>' : '');
  }
  function seed(c) {
    return '<g class="glow" stroke="#ffe08a" stroke-width="3" stroke-linecap="round"><path d="M0-38v-6M24-26l6-5M-24-26l-6-5M27-4h7M-27-4h-7"/></g><path d="M0-32q17 14 15 27-2 13-15 13T-15-5q-2-13 15-27z" fill="' + (c || '#f7e3ae') + '" stroke="' + INK + '" stroke-width="2.5"/><path d="M0-22q9 9 8 17-1 7-8 7" fill="none" stroke="#fff" stroke-width="3" opacity=".75" stroke-linecap="round"/>';
  }
  function bag() {
    return '<g ' + LINE + '><path d="M-20 0l-3-40 6-5 6 5 6-5 5 5 6-5 6 5 6-5 5 5-3 40z" fill="#d9b98a"/><path d="M-20-12h40" stroke="#b08d5c"/></g>';
  }
  function star(x, y, s) { // 랑랑별
    return g(x, y, s, '<circle r="54" fill="#ffe9a0" opacity=".22"/><circle r="36" fill="#ffd45e" stroke="' + INK + '" stroke-width="2.5"/><path d="M-34-8q34 12 68-2M-30 16q30 10 58 0" fill="none" stroke="#e9ac34" stroke-width="5"/><ellipse rx="56" ry="12" transform="rotate(-18)" fill="none" stroke="#f3a5b8" stroke-width="6"/><path d="M-35-6a36 36 0 0 1 69-4l-68 21z" fill="#ffd45e"/>', 'float');
  }
  function clawHead() { return '<g ' + LINE + '><path d="M-8-16h16v14h-16z" fill="#c74c3c"/><path d="M-8-4q-26 8-22 40l9 4q0-26 19-36zM8-4q26 8 22 40l-9 4q0-26-19-36z" fill="#aab4d6"/></g>'; }
  function longClaw(x1, y1, x2, y2) {
    var s = '', n = 7, i, dx = (x2 - x1) / n, dy = (y2 - y1) / n;
    for (i = 0; i < n; i++) { var x = x1 + dx * i, y = y1 + dy * i; s += '<path d="M' + (x - 9) + ' ' + y + 'L' + (x + dx + 9) + ' ' + (y + dy) + 'M' + (x + 9) + ' ' + y + 'L' + (x + dx - 9) + ' ' + (y + dy) + '"/>'; }
    return '<g stroke="#dfe4f5" stroke-width="5" stroke-linecap="round">' + s + '</g>' + g(x2, y2 + 8, 1.3, clawHead());
  }
  function tree(c) { return '<path d="M-6 0l3-44h7l4 44z" fill="#7b5a3c"/><circle cx="0" cy="-62" r="26" fill="' + c + '"/><circle cx="-20" cy="-48" r="17" fill="' + c + '"/><circle cx="21" cy="-49" r="18" fill="' + c + '"/>'; }
  function cloud(c) { return '<path d="M-40 0a16 16 0 0 1 6-30a24 24 0 0 1 44-6a18 18 0 0 1 26 36z" fill="' + c + '"/>'; }
  function leaf(x, y, s, r) { return '<path transform="translate(' + x + ' ' + y + ') rotate(' + r + ') scale(' + s + ')" d="M0 0q-20-4-18-20 10 0 12-10 10-2 12 8 12-2 12 10-4 12-18 12z" fill="#4f9a4a" stroke="#2c6434" stroke-width="2"/>'; }
  function flower(x, y) { return '<path transform="translate(' + x + ' ' + y + ')" d="M0 6q-14-6-12-18l7 4 5-8 5 8 7-4q2 12-12 18z" fill="#ffc83a" stroke="#b97d10" stroke-width="2"/>'; }
  function house(night) {
    var w = night ? '#ffe28a' : '#fff6e4';
    return '<g ' + LINE + '><path d="M-62-62H62V0H-62z" fill="#e8d3ae"/><path d="M-82-58q82-62 164 0l-8 12q-74-26-148 0z" fill="#8a6b4a"/><path d="M-44-40h34v26h-34zM10-44h36V0H10z" fill="' + w + '"/><path d="M-27-40v26M-44-27h34M28-44V0M10-22h36"/></g>';
  }
  function wall(y, dark) {
    var s = '', c = dark ? ['#6c7390', '#5d6482', '#7a819c'] : ['#a9a69c', '#98958c', '#bab7ac'], r, i;
    for (r = 0; r < 3; r++) for (i = -1; i < 11; i++) s += '<rect x="' + (i * 48 + r % 2 * 24) + '" y="' + (y + r * 19) + '" width="46" height="18" rx="8" fill="' + c[(i * 2 + r + 3) % 3] + '"/>';
    return s;
  }
  function vine(y) {
    return '<path d="M0 ' + (y + 10) + 'q50-34 110-8t120-4 110 0 150-6" fill="none" stroke="#2f7a3c" stroke-width="7" stroke-linecap="round"/>' + leaf(40, y, 1.1, -10) + leaf(110, y + 6, 1.2, 14) + leaf(178, y + 2, 1, -16) + leaf(318, y + 4, 1.2, 10) + leaf(392, y, 1.1, -12) + leaf(454, y + 2, 1, 12) + flower(76, y - 6) + flower(356, y - 4);
  }
  function sprout() { return '<path d="M0 0q-2-20 0-34" fill="none" stroke="#2f7a3c" stroke-width="5" stroke-linecap="round"/><path d="M0-32q-22 2-24-18 20-4 24 18zM0-32q22 2 24-18-20-4-24 18z" fill="#6dbb55" stroke="#2c6434" stroke-width="2"/>'; }
  function soil() { return '<path d="M-90 8q90-26 180 0z" fill="#7a5638"/>'; }
  function mole() {
    return '<g ' + LINE + '><path d="M-30 0q-6-76 30-76t30 76z" fill="#6d5a63"/><ellipse cx="0" cy="-18" rx="17" ry="18" fill="#a28d94"/><path d="M-28-40l-16 12 6 8 14-8zM28-40l16 12-6 8-14-8z" fill="#f0b9ae"/><ellipse cx="0" cy="-52" rx="8" ry="6" fill="#ef8f8a"/></g><circle cx="-12" cy="-60" r="3" fill="#fff"/><circle cx="12" cy="-60" r="3" fill="#fff"/><path d="M-6-42q6 5 12 0" fill="none" ' + LINE + '/>';
  }
  function mailbox() { return '<g ' + LINE + '><path d="M-6-40h12V0H-6z" fill="#7b5a3c"/><path d="M-32-40v-34q0-24 32-24t32 24v34z" fill="#3f7ec0"/><path d="M-20-66h40v8h-40z" fill="#1c2b4d"/></g><circle cx="-12" cy="-78" r="3" fill="#fff"/><circle cx="12" cy="-78" r="3" fill="#fff"/>'; }
  var SKY = { day: ['#a9d9e8', '#eaf6ee'], night: ['#1d2750', '#5966a3'], dusk: ['#e9a06b', '#f9dfb4'], pink: ['#eab6c3', '#fbe9e0'], snow: ['#b8cbdc', '#edf3f7'] };
  var uid = 0;
  function base(sky) {
    var c = SKY[sky], id = 'sk' + (++uid), dark = sky === 'night', G = dark ? ['#35536a', '#2f5a55', '#274b43'] : ['#a5d092', '#7fb873', '#5a9f5c'];
    if (sky === 'snow') G = ['#dfe9ec', '#eef4f5', '#ffffff'];
    return '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + c[0] + '"/><stop offset="1" stop-color="' + c[1] + '"/></linearGradient></defs><rect width="480" height="360" fill="url(#' + id + ')"/>' +
      '<path d="M0 214q90-62 190-18t290-30v194H0z" fill="' + G[0] + '"/><path d="M0 250q140-46 260-14t220-10v134H0z" fill="' + G[1] + '"/><path d="M0 304q120-26 250-6t230-10v72H0z" fill="' + G[2] + '"/>' +
      g(446, 246, .9, tree(dark ? '#2b5a5a' : sky === 'snow' ? '#c4d8d8' : '#3f8a5a'));
  }
  var sun = '<g><circle cx="86" cy="60" r="26" fill="#f6c945"/><g stroke="#f6c945" stroke-width="5" stroke-linecap="round"><path d="M86 20v-10M86 110v-10M46 60H36M136 60h-10M58 32l-7-7M114 88l7 7M114 32l7-7M58 88l-7 7"/></g></g>';
  var stars = '<g fill="#fff6cf"><circle cx="40" cy="50" r="2.5"/><circle cx="110" cy="96" r="2"/><circle cx="170" cy="34" r="3"/><circle cx="240" cy="80" r="2"/><circle cx="300" cy="30" r="2"/><circle cx="440" cy="130" r="2.5"/><circle cx="60" cy="150" r="2"/></g>';
  var RED = '#d65a4a', BLUE = '#4f8ec2';
  var S = {
    wall: function () { return base('day') + sun + g(330, 236, .95, house()) + wall(262) + vine(262) + '<ellipse cx="238" cy="258" rx="42" ry="7" fill="none" stroke="#c2392b" stroke-width="4" stroke-dasharray="8 8"/><text x="238" y="238" text-anchor="middle" font-size="46" font-weight="700" fill="#c2392b">?</text>' + g(110, 352, .95, mom()); },
    dog: function () { return base('day') + sun + g(330, 236, .95, house()) + wall(262) + vine(262) + g(130, 350, .95, kid(RED)) + g(330, 350, 1.25, dog(), 'hop', true); },
    claw: function () { return base('night') + stars + g(110, 236, .9, house(1)) + star(372, 74, 1) + wall(276, 1) + vine(276) + longClaw(352, 104, 262, 176) + g(262, 268, .9, pumpkin(), 'float'); },
    night: function () { return base('night') + stars + star(372, 80, 1.15) + g(130, 300, 1.45, house(1)) + '<path d="M300 122q-30 24-58 46M320 134q-26 26-50 56M340 140q-20 28-40 60" fill="none" stroke="#ffe9a0" stroke-width="4" stroke-dasharray="3 12" stroke-linecap="round"/>'; },
    seeds: function () { return base('day') + sun + wall(262) + vine(262) + g(250, 264, 1.15, bag()) + '<g class="hop">' + [[196, 330], [226, 342], [256, 334], [288, 344], [318, 332]].map(function (p) { return '<path transform="translate(' + p[0] + ' ' + p[1] + ')" d="M0-16q10 8 8 15-2 6-8 6t-8-6q-2-7 8-15z" fill="#fbeebf" stroke="' + INK + '" stroke-width="2"/>'; }).join('') + '</g>' + g(110, 350, .98, kid(RED)); },
    mom: function () { return '<rect width="480" height="360" fill="#f3dfbd"/><path d="M0 270h480v90H0z" fill="#b98d5e"/><path d="M0 300h480M0 330h480" stroke="#a1774b" stroke-width="3"/><g ' + LINE + '><path d="M170 60h140v100H170z" fill="#bfe3ee"/><path d="M240 60v100M170 110h140" /><path d="M340 200h130v100H340z" fill="#c9b39a"/><path d="M372 200q-2-44 34-44t34 44z" fill="#4b4b57"/><path d="M364 164h84" stroke-width="7"/></g>' + g(290, 340, 1.25, mom(), '', true) + g(160, 344, 1.1, kid(RED)) + g(216, 292, .75, bag()); },
    call: function () { return base('night') + stars + star(370, 80, 1.15) + wall(276, 1) + vine(276) + g(130, 350, 1.05, kid(RED, 1)) + g(236, 350, .85, kid(BLUE, 1)); },
    plant: function () { return base('day') + sun + g(330, 236, .8, house()) + g(290, 334, 1.3, soil()) + g(230, 332, 1, sprout(), 'hop') + g(290, 328, 1.15, sprout(), 'hop') + g(350, 332, .9, sprout(), 'hop') + g(110, 346, 1.05, kid(RED)); },
    giant: function () { return base('night') + stars + star(390, 66, .8) + '<path d="M20 340q60-90 130-40t120 20 190 20" fill="none" stroke="#2f7a3c" stroke-width="9"/>' + leaf(70, 290, 1.4, -8) + leaf(430, 330, 1.4, 14) + '<circle cx="270" cy="236" r="118" fill="#ffe9a0" opacity=".2" class="glow"/>' + g(270, 336, 2.3, pumpkin(1)) + g(110, 350, .8, kid(RED, 1)); },
    mole: function () { return base('night') + '<circle cx="110" cy="74" r="32" fill="#fbeeb8"/>' + g(130, 96, 1.2, cloud('#8b94bd')) + g(330, 74, 1.3, cloud('#6d77a8')) + g(170, 344, 1.15, mole()) + g(320, 344, 1.25, mailbox()); },
    field: function () { return base('dusk') + star(410, 60, .7) + g(150, 236, .9, house()) + g(110, 330, 1.1, soil()) + g(250, 344, 1.1, soil()) + g(390, 330, 1.1, soil()); }
  };
  function svg(inner, label, cls) { return '<svg class="' + (cls || 'art') + '" viewBox="0 0 480 360" preserveAspectRatio="xMidYMax slice" role="img" aria-label="' + label + '">' + inner + '</svg>'; }
  var LABEL = { wall: '돌담 위의 호박이 사라져 놀란 엄마', dog: '마당의 아이와 흰 강아지', claw: '밤하늘의 별에서 내려온 기다란 집게와 호박', night: '별에서 집으로 목소리가 내려오는 밤', seeds: '돌담 위의 종이 봉지와 호박씨 다섯 개', mom: '부엌에서 호박씨 봉지를 보는 엄마와 아이', call: '밤하늘의 별을 부르는 두 아이', plant: '밭에 돋은 새싹과 아이', giant: '밤에 빛나는 커다란 호박', mole: '두더지와 파란 우체통', field: '노을 진 호박밭' };
  var HERO = { kid: function () { return g(230, 338, 1.7, kid(RED, 1)); }, pumpkin: function () { return g(240, 334, 2.2, pumpkin(1)); }, star: function () { return star(240, 215, 1.9); }, dog: function () { return g(230, 338, 2.1, dog()); } };
  window.ART = {
    scene: function (n, cls) { return svg((S[n] || S.plant)(), LABEL[n] || '', cls); },
    cover: function (sky, hero) { return svg(base(sky) + (sky === 'night' ? stars : '') + (HERO[hero] || HERO.pumpkin)() + (hero === 'pumpkin' ? '' : g(384, 340, .75, pumpkin())), '책 표지 그림'); },
    gem: function (c, on) { return '<svg class="gem" viewBox="-42 -48 84 60" aria-hidden="true">' + (on ? seed(c) : '<path d="M0-32q17 14 15 27-2 13-15 13T-15-5q-2-13 15-27z" fill="#d4d9ea" stroke="#8590bd" stroke-width="2.5" stroke-dasharray="4 4"/>') + '</svg>'; },
    star: star,
    claw: function () { return '<svg viewBox="-40 -20 80 80">' + clawHead() + '</svg>'; },
    pumpkin: function () { return '<svg viewBox="-54 -88 108 92" aria-hidden="true">' + pumpkin() + '</svg>'; }
  };
})();
