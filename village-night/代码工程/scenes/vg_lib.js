// 梵高式深夜村巷（材料层迁移：流场笔触＋区域色板＋灯晕母题）
// 构图为新题材重做：低地平线、巷子汇向消失点、土屋夹道；不着原片房间的任何坐标。
const __VG_VILLAGE = (() => {
  const W = 1920, H = 1080, P = PAINT, { clamp, lerp } = U;
  const C = {
    sky0: '#081426', sky1: '#12324f', sky2: '#2a6478',
    sw1: '#4d92a5', sw2: '#88cbca', sw3: '#2a617f', sw4: '#bde0d4',
    cream: '#f6ecc0', moon: '#f9efc6', star: '#ffe9a0',
    roof: '#5e2e20', roof2: '#3d1d15', wall: '#a25b38', wall2: '#7f4227',
    thatch: '#4a3521', ground: '#6b4a31', ground2: '#8d6440', dust: '#b08455',
    tree: '#0c221d', line: '#081426', lamp: '#ffcf67', ember: '#ff9a3c',
    scarf: ['#a8303a', '#c9662a', '#37637f'], skin: '#b07448',
  };
  const VP = [960, 640];
  const swirls = [[380, 235, 165], [700, 150, 125], [1090, 230, 145], [1450, 165, 110], [950, 62, 105]];
  const stars = [[300, 105, 11], [520, 76, 8], [640, 186, 10], [870, 104, 13], [1030, 46, 7],
    [1230, 146, 12], [1372, 286, 8], [1590, 104, 14], [1812, 60, 8], [1400, 46, 6], [1730, 232, 7]];

  // 土屋的几何（墙面四边形＋屋顶三角），既用于上色区域也用于线稿
  const LROOF = [[-30, 596], [210, 486], [462, 588], [462, 632], [-30, 640]];
  const LWALL = [[-30, 600], [440, 622], [440, 838], [-30, 872]];
  const RROOF = [[1950, 546], [1700, 452], [1436, 540], [1436, 578], [1950, 588]];
  const RWALL = [[1950, 552], [1470, 588], [1470, 842], [1950, 876]];
  const inPoly = (pts, x, y) => {
    let c = false;
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const [xi, yi] = pts[i], [xj, yj] = pts[j];
      if (((yi > y) !== (yj > y)) && (x < (xj - xi) * (y - yi) / (yj - yi) + xi)) c = !c;
    }
    return c;
  };
  const poly = (g, pts) => { g.beginPath(); pts.forEach((p, i) => i ? g.lineTo(...p) : g.moveTo(...p)); g.closePath(); };

  // ---------- 底稿 ----------
  function base(g, t) {
    const sg = g.createLinearGradient(0, 0, 0, 645);
    sg.addColorStop(0, C.sky0); sg.addColorStop(0.5, C.sky1); sg.addColorStop(1, C.sky2);
    g.fillStyle = sg; g.fillRect(0, 0, W, 646);

    g.lineCap = 'round';
    swirls.forEach(([x, y, r], k) => {
      for (let ring = 0; ring < 4; ring++) {
        g.strokeStyle = [C.sw1, C.sw2, C.sw3, C.sw4][ring];
        g.lineWidth = 30 - ring * 6;
        g.beginPath();
        for (let a = 0; a < Math.PI * 2.05; a += 0.08) {
          const rr = r * (0.16 + a / (Math.PI * 2.05)) * (1 - ring * 0.1);
          const aa = a + t * (0.5 + k * 0.1) * (k % 2 ? -1 : 1);
          const px = x + Math.cos(aa) * rr, py = y + Math.sin(aa) * rr * 0.76;
          a ? g.lineTo(px, py) : g.moveTo(px, py);
        }
        g.stroke();
      }
    });
    // 横向流云，把漩涡串成一片
    for (let i = 0; i < 4; i++) {
      const y = 372 + i * 56;
      g.strokeStyle = i % 2 ? 'rgba(136,203,202,.30)' : 'rgba(42,97,127,.42)';
      g.lineWidth = 18 - i * 2;
      g.beginPath();
      for (let x = -40; x < W + 40; x += 22) {
        const yy = y + Math.sin(x * 0.0042 + t * 0.45 + i) * 24;
        x === -40 ? g.moveTo(x, yy) : g.lineTo(x, yy);
      }
      g.stroke();
    }

    // 地面
    const gg = g.createLinearGradient(0, 636, 0, H);
    gg.addColorStop(0, '#3a2819'); gg.addColorStop(0.35, C.ground); gg.addColorStop(1, C.ground2);
    g.fillStyle = gg; g.fillRect(0, 636, W, H - 636);
    // 被月光照亮的一条土路，从消失点张开
    const road = g.createLinearGradient(0, 640, 0, H);
    road.addColorStop(0, 'rgba(176,132,85,.35)'); road.addColorStop(1, 'rgba(190,150,100,.6)');
    g.fillStyle = road; poly(g, [[VP[0] - 24, 640], [VP[0] + 24, 640], [1500, H], [300, H]]); g.fill();

    // 远村剪影（薄薄一条压在地平线上）
    g.fillStyle = '#0a1c2e';
    g.beginPath(); g.moveTo(0, 660);
    [[40, 618], [96, 632], [150, 606], [214, 626], [268, 600], [330, 622], [386, 604], [446, 624],
      [508, 606], [566, 626], [628, 610], [692, 630], [752, 612], [814, 632], [876, 614], [940, 634],
      [1004, 616], [1066, 636], [1128, 618], [1190, 638], [1252, 620], [1314, 640], [1376, 622],
      [1438, 642], [1500, 624], [1562, 644], [1624, 626], [1686, 646], [1748, 628], [1810, 648],
      [1872, 630], [1920, 646]].forEach(p => g.lineTo(...p));
    g.lineTo(1920, 660); g.closePath(); g.fill();

    // 左侧土屋
    poly(g, LWALL); g.fillStyle = C.wall; g.fill();
    poly(g, LROOF); g.fillStyle = C.thatch; g.fill();
    // 右侧土屋
    poly(g, RWALL); g.fillStyle = C.wall2; g.fill();
    poly(g, RROOF); g.fillStyle = C.thatch; g.fill();
    // 门洞
    g.fillStyle = '#1c0f06'; g.fillRect(96, 692, 104, 180);
    g.fillStyle = '#150b04'; g.fillRect(1672, 664, 112, 200);

    // 灯下暖光落在墙面与地面
    const pg = g.createRadialGradient(430, 690, 20, 430, 690, 360);
    pg.addColorStop(0, 'rgba(255,220,140,.55)'); pg.addColorStop(1, 'rgba(255,220,140,0)');
    g.fillStyle = pg; g.beginPath(); g.arc(430, 690, 360, 0, Math.PI * 2); g.fill();
    const fg = g.createRadialGradient(470, 860, 20, 470, 860, 320);
    fg.addColorStop(0, 'rgba(240,190,110,.34)'); fg.addColorStop(1, 'rgba(240,190,110,0)');
    g.fillStyle = fg; g.beginPath(); g.ellipse(470, 870, 320, 120, 0, 0, Math.PI * 2); g.fill();
  }

  const SW = {
    sky: P.swatch(['#123a5e', '#1d5175', '#2a6b84', '#3c8299', '#0d2a48', '#57a3b0', '#1a4767'], 0.42),
    ground: P.swatch(['#7d5636', '#9a6d45', '#5c3f29', '#b08050', '#6d5236', '#8a6038'], 0.34),
    dark: P.swatch(['#0a1c2e', '#12293c', '#1a3548'], 0.4),
    wall: P.swatch(['#a8613a', '#8f4c30', '#c07a4a', '#7a3f28', '#b06a40'], 0.28),
    thatch: P.swatch(['#4a3521', '#61452a', '#33251a', '#7a5836'], 0.32),
    lamp: P.swatch(['#fff2a8', '#f6d05c', '#ffe680', '#f0b53c'], 0.3),
  };

  // 关键：区域各自上色，土屋不再被「远村剪影」那一片深色吃掉
  const palette = (x, y, col, r) => {
    if (Math.hypot(x - 430, y - 690) < 130) return SW.lamp(col, r);
    if (inPoly(LROOF, x, y) || inPoly(RROOF, x, y)) return SW.thatch(col, r);
    if (inPoly(LWALL, x, y) || inPoly(RWALL, x, y)) return SW.wall(col, r);
    if (y < 640) return y > 540 ? SW.dark(col, r) : SW.sky(col, r);
    return SW.ground(col, r);
  };

  const angle = (x, y, t) => {
    if (y < 540) {
      let best = null, bd = 1e9;
      swirls.forEach(s => { const d = Math.hypot(x - s[0], y - s[1]) / s[2]; if (d < bd) { bd = d; best = s; } });
      if (bd < 2.0) return Math.atan2(y - best[1], x - best[0]) + Math.PI / 2 + t * 0.22;
      return 0.07 * Math.sin(x * 0.006 + t * 0.5);
    }
    if (inPoly(LROOF, x, y) || inPoly(RROOF, x, y)) return -0.32;
    if (inPoly(LWALL, x, y) || inPoly(RWALL, x, y)) return -Math.PI / 2 + 0.16 * P.noise(x * 0.012, y * 0.012);
    if (y > 700) return Math.atan2(VP[1] - y, VP[0] - x);
    return -Math.PI / 2 + 0.15 * P.noise(x * 0.01 + t * 0.4, y * 0.01);
  };

  // ---------- 道具层：屋脊线、树、灯、陶罐、绳床（不被大笔触打碎） ----------
  function props(g, t) {
    const sd = P.boilSeed(t, 6);
    g.save(); g.lineJoin = 'round'; g.lineCap = 'round';
    // 屋脊、檐口、门框
    g.strokeStyle = C.line; g.lineWidth = 7;
    P.roughPath(g, LROOF, { amp: 3.2, seed: sd + 3, closed: false, step: 16 }); g.stroke();
    P.roughPath(g, RROOF, { amp: 3.2, seed: sd + 5, closed: false, step: 16 }); g.stroke();
    g.lineWidth = 5;
    P.roughPath(g, [[-30, 640], [440, 662], [440, 838]], { amp: 3, seed: sd + 7, closed: false, step: 18 }); g.stroke();
    P.roughPath(g, [[1950, 588], [1470, 624], [1470, 842]], { amp: 3, seed: sd + 9, closed: false, step: 18 }); g.stroke();
    g.lineWidth = 4;
    P.roughPath(g, [[96, 692], [200, 692], [200, 872], [96, 872]], { amp: 2.4, seed: sd + 11, closed: true, step: 14 }); g.stroke();
    P.roughPath(g, [[1672, 664], [1784, 664], [1784, 864], [1672, 864]], { amp: 2.4, seed: sd + 13, closed: true, step: 14 }); g.stroke();

    // ---- 远处：小庙 + 池塘 ----
    // 庙：塔尖＋一盏长明灯
    g.fillStyle = '#4a3226';
    g.fillRect(744, 636, 84, 44);
    g.beginPath(); g.moveTo(732, 638); g.lineTo(786, 556); g.lineTo(840, 638); g.closePath(); g.fill();
    g.fillStyle = '#6a4a34';
    g.beginPath(); g.moveTo(786, 542); g.lineTo(800, 560); g.lineTo(772, 560); g.closePath(); g.fill();
    g.fillStyle = '#2a1a10'; g.fillRect(772, 648, 28, 32);
    const tg = g.createRadialGradient(786, 664, 4, 786, 664, 58);
    tg.addColorStop(0, 'rgba(255,214,120,.9)'); tg.addColorStop(1, 'rgba(255,214,120,0)');
    g.fillStyle = tg; g.beginPath(); g.arc(786, 664, 58, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#ffd06a'; g.beginPath(); g.ellipse(786, 664, 6, 9, 0, 0, Math.PI * 2); g.fill();

    // 池塘：一弯水面，倒着月亮
    // 岸
    g.fillStyle = '#4a3a22'; g.beginPath(); g.ellipse(1148, 676, 98, 17, 0, 0, Math.PI * 2); g.fill();
    // 水面
    g.fillStyle = '#0f2a3e'; g.beginPath(); g.ellipse(1148, 674, 88, 12, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = 'rgba(120,170,195,.18)'; g.beginPath(); g.ellipse(1148, 671, 80, 8, 0, 0, Math.PI * 2); g.fill();
    // 月亮的倒影：几道横着的光
    for (let i = 0; i < 4; i++) {
      const ry = 668 + i * 4, w = 20 - i * 3.4;
      g.fillStyle = `rgba(246,236,192,${0.5 - i * 0.09})`;
      g.beginPath(); g.ellipse(1162 + Math.sin(t * 0.9 + i) * 5, ry, w, 1.6, 0, 0, Math.PI * 2); g.fill();
    }

    // ---- 茶摊：一盏灯、几只杯子、一辆靠着的自行车 ----
    g.fillStyle = '#3a2414'; g.fillRect(1300, 726, 132, 12);
    g.fillRect(1308, 738, 10, 46); g.fillRect(1414, 738, 10, 46);
    g.fillStyle = '#8a5a34'; g.fillRect(1312, 684, 108, 44);
    const sg2 = g.createRadialGradient(1366, 676, 4, 1366, 676, 72);
    sg2.addColorStop(0, 'rgba(255,220,140,.7)'); sg2.addColorStop(1, 'rgba(255,220,140,0)');
    g.fillStyle = sg2; g.beginPath(); g.arc(1366, 676, 72, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#ffd06a'; g.beginPath(); g.ellipse(1366, 674, 6, 9, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#d8d2c0';
    [[1330, 720], [1348, 722], [1396, 720]].forEach(([x, y]) => g.fillRect(x, y, 8, 9));
    // 自行车
    g.strokeStyle = '#241a12'; g.lineWidth = 3;
    g.beginPath(); g.arc(1470, 786, 15, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.arc(1516, 786, 15, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.moveTo(1470, 786); g.lineTo(1492, 764); g.lineTo(1516, 786); g.moveTo(1492, 764); g.lineTo(1500, 748); g.stroke();

    // ---- 卧着的牛 ----
    [[1600, 812, 1.0], [1712, 822, 0.88]].forEach(([x, y, sc], i) => {
      g.fillStyle = '#6a4f36';
      g.beginPath(); g.ellipse(x, y, 62 * sc, 28 * sc, 0, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#7d5f42';
      g.beginPath(); g.ellipse(x + 6 * sc, y - 7 * sc, 46 * sc, 15 * sc, -0.08, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#6a4f36';
      g.beginPath(); g.ellipse(x - 58 * sc, y - 8 * sc, 19 * sc, 14 * sc, 0.28, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#d8c8a8';
      g.beginPath(); g.ellipse(x - 64 * sc, y - 14 * sc, 7 * sc, 5 * sc, 0.2, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#2a1e12'; g.lineWidth = 3 * sc;
      g.beginPath(); g.moveTo(x - 70 * sc, y - 18 * sc); g.lineTo(x - 80 * sc, y - 28 * sc); g.stroke();
      g.beginPath(); g.moveTo(x - 64 * sc, y - 18 * sc); g.lineTo(x - 70 * sc, y - 30 * sc); g.stroke();
    });

    // ---- 大榕树：宽树冠、垂下的气根，树下有一圈土台和几个老人 ----
    g.fillStyle = C.tree;
    g.beginPath(); g.moveTo(548, 740); g.bezierCurveTo(536, 660, 546, 600, 542, 540);
    g.bezierCurveTo(560, 600, 574, 660, 566, 740); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(556, 640); g.lineTo(470, 588); g.lineTo(482, 572); g.lineTo(560, 616); g.closePath(); g.fill();
    g.beginPath(); g.moveTo(560, 624); g.lineTo(648, 566); g.lineTo(660, 582); g.lineTo(566, 632); g.closePath(); g.fill();
    [[470, 548, 74, 44], [552, 496, 96, 54], [636, 542, 70, 40], [430, 596, 52, 30],
     [676, 592, 50, 28], [512, 452, 62, 36], [592, 462, 56, 32], [660, 494, 44, 26]].forEach(([bx, by, rx, ry], i) => {
      const wob = Math.sin(t * 0.7 + i * 1.3) * 3.5;
      g.beginPath(); g.ellipse(bx + wob, by, rx, ry, 0.18 - i * 0.09, 0, Math.PI * 2); g.fill();
    });
    // 气根
    g.strokeStyle = '#0c1f1a'; g.lineWidth = 3.5;
    [452, 500, 604, 654].forEach((x, i) => {
      g.beginPath(); g.moveTo(x, 590 + i * 4);
      g.quadraticCurveTo(x + Math.sin(t * 0.9 + i) * 4, 660, x + 2, 726); g.stroke();
    });
    // 土台：只在树根一侧，别压到绳床
    g.fillStyle = '#3a2a1c'; g.beginPath(); g.ellipse(622, 760, 118, 15, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#4a361f'; g.beginPath(); g.ellipse(622, 757, 108, 11, 0, 0, Math.PI * 2); g.fill();

    // 灯：从土屋檐下伸出的铁架挂一盏油灯（在绳床上方，正好照亮两个女人）
    g.strokeStyle = '#221609'; g.lineWidth = 7; g.lineCap = 'round';
    g.beginPath(); g.moveTo(452, 636); g.lineTo(430, 640); g.stroke();
    g.lineWidth = 3.4; g.beginPath(); g.moveTo(430, 640); g.lineTo(430, 660); g.stroke();
    const fl = 1 + 0.12 * Math.sin(t * 11);
    g.fillStyle = '#221609';
    g.beginPath(); g.moveTo(418, 666); g.lineTo(442, 666); g.lineTo(438, 672); g.lineTo(422, 672); g.closePath(); g.fill();
    g.fillRect(414, 700, 32, 7);
    // 玻璃罩
    g.fillStyle = 'rgba(255,206,110,.55)';
    g.fillRect(419, 672, 22, 28);
    g.fillStyle = 'rgba(255,240,190,.45)';
    g.fillRect(423, 676, 14, 20);
    // 顶盖与底座
    g.fillStyle = '#1d1208';
    g.beginPath(); g.moveTo(412, 672); g.lineTo(448, 672); g.lineTo(438, 660); g.lineTo(422, 660); g.closePath(); g.fill();
    g.fillRect(412, 700, 36, 6);
    g.fillStyle = C.lamp; g.beginPath(); g.ellipse(430, 688, 5, 7.5 * fl, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#fff8d0'; g.beginPath(); g.ellipse(430, 690, 2.4, 4.2 * fl, 0, 0, Math.PI * 2); g.fill();

    // 陶罐、柴堆
    g.fillStyle = '#a8613a'; g.beginPath(); g.ellipse(1240, 872, 30, 36, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#7d4326'; g.beginPath(); g.ellipse(1240, 846, 16, 12, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#081426'; g.lineWidth = 3;
    g.beginPath(); g.ellipse(1240, 872, 30, 36, 0, 0, Math.PI * 2); g.stroke();

    // 绳床
    g.fillStyle = '#4a2f1b'; g.fillRect(178, 862, 560, 16);
    g.fillRect(196, 878, 20, 104); g.fillRect(700, 878, 20, 104);
    g.fillStyle = '#7a5530'; g.fillRect(180, 876, 556, 10);
    g.strokeStyle = C.line; g.lineWidth = 4;
    P.roughPath(g, [[176, 858], [742, 858], [742, 882], [176, 882]], { amp: 2.4, seed: sd + 21, closed: true, step: 16 }); g.stroke();

    // 榕树下的水烟壶：一点红炭
    g.fillStyle = '#3a2418'; g.beginPath(); g.ellipse(668, 752, 15, 17, 0, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#5a3a22'; g.fillRect(662, 728, 12, 12);
    g.fillStyle = '#c04a20'; g.beginPath(); g.arc(668, 726, 4, 0, Math.PI * 2); g.fill();
    const hg2 = g.createRadialGradient(668, 726, 1, 668, 726, 26);
    hg2.addColorStop(0, 'rgba(220,110,50,.6)'); hg2.addColorStop(1, 'rgba(220,110,50,0)');
    g.fillStyle = hg2; g.beginPath(); g.arc(668, 726, 26, 0, Math.PI * 2); g.fill();
    g.strokeStyle = 'rgba(200,210,220,.25)'; g.lineWidth = 2.5;
    g.beginPath(); g.moveTo(668, 722);
    g.bezierCurveTo(660 + Math.sin(t * 0.9) * 8, 700, 676, 690, 664 + Math.sin(t * 1.3) * 10, 668); g.stroke();

    // 门口睡着的狗
    g.fillStyle = '#3f2e1e';
    g.beginPath(); g.ellipse(250, 812, 30, 14, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(224, 806, 12, 9, -0.2, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#2a1e12'; g.lineWidth = 2.4;
    g.beginPath(); g.moveTo(278, 812); g.quadraticCurveTo(292, 806, 288, 796); g.stroke();

    // ---- 近景：一辆空着的牛车、一只山羊、几块石头 ----
    // 牛车
    g.fillStyle = '#3a281a';
    g.fillRect(1046, 900, 250, 34);
    g.fillRect(1058, 934, 26, 12);
    g.fillStyle = '#4a3222'; g.fillRect(1050, 884, 240, 22);
    // 车辕
    g.strokeStyle = '#2a1c12'; g.lineWidth = 9; g.lineCap = 'round';
    g.beginPath(); g.moveTo(1056, 912); g.lineTo(946, 952); g.stroke();
    g.beginPath(); g.moveTo(1056, 930); g.lineTo(946, 966); g.stroke();
    // 轮子
    [[1180, 962], [1300, 966]].forEach(([wx, wy]) => {
      g.fillStyle = '#2a1c12'; g.beginPath(); g.arc(wx, wy, 46, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#4a3222'; g.beginPath(); g.arc(wx, wy, 38, 0, Math.PI * 2); g.fill();
      g.fillStyle = '#2a1c12'; g.beginPath(); g.arc(wx, wy, 9, 0, Math.PI * 2); g.fill();
      g.strokeStyle = '#2a1c12'; g.lineWidth = 5;
      for (let k = 0; k < 6; k++) { const a = k / 6 * Math.PI * 2;
        g.beginPath(); g.moveTo(wx, wy); g.lineTo(wx + Math.cos(a) * 36, wy + Math.sin(a) * 36); g.stroke(); }
    });
    // 山羊
    g.fillStyle = '#c8bda6';
    g.beginPath(); g.ellipse(806, 1010, 30, 17, 0, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(780, 996, 12, 12, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = '#8a7f68'; g.lineWidth = 4;
    g.beginPath(); g.moveTo(776, 986); g.lineTo(766, 974); g.stroke();
    [[790, 0], [806, 1], [824, 0]].forEach(([lx, ph]) => {
      g.beginPath(); g.moveTo(lx, 1020); g.lineTo(lx, 1032 + ph); g.stroke();
    });
    // 石头
    g.fillStyle = '#4a3b2a';
    [[286, 1042, 34, 14], [392, 1058, 22, 10], [176, 1064, 26, 11]].forEach(([rx, ry, rw, rh]) => {
      g.beginPath(); g.ellipse(rx, ry, rw, rh, 0, 0, Math.PI * 2); g.fill();
    });

    // 屋里的灯（窗洞）：点上去，给它一块暖色
    g.fillStyle = 'rgba(255,214,120,.9)';
    g.fillRect(112, 720, 70, 96);
    g.fillStyle = 'rgba(255,240,190,.35)'; g.fillRect(96, 704, 102, 128);
    g.restore();
  }

  // ---------- 背影人物 ----------
  const shadeHex = (hex, k) => P.rgb(P.hex(hex).map(v => Math.max(0, Math.min(255, v * k))), 1);

  function womanBack(g, x, seatY, s, scarf, skin, gesture = 0) {
    const hip = seatY - 6 * s, sh = seatY - 112 * s, headY = sh - 30 * s;
    const dark = shadeHex(scarf, 0.62);
    // 脖子
    g.fillStyle = shadeHex(skin, 0.8); g.fillRect(x - 8 * s, headY + 18 * s, 16 * s, 18 * s);
    // 左臂（画面左，垂着）
    g.lineCap = 'round';
    g.strokeStyle = C.line; g.lineWidth = 19 * s;
    g.beginPath(); g.moveTo(x - 36 * s, sh + 12 * s); g.quadraticCurveTo(x - 52 * s, hip - 42 * s, x - 45 * s, hip - 6 * s); g.stroke();
    g.strokeStyle = dark; g.lineWidth = 15 * s;
    g.beginPath(); g.moveTo(x - 36 * s, sh + 12 * s); g.quadraticCurveTo(x - 52 * s, hip - 42 * s, x - 45 * s, hip - 6 * s); g.stroke();
    // 右臂（比划的那条）：抬起来时肘往外撇
    const hx = x + 45 * s + 16 * s * gesture;
    const hy = (hip - 6 * s) + (sh - 14 * s - (hip - 6 * s)) * gesture;
    const cx = x + 52 * s + 22 * s * gesture, cy = lerp(hip - 42 * s, sh + 6 * s, gesture);
    g.strokeStyle = C.line; g.lineWidth = 19 * s;
    g.beginPath(); g.moveTo(x + 36 * s, sh + 12 * s); g.quadraticCurveTo(cx, cy, hx, hy); g.stroke();
    g.strokeStyle = dark; g.lineWidth = 15 * s;
    g.beginPath(); g.moveTo(x + 36 * s, sh + 12 * s); g.quadraticCurveTo(cx, cy, hx, hy); g.stroke();
    // 躯干
    g.fillStyle = scarf;
    g.beginPath();
    g.moveTo(x - 42 * s, hip);
    g.lineTo(x - 39 * s, sh + 20 * s);
    g.quadraticCurveTo(x - 33 * s, sh + 1 * s, x - 15 * s, sh);
    g.lineTo(x + 15 * s, sh);
    g.quadraticCurveTo(x + 33 * s, sh + 1 * s, x + 39 * s, sh + 20 * s);
    g.lineTo(x + 42 * s, hip);
    g.closePath(); g.fill();
    g.strokeStyle = C.line; g.lineWidth = 3.6 * s; g.stroke();
    // 肩上的披巾边
    g.strokeStyle = dark; g.lineWidth = 5 * s; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x - 34 * s, sh + 16 * s); g.quadraticCurveTo(x, sh + 26 * s, x + 34 * s, sh + 16 * s); g.stroke();
    // 背中线
    g.strokeStyle = shadeHex(scarf, 0.78); g.lineWidth = 3 * s;
    g.beginPath(); g.moveTo(x, sh + 30 * s); g.lineTo(x, hip - 6 * s); g.stroke();
    // 头巾垂在背上
    g.fillStyle = dark;
    g.beginPath();
    g.moveTo(x - 19 * s, headY - 2 * s);
    g.bezierCurveTo(x - 25 * s, sh + 14 * s, x - 21 * s, sh + 38 * s, x - 10 * s, sh + 42 * s);
    g.lineTo(x + 10 * s, sh + 42 * s);
    g.bezierCurveTo(x + 21 * s, sh + 38 * s, x + 25 * s, sh + 14 * s, x + 19 * s, headY - 2 * s);
    g.closePath(); g.fill();
    g.strokeStyle = C.line; g.lineWidth = 3 * s; g.stroke();
    // 头（说话时轻轻侧一点）
    const tilt = -0.09 * gesture;
    g.save(); g.translate(x, headY + 6 * s); g.rotate(tilt); g.translate(-x, -(headY + 6 * s));
    g.fillStyle = scarf;
    g.beginPath(); g.ellipse(x, headY + 6 * s, 22 * s, 25 * s, 0, 0, Math.PI * 2); g.fill();
    g.strokeStyle = C.line; g.lineWidth = 3.8 * s; g.stroke();
    // 头巾受光的一侧
    g.strokeStyle = P.rgb(P.hex(scarf).map(v => Math.min(255, v * 1.45)), 1);
    g.lineWidth = 4 * s;
    g.beginPath(); g.arc(x, headY + 6 * s, 19 * s, -2.5, -0.7); g.stroke();
    // 耳环
    g.fillStyle = '#f2c53a';
    g.beginPath(); g.arc(x - 21 * s, headY + 15 * s, 3.4 * s, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.arc(x + 21 * s, headY + 15 * s, 3.4 * s, 0, Math.PI * 2); g.fill();
    g.restore();
    // 两只手
    g.fillStyle = skin;
    g.beginPath(); g.ellipse(x - 45 * s, hip - 2 * s, 8 * s, 10 * s, 0.2, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.ellipse(hx, hy, 9 * s, 8 * s, -0.3, 0, Math.PI * 2); g.fill();
    g.strokeStyle = C.line; g.lineWidth = 2.6 * s; g.stroke();
  }

  function kidBack(g, x, groundY, s, phase, col, skin) {
    const sw = Math.sin(phase), sw2 = Math.sin(phase + Math.PI);
    g.fillStyle = col;
    g.beginPath();
    g.moveTo(x - 15 * s, groundY - 54 * s); g.lineTo(x + 15 * s, groundY - 54 * s);
    g.lineTo(x + 12 * s, groundY - 12 * s); g.lineTo(x - 12 * s, groundY - 12 * s);
    g.closePath(); g.fill();
    g.lineWidth = 8 * s; g.strokeStyle = col; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x - 6 * s, groundY - 14 * s); g.lineTo(x + 10 * s * sw, groundY); g.stroke();
    g.beginPath(); g.moveTo(x + 6 * s, groundY - 14 * s); g.lineTo(x - 10 * s * sw, groundY); g.stroke();
    g.lineWidth = 5.5 * s; g.strokeStyle = skin;
    g.beginPath(); g.moveTo(x - 14 * s, groundY - 48 * s); g.lineTo(x - 21 * s - 7 * s * sw2, groundY - 28 * s); g.stroke();
    g.beginPath(); g.moveTo(x + 14 * s, groundY - 48 * s); g.lineTo(x + 21 * s + 7 * s * sw2, groundY - 28 * s); g.stroke();
    g.fillStyle = skin; g.beginPath(); g.arc(x, groundY - 64 * s, 10.5 * s, 0, Math.PI * 2); g.fill();
    g.fillStyle = '#180f08'; g.beginPath(); g.arc(x, groundY - 68 * s, 10.8 * s, Math.PI * 1.03, Math.PI * 2.02); g.fill();
  }

  return {
    draw(c, lt, t) {
      // 相机只由本段的 cam 关键帧算出来；场景矢量重画，推近不会糊
      const era = ERAS.find(x => t >= x.t0 && t < x.t1) || ERAS[ERAS.length - 1];
      const cam = (era && era.cam) ? CAM.at(era.cam, lt) : { x: 960, y: 540, z: 1, r: 0 };
      c.save();
      c.fillStyle = C.sky0; c.fillRect(0, 0, W, H);
      c.save();
      CAM.apply(c, cam);

      // 孩子跑向村口：整支片子一条连续的时间线，四镜都在同一个世界里
      const p = clamp((t - 1.2) / 11.4, 0, 1), pe = p * p * (3 - 2 * p);

      const b = P.scratch('vgBase'), bg = b.getContext('2d');
      bg.clearRect(0, 0, W, H); base(bg, t);

      const isSky = (x, y) => y < 546;
      const isMid = (x, y) => y >= 546 && y < 700;
      const isGround = (x, y) => y >= 700;

      P.strokes(c, b, { cell: 15, len: 70, width: 9, angle, seed: 11, t, boil: 0, outline: 0.72, outlineMix: 0.4, palette, mask: isSky });
      P.strokes(c, b, { cell: 12, len: 38, width: 7, angle, seed: 21, t, boil: 0, outline: 0.8, outlineMix: 0.38, palette, mask: isMid });
      P.strokes(c, b, { cell: 11, len: 54, width: 8, angle, seed: 31, t, boil: 0, outline: 0.85, outlineMix: 0.44, palette, mask: isGround });
      P.strokes(c, b, { cell: 9, len: 19, width: 5, angle, seed: 41, t, boil: 0, outline: 0.45, outlineMix: 0.3, palette, jitterCol: 24 });

      // 道具层
      const Pr = P.scratch('vgProps'), pg = Pr.getContext('2d'); pg.clearRect(0, 0, W, H);
      props(pg, t);
      pg.save(); pg.globalCompositeOperation = 'source-atop';
      P.strokes(pg, Pr, { cell: 7, len: 13, width: 4.5, seed: 7, t, boil: 0, outline: 0.4, outlineMix: 0.3, jitterCol: 30, alphaMask: true,
        angle: (x, y) => (y < 700 ? -0.6 : Math.atan2(VP[1] - y, VP[0] - x)) });
      pg.restore();
      c.drawImage(Pr, 0, 0);

      // 月亮与星
      {
        const mg = c.createRadialGradient(1690, 138, 8, 1690, 138, 130);
        mg.addColorStop(0, 'rgba(249,239,198,.55)'); mg.addColorStop(1, 'rgba(249,239,198,0)');
        c.fillStyle = mg; c.beginPath(); c.arc(1690, 138, 130, 0, Math.PI * 2); c.fill();
        c.fillStyle = C.moon; c.beginPath(); c.arc(1690, 138, 50, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#e6d8a2'; c.beginPath(); c.arc(1672, 126, 12, 0, Math.PI * 2); c.fill();
        c.beginPath(); c.arc(1710, 156, 8, 0, Math.PI * 2); c.fill();
        c.strokeStyle = 'rgba(140,180,190,.55)'; c.lineWidth = 5;
        c.beginPath(); c.arc(1690, 138, 58, 0, Math.PI * 2); c.stroke();
      }
      stars.forEach(([x, y, r], k) => {
        const tw = 0.7 + 0.4 * Math.sin(t * 4 + k * 1.6);
        c.fillStyle = 'rgba(255,233,160,.45)'; c.beginPath(); c.arc(x, y, r * 2 * tw, 0, Math.PI * 2); c.fill();
        c.fillStyle = C.star; c.beginPath(); c.arc(x, y, r * 0.7 * tw, 0, Math.PI * 2); c.fill();
      });

      // 母题①：屋檐灯的晕，一圈圈向外扩
      c.save(); c.globalCompositeOperation = 'lighter'; c.lineCap = 'round';
      for (let k = 0; k < 3; k++) {
        const ph = ((t * 0.5 + k / 3) % 1), rad = 40 + ph * 150;
        c.strokeStyle = `rgba(255,236,150,${0.28 * (1 - ph)})`;
        c.lineWidth = 16; c.setLineDash([24, 15]); c.lineDashOffset = -t * 50;
        c.beginPath(); c.arc(430, 686, rad, 0, Math.PI * 2); c.stroke();
      }
      c.setLineDash([]); c.restore();

      // 人物层
      const L = P.scratch('vgChars'), lg = L.getContext('2d'); lg.clearRect(0, 0, W, H);
      // 比划：左手边的女人每隔一拍抬一次手
      const beat = (t - 3.75) / 0.46875;
      const gst = Math.max(0, Math.sin(Math.PI * 2 * beat * 0.5)) * (t > 3.6 ? 1 : 0);
      runningKids(lg, t, p, pe);
      // 榕树下的三个老人
      [[572, 762, 0.44, '#57506e'], [628, 766, 0.48, '#7a5a3a'], [682, 762, 0.42, '#4a5a4c']].forEach(([x, y, s2, col]) => {
        womanBack(lg, x, y, s2, col, C.skin, 0);
      });
      womanBack(lg, 320, 866, 1.05, C.scarf[0], C.skin, gst);
      womanBack(lg, 500, 864, 0.98, C.scarf[1], C.skin, 0);
      // 右边那个女人手里的钢杯
      {
        const tx = 500 - 45 * 0.98, ty = 864 - 6 * 0.98 - 2;
        lg.fillStyle = '#8f9498'; lg.fillRect(tx - 4, ty - 11, 9, 14);
        lg.fillStyle = '#cfd6da'; lg.fillRect(tx - 3, ty - 10, 3, 12);
        lg.strokeStyle = C.line; lg.lineWidth = 1.6;
        lg.strokeRect(tx - 4, ty - 11, 9, 14);
      }
      lg.save(); lg.globalCompositeOperation = 'source-atop';
      P.strokes(lg, L, { cell: 7, len: 14, width: 5, seed: 5, t, boil: 0, outline: 0, jitterCol: 26, alphaMask: true,
        angle: (x, y) => -Math.PI / 2 + 0.3 * Math.sin(y * 0.02) });
      lg.restore();
      c.drawImage(L, 0, 0);

      // 母题②：灯焰跳动，火苗一会儿高一会儿低
      {
        const fl = 1 + 0.18 * Math.sin(t * 13) + 0.08 * Math.sin(t * 23.7);
        c.save(); c.globalCompositeOperation = 'lighter';
        const fg = c.createRadialGradient(430, 684, 2, 430, 684, 110);
        fg.addColorStop(0, 'rgba(255,246,200,.85)'); fg.addColorStop(0.4, 'rgba(255,200,90,.32)'); fg.addColorStop(1, 'rgba(255,200,90,0)');
        c.fillStyle = fg; c.beginPath(); c.arc(430, 684, 110, 0, Math.PI * 2); c.fill();
        c.fillStyle = 'rgba(255,208,106,.55)';
        c.beginPath(); c.ellipse(430, 682 - 3 * fl, 8, 14 * fl, 0, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#fff8d8';
        c.beginPath(); c.ellipse(430, 684 - 2 * fl, 3.4, 7 * fl, 0, 0, Math.PI * 2); c.fill();
        c.restore();
      }

      // 火星（灶膛）
      c.save(); c.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 20; i++) {
        const ph = ((t * 0.3 + i * 0.137) % 1);
        const x = 1188 + Math.sin(i * 2.7 + t) * 26 + ph * 30, y = 900 - ph * 280;
        c.fillStyle = `rgba(255,150,60,${(1 - ph) * 0.8})`;
        c.beginPath(); c.arc(x, y, 2.4 * (1 - ph * 0.5), 0, Math.PI * 2); c.fill();
      }
      c.restore();

      // 萤火虫：树间和巷子口慢慢飘
      c.save(); c.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 16; i++) {
        const fx = 300 + (i * 97) % 1300 + Math.sin(t * 0.6 + i * 1.7) * 34;
        const fy = 700 + ((i * 53) % 260) + Math.cos(t * 0.8 + i * 2.1) * 26;
        const blink = 0.35 + 0.65 * Math.max(0, Math.sin(t * 1.7 + i * 2.3));
        c.fillStyle = `rgba(255,236,150,${0.75 * blink})`;
        c.beginPath(); c.arc(fx, fy, 2.6, 0, Math.PI * 2); c.fill();
        c.fillStyle = `rgba(255,236,150,${0.18 * blink})`;
        c.beginPath(); c.arc(fx, fy, 9, 0, Math.PI * 2); c.fill();
      }
      c.restore();

      c.restore();
      c.restore();
    },
  };

  // 三个孩子从巷子中段跑向村口，越跑越小；最后在村口站住
  function runningKids(lg, t, p, pe) {
    const run = 1 - pe * 0.75;
    const kids = [
      { x0: 880, x1: 930, y0: 800, y1: 706, s0: 0.92, s1: 0.40, col: '#c9552e', off: 0 },
      { x0: 998, x1: 972, y0: 784, y1: 700, s0: 0.82, s1: 0.36, col: '#d9b04a', off: 1.9 },
      { x0: 1092, x1: 1004, y0: 792, y1: 704, s0: 0.78, s1: 0.34, col: '#7fa8c8', off: 3.4 },
    ];
    kids.forEach(k => {
      const x = lerp(k.x0, k.x1, pe), y = lerp(k.y0, k.y1, pe), s = lerp(k.s0, k.s1, pe);
      kidBack(lg, x, y, s, t * 3.2 * run + k.off, k.col, C.skin);
    });
    // 小土狗跟在最后
    const dx = lerp(1160, 1046, pe), dy = lerp(806, 706, pe), ds = lerp(1, 0.42, pe);
    lg.fillStyle = '#b08a5c';
    lg.beginPath(); lg.ellipse(dx, dy, 26 * ds, 13 * ds, 0, 0, Math.PI * 2); lg.fill();
    lg.beginPath(); lg.arc(dx + 28 * ds, dy - 12 * ds, 10 * ds, 0, Math.PI * 2); lg.fill();
    lg.strokeStyle = '#b08a5c'; lg.lineWidth = 4 * ds;
    [[-14, 0], [-4, 1], [8, 0]].forEach(([ox, ph]) => {
      lg.beginPath(); lg.moveTo(dx + ox * ds, dy + 10 * ds);
      lg.lineTo(dx + ox * ds + 6 * ds * Math.sin(t * 9 * run + ph), dy + 22 * ds); lg.stroke();
    });
    // 一个孩子从油灯前跑过（第三镜的主动作），只在这几秒出现
    if (t > 7.4 && t < 11.4) {
      const q = (t - 7.4) / 4.0;
      const rx = lerp(1060, 160, q), ry = 806;
      kidBack(lg, rx, ry, 1.05, t * 9, '#c9552e', C.skin);
    }
  }
})();

// 四镜共用同一套绘制：id 分开，qa.py / renderSolo 才能按段量
SCENES['vg_01'] = __VG_VILLAGE;
SCENES['vg_02'] = __VG_VILLAGE;
SCENES['vg_03'] = __VG_VILLAGE;
SCENES['vg_04'] = __VG_VILLAGE;
