// 马蒂斯剪纸式村夜（材料层迁移：剪刀折线＋钉纸投影＋水粉刷痕）
// 构图：正面平铺的横向纸带，无透视。屋顶是一整条锯齿剪影；前台左边绳床上坐着两个女人，
// 右边两个女人凑在一起说话（本片的主动作），中景孩子在院子里踢球。
SCENES['mt_village'] = (() => {
  const W = 1920, H = 1080, TAU = Math.PI * 2, P = PAINT, { lerp } = U;
  const cut = P.cut;
  const C = {
    navy: '#16324f', navy2: '#1d4566', green: '#1c5c43', green2: '#2a7a58',
    ter: '#c05a34', ter2: '#a3482a', ochre: '#c98a3e', ochre2: '#a56a2c',
    cream: '#f4ecd8', yel: '#f2c53a', red: '#c8322a', pink: '#e8739a', black: '#141414',
    lantern: '#ffd873', skin: '#b8784c', blue: '#2b5fa8', deep: '#0f2438',
  };
  const shadow = (c, fn) => { c.save(); c.shadowColor = 'rgba(6,14,26,.42)'; c.shadowOffsetX = 6; c.shadowOffsetY = 7; c.shadowBlur = 4; fn(); c.restore(); };
  const placed = (c, path, x, y, rot, sx, sy, col) => { c.save(); c.translate(x, y); c.rotate(rot); c.scale(sx, sy); c.fillStyle = col; c.fill(path); c.restore(); };
  const disc = (x, y, r, seed) => cut(Array.from({ length: 22 }, (_, k) => [x + Math.cos(k / 22 * TAU) * r, y + Math.sin(k / 22 * TAU) * r]), seed, 16, 2.4);

  function capsule(A, th, L, w) {
    const d = [Math.sin(th), -Math.cos(th)], n = [-d[1], d[0]], T = [A[0] + d[0] * (L - w / 2), A[1] + d[1] * (L - w / 2)], pts = [];
    pts.push([A[0] + n[0] * w * 0.42, A[1] + n[1] * w * 0.42]);
    pts.push([A[0] + d[0] * L * 0.5 + n[0] * w * 0.55, A[1] + d[1] * L * 0.5 + n[1] * w * 0.55]);
    for (let k = 0; k <= 6; k++) { const a = Math.atan2(n[1], n[0]) - k / 6 * Math.PI; pts.push([T[0] + Math.cos(a) * w / 2, T[1] + Math.sin(a) * w / 2]); }
    pts.push([A[0] + d[0] * L * 0.5 - n[0] * w * 0.55, A[1] + d[1] * L * 0.5 - n[1] * w * 0.55]);
    pts.push([A[0] - n[0] * w * 0.42, A[1] - n[1] * w * 0.42]);
    return pts;
  }
  function frond(len, width, lobes, seed, bend) {
    const r = U.rng(seed), p = new Path2D(), sp = u => [Math.sin(u * 1.5) * bend * len * 0.28, -u * len];
    p.addPath(cut(capsule(sp(0), bend * 0.2, len, width * 0.22), seed, 16, 2));
    const n = Math.round(lobes * 2);
    for (let k = 0; k < n; k++) {
      const u = 0.1 + 0.8 * k / Math.max(1, n - 1), side = k % 2 ? 1 : -1, A = sp(u);
      const th = side * (1.0 - 0.5 * u) + bend * 0.2 + (r() - 0.5) * 0.22;
      const L = width * (1.0 - 0.45 * u) * (0.8 + r() * 0.3), w = width * (0.32 - 0.11 * u);
      p.addPath(cut(capsule(A, th, L, w), seed + k * 11, 15, 1.8));
    }
    return p;
  }
  const cache = {};
  const frondPath = (k, len, wd, lobes, bend) => cache['f' + k] || (cache['f' + k] = frond(len, wd, lobes, k * 7 + 3, bend));
  const starPath = (k, r0, r1, n) => cache['s' + k] || (cache['s' + k] = (() => {
    const r = U.rng(k * 31 + 5), pts = [];
    for (let i = 0; i < n * 2; i++) { const a = i / (n * 2) * TAU + (r() - 0.5) * 0.22, rr = (i % 2 ? r1 : r0) * (0.72 + r() * 0.5); pts.push([Math.cos(a) * rr, Math.sin(a) * rr]); }
    return cut(pts, k * 17, 13, 1.8);
  })());

  // 屋顶：一整条锯齿剪影
  const ROOF = [[-10, 522], [0, 470], [72, 462], [98, 420], [152, 414], [178, 452], [252, 448],
    [282, 404], [342, 398], [368, 440], [432, 436], [462, 392], [522, 386], [550, 428], [612, 424],
    [642, 380], [702, 374], [730, 416], [792, 412], [822, 368], [882, 362], [910, 404], [972, 400],
    [1002, 356], [1062, 350], [1090, 392], [1152, 388], [1182, 344], [1242, 338], [1270, 380],
    [1332, 376], [1362, 332], [1422, 326], [1450, 368], [1512, 364], [1542, 320], [1602, 314],
    [1630, 356], [1692, 352], [1722, 308], [1782, 302], [1810, 344], [1872, 340], [1902, 300],
    [1930, 296], [1930, 522]];

  const bg = () => P.cached('mtv_bg', W, H, (g) => {
    g.fillStyle = C.navy; g.fill(cut([[-4, -4], [W + 4, -4], [W + 4, 336], [-4, 336]], 1, 26, 2.5));
    g.fillStyle = C.navy2; g.fill(cut([[-4, 208], [W + 4, 200], [W + 4, 548], [-4, 556]], 2, 26, 2.5));
    // 屋顶剪影
    shadow(g, () => { g.fillStyle = C.ter; g.fill(cut(ROOF, 3, 26, 2.6)); });
    // 剪影下的一道深影，把屋顶和院子分开
    g.fillStyle = C.deep; g.fill(cut([[-4, 506], [W + 4, 500], [W + 4, 534], [-4, 540]], 4, 24, 2.2));
    // 屋面上开几个亮窗
    [[150, 448], [470, 430], [700, 414], [1010, 396], [1370, 372], [1560, 356], [1740, 348]].forEach(([x, y], i) => {
      g.fillStyle = C.lantern; g.fill(cut([[x, y], [x + 44, y - 1], [x + 44, y + 30], [x, y + 31]], 20 + i, 14, 1.6));
      g.fillStyle = C.black; g.fill(cut([[x + 19, y], [x + 24, y], [x + 24, y + 30], [x + 19, y + 30]], 30 + i, 12, 1.4));
    });
    // 烟囱
    [[300, 388], [860, 352], [1300, 322], [1660, 296]].forEach(([x, y], i) => {
      g.fillStyle = C.ter2; g.fill(cut([[x, y], [x + 26, y - 4], [x + 26, y + 46], [x, y + 46]], 40 + i, 14, 1.6));
      g.fillStyle = C.black; g.fill(cut([[x - 3, y - 6], [x + 29, y - 10], [x + 29, y + 2], [x - 3, y + 6]], 45 + i, 12, 1.4));
    });

    // 院子
    g.fillStyle = C.green; g.fill(cut([[-4, 528], [W + 4, 520], [W + 4, 774], [-4, 782]], 5, 26, 2.5));
    // 前景台地
    g.fillStyle = C.ochre; g.fill(cut([[-4, 762], [W + 4, 756], [W + 4, H + 4], [-4, H + 4]], 6, 26, 2.5));
    g.fillStyle = C.black; g.fill(cut([[-4, 756], [W + 4, 750], [W + 4, 778], [-4, 784]], 7, 22, 2));
    // 台地上铺一张草席，两个说话的女人站在上面
    g.fillStyle = C.ochre2;
    g.fill(cut([[1180, 1006], [1560, 998], [1572, 1042], [1192, 1050]], 8, 22, 2.4));
    g.fillStyle = '#8a5624';
    for (let i = 0; i < 12; i++) g.fillRect(1200 + i * 32, 1008, 6, 38);
  });

  const gouache = () => P.cached('mtv_g', W, H, (g) => {
    const r = U.rng(77); g.lineCap = 'round';
    for (let i = 0; i < 2200; i++) {
      const x = r() * W, y = r() * H, a = -0.2 + (r() - 0.5) * 0.6, L = 50 + r() * 220;
      g.strokeStyle = r() < 0.5 ? `rgba(255,250,238,${0.04 + r() * 0.06})` : `rgba(0,0,0,${0.03 + r() * 0.05})`;
      g.lineWidth = 5 + r() * 15;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * L, y + Math.sin(a) * L); g.stroke();
    }
  });

  // ---------- 剪纸人物 ----------
  function head(g, x, cy, r, cloth, seed) {
    const pts = [];
    for (let k = 0; k < 14; k++) { const a = k / 14 * TAU; pts.push([x + Math.cos(a) * r, cy + Math.sin(a) * r * 1.1]); }
    g.fillStyle = cloth; g.fill(cut(pts, seed, 12, 1.8));
  }

  function womanSeated(g, x, seatY, s, cloth, skin, seed) {
    const hip = seatY - 4 * s, sh = seatY - 104 * s, headY = sh - 26 * s;
    head(g, x, headY + 6 * s, 23 * s, cloth, seed + 1);
    // 头巾垂背
    g.fillStyle = cloth;
    g.fill(cut([[x - 20 * s, headY + 6 * s], [x - 26 * s, sh + 16 * s], [x - 14 * s, sh + 32 * s], [x + 14 * s, sh + 32 * s],
      [x + 26 * s, sh + 16 * s], [x + 20 * s, headY + 6 * s]], seed + 2, 14, 2));
    // 躯干
    g.fill(cut([[x - 42 * s, hip], [x - 39 * s, sh + 14 * s], [x - 17 * s, sh], [x + 17 * s, sh],
      [x + 39 * s, sh + 14 * s], [x + 42 * s, hip]], seed + 3, 16, 2));
    // 手臂
    g.lineWidth = 15 * s; g.lineCap = 'round'; g.strokeStyle = cloth;
    g.beginPath(); g.moveTo(x - 35 * s, sh + 12 * s); g.quadraticCurveTo(x - 49 * s, hip - 44 * s, x - 42 * s, hip - 6 * s); g.stroke();
    g.beginPath(); g.moveTo(x + 35 * s, sh + 12 * s); g.quadraticCurveTo(x + 49 * s, hip - 44 * s, x + 42 * s, hip - 6 * s); g.stroke();
    g.fillStyle = skin;
    g.beginPath(); g.ellipse(x - 42 * s, hip - 2 * s, 8 * s, 10 * s, 0.2, 0, TAU); g.fill();
    g.beginPath(); g.ellipse(x + 42 * s, hip - 2 * s, 8 * s, 10 * s, -0.2, 0, TAU); g.fill();
    g.fillStyle = C.yel;
    g.beginPath(); g.arc(x - 21 * s, headY + 16 * s, 3.6 * s, 0, TAU); g.fill();
    g.beginPath(); g.arc(x + 21 * s, headY + 16 * s, 3.6 * s, 0, TAU); g.fill();
  }

  // 站着的女人，背面；lean>0 往右倾，两个人头凑在一起
  function womanStanding(g, x, feetY, s, cloth, skin, lean, seed) {
    const hip = feetY - 120 * s, sh = feetY - 250 * s, headY = sh - 26 * s;
    g.save(); g.translate(x, feetY); g.rotate(lean); g.translate(-x, -feetY);
    g.fillStyle = cloth;
    // 长裙：下摆张开
    g.fill(cut([[x - 40 * s, feetY], [x - 30 * s, hip + 20 * s], [x - 34 * s, sh + 20 * s], [x - 14 * s, sh],
      [x + 14 * s, sh], [x + 34 * s, sh + 22 * s], [x + 30 * s, hip + 20 * s], [x + 44 * s, feetY]], seed, 18, 2.2));
    // 头巾垂背
    g.fill(cut([[x - 20 * s, headY + 4 * s], [x - 28 * s, sh + 34 * s], [x - 12 * s, sh + 52 * s], [x + 12 * s, sh + 52 * s],
      [x + 28 * s, sh + 34 * s], [x + 20 * s, headY + 4 * s]], seed + 1, 14, 2));
    head(g, x, headY + 6 * s, 21 * s, cloth, seed + 2);
    // 手在身前比划
    g.lineWidth = 13 * s; g.lineCap = 'round'; g.strokeStyle = cloth;
    const dx = lean > 0 ? 1 : -1;
    g.beginPath(); g.moveTo(x + 30 * s * dx, sh + 40 * s); g.lineTo(x + 56 * s * dx, sh + 74 * s); g.stroke();
    g.fillStyle = skin;
    g.beginPath(); g.arc(x + 56 * s * dx, sh + 74 * s, 8 * s, 0, TAU); g.fill();
    g.fillStyle = C.yel;
    g.beginPath(); g.arc(x + 20 * s, headY + 16 * s, 3.4 * s, 0, TAU); g.fill();
    g.beginPath(); g.arc(x - 20 * s, headY + 16 * s, 3.4 * s, 0, TAU); g.fill();
    g.restore();
  }

  function kidBack(g, x, y, s, col, ph, seed) {
    const sw = Math.sin(ph);
    g.fillStyle = col;
    g.fill(cut([[x - 15 * s, y], [x - 14 * s, y - 52 * s], [x - 6 * s, y - 60 * s], [x + 6 * s, y - 60 * s],
      [x + 14 * s, y - 52 * s], [x + 15 * s, y]], seed, 14, 1.8));
    g.lineWidth = 6 * s; g.strokeStyle = col; g.lineCap = 'round';
    g.beginPath(); g.moveTo(x - 6 * s, y - 4 * s); g.lineTo(x - 6 * s + 11 * s * sw, y + 2 * s); g.stroke();
    g.beginPath(); g.moveTo(x + 6 * s, y - 4 * s); g.lineTo(x + 6 * s - 11 * s * sw, y + 2 * s); g.stroke();
    head(g, x, y - 70 * s, 10 * s, C.skin, seed + 1);
    g.fillStyle = C.black; g.beginPath(); g.arc(x, y - 74 * s, 10.6 * s, Math.PI, TAU); g.fill();
  }

  function well(g, cx, cy) {
    shadow(g, () => { g.fillStyle = C.cream; g.fill(disc(cx, cy, 62, 91)); });
    g.fillStyle = C.deep; g.fill(disc(cx, cy - 6, 44, 92));
    g.fillStyle = '#2f7f8c'; g.fill(disc(cx, cy - 8, 34, 93));
    g.fillStyle = C.black;
    g.fill(cut([[cx - 66, cy - 6], [cx - 52, cy - 6], [cx - 52, cy - 150], [cx - 66, cy - 150]], 94, 12, 1.5));
    g.fill(cut([[cx + 52, cy - 6], [cx + 66, cy - 6], [cx + 66, cy - 150], [cx + 52, cy - 150]], 95, 12, 1.5));
    g.fill(cut([[cx - 74, cy - 168], [cx + 74, cy - 168], [cx + 74, cy - 150], [cx - 74, cy - 150]], 96, 12, 1.5));
    g.fillStyle = C.ter; g.fill(cut([[cx - 14, cy - 128], [cx + 14, cy - 128], [cx + 10, cy - 100], [cx - 10, cy - 100]], 97, 10, 1.4));
    g.strokeStyle = C.black; g.lineWidth = 3;
    g.beginPath(); g.moveTo(cx, cy - 168); g.lineTo(cx, cy - 128); g.stroke();
  }

  return {
    draw(c, lt, t) {
      c.drawImage(bg(), 0, 0);

      // 星
      [[300, 90, 28, 0], [520, 158, 20, 1], [760, 66, 25, 2], [1150, 104, 31, 3], [1390, 58, 18, 4],
        [1700, 170, 22, 5], [1880, 92, 26, 6], [960, 186, 16, 7]].forEach(([x, y, r, k]) => {
        const sc = 0.82 + 0.24 * Math.sin(t * 3.2 + k * 1.7);
        shadow(c, () => placed(c, starPath(k, r, r * 0.4, 5 + (k % 3)), x, y, t * (k % 2 ? 0.5 : -0.4), sc, sc, C.yel));
      });
      // 剪纸月牙
      shadow(c, () => { c.fillStyle = C.cream; c.fill(disc(1590, 116, 56, 9)); });
      c.fillStyle = C.navy; c.fill(disc(1618, 98, 48, 10));

      // 风筝
      {
        const kx = 1040 + Math.sin(t * 0.6) * 56, ky = 210 + Math.sin(t * 1.1) * 16;
        shadow(c, () => {
          c.fillStyle = C.pink;
          c.fill(cut([[kx, ky - 36], [kx + 30, ky], [kx, ky + 36], [kx - 30, ky]], 51, 12, 1.6));
          c.fillStyle = C.yel; c.fill(cut([[kx - 4, ky - 12], [kx + 4, ky - 12], [kx + 4, ky + 12], [kx - 4, ky + 12]], 52, 10, 1.3));
        });
        for (let i = 0; i < 5; i++) {
          const q = (i + 1) / 6, tx = kx - q * 34 + Math.sin(t * 2.4 + i * 0.9) * 10, ty = ky + 36 + q * 120;
          shadow(c, () => { c.fillStyle = i % 2 ? C.yel : C.cream; c.fill(cut([[tx, ty], [tx + 8, ty + 6], [tx, ty + 13], [tx - 8, ty + 6]], 60 + i, 9, 1.2)); });
        }
      }

      // 中景：井、孩子踢球、陶罐
      well(c, 1010, 742);
      {
        const bx = 742 + Math.sin(t * 1.4) * 44, by = 768 - Math.abs(Math.sin(t * 3.4)) * 56;
        shadow(c, () => { c.fillStyle = C.cream; c.beginPath(); c.arc(bx, by, 20, 0, TAU); c.fill();
          c.fillStyle = C.red; c.beginPath(); c.arc(bx, by, 20, -0.5, 0.9); c.fill(); });
      }
      shadow(c, () => { c.fillStyle = C.ter; c.fill(cut([[520, 700], [566, 694], [572, 752], [514, 758]], 81, 14, 1.8)); });
      shadow(c, () => { c.fillStyle = C.cream; c.fill(cut([[600, 712], [634, 706], [640, 748], [596, 754]], 82, 12, 1.6)); });

      // 灯笼：挂在左屋檐下，正对着绳床
      {
        const lx = 268, ly = 646;
        for (let k = 0; k < 3; k++) {
          const ph = ((t * 0.5 + k / 3) % 1), r = 40 + ph * 92;
          c.save(); c.globalAlpha = 0.42 * (1 - ph); c.strokeStyle = C.lantern; c.lineWidth = 9;
          c.beginPath(); c.arc(lx, ly, r, 0, TAU); c.stroke(); c.restore();
        }
        c.save(); c.strokeStyle = C.black; c.lineWidth = 4;
        c.beginPath(); c.moveTo(lx, 522); c.lineTo(lx, 566); c.stroke(); c.restore();
        shadow(c, () => { c.fillStyle = C.lantern; c.fill(cut([[lx - 26, 566], [lx + 26, 566], [lx + 30, 660], [lx - 30, 660]], 71, 14, 1.8)); });
        c.fillStyle = C.black; c.fill(cut([[lx - 10, 660], [lx + 10, 660], [lx + 6, 676], [lx - 6, 676]], 72, 8, 1.2));
        c.fillStyle = 'rgba(255,216,115,.45)'; c.beginPath(); c.arc(lx, ly + 24, 34 + Math.sin(t * 4) * 4, 0, TAU); c.fill();
      }

      // 剪纸树
      [[64, 1090, 440, 140, 3.2, 0.3, 0], [1852, 1090, 420, 132, 3.0, -0.28, 1.7]].forEach(([x, y, len, wd, lobes, bend, ph], k) => {
        const rot = Math.sin(t * 1.9 + ph) * 0.07, sx = 0.95 + 0.05 * Math.sin(t * 2.6 + ph);
        shadow(c, () => placed(c, frondPath(k, len, wd, lobes, bend), x, y, rot, sx, 1, C.green2));
      });

      // 人物层
      const L = P.scratch('mtvChars'), lg = L.getContext('2d'); lg.clearRect(0, 0, W, H);

      // 中景：两个孩子追球
      shadow(lg, () => kidBack(lg, 590, 768, 0.8, C.yel, t * 2.2, 220));
      shadow(lg, () => kidBack(lg, 678, 764, 0.76, C.pink, t * 2.2 + 2.1, 230));

      // 前景：绳床＋两个坐着的女人
      shadow(lg, () => { lg.fillStyle = C.black; lg.fill(cut([[236, 902], [700, 898], [702, 920], [234, 924]], 90, 20, 2)); });
      lg.fillStyle = C.ochre2;
      for (let i = 0; i < 22; i++) lg.fillRect(250 + i * 20, 904, 3, 14);
      shadow(lg, () => {
        lg.fillStyle = C.black;
        lg.fill(cut([[252, 920], [272, 920], [274, 1040], [254, 1040]], 92, 14, 1.8));
        lg.fill(cut([[664, 916], [684, 916], [686, 1034], [666, 1034]], 93, 14, 1.8));
      });
      shadow(lg, () => womanSeated(lg, 340, 902, 1.0, C.red, C.skin, 200));
      shadow(lg, () => womanSeated(lg, 546, 900, 0.95, C.blue, C.skin, 210));

      // 前景右：两个凑在一起说话的女人（主动作）
      const lean = Math.sin(t * 0.9) * 0.045;
      shadow(lg, () => womanStanding(lg, 1330, 1046, 1.0, C.blue, C.skin, 0.10 + lean, 240));
      shadow(lg, () => womanStanding(lg, 1508, 1046, 0.96, C.red, C.skin, -0.10 - lean, 250));

      P.roughen(L, [180, 700, 1720, 1080], { freq: 0.03, amp: 7, key: 'mtv' });
      shadow(c, () => c.drawImage(L, 0, 0));

      c.save(); c.globalCompositeOperation = 'overlay'; c.drawImage(gouache(), 0, 0); c.restore();

      // 飘落的纸屑
      for (let i = 0; i < 5; i++) {
        const q = (t * 0.14 + i * 0.21) % 1;
        const x = 300 + i * 330 + Math.sin(t * 1.5 + i) * 40, y = lerp(-40, 1080, q);
        shadow(c, () => placed(c, starPath(20 + i, 12, 5, 4), x, y, t * (1 + i * 0.2), Math.cos(t * 4 + i), 1, i % 2 ? C.cream : C.yel));
      }
    },
  };
})();
