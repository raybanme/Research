// 8-bit 像素村夜（材料层迁移：240×135 低分辨率＋14 色板＋逐部件 1px 黑边＋步进动画）
// 构图与前两段都不同：横向卷轴式侧视图，地平线低，人物站在同一条基线上。
SCENES['px_village'] = (() => {
  const W = 1920, H = 1080, P = PAINT, { clamp } = U;
  const LW = 240, LH = 135, SC = 8;

  const PAL = {
    n0: '#0a1020', n1: '#132238', n2: '#1e3550', n3: '#2d4d6b',
    moon: '#f6ecc0', star: '#ffeaa0', win: '#ffcf6a', winD: '#d99a3a',
    roof: '#a8492a', roofD: '#7a3018', mud: '#8a5a34', mudD: '#5e3d22',
    grd: '#5a4030', grdD: '#3b2a1c', dust: '#7a5a3c',
    skin: '#c08a52', red: '#b83a2a', yel: '#e0b43c', grn: '#2a6b45', grnD: '#17442c',
    blk: '#08080c', wht: '#e8e0c8',
  };
  const low = () => P.cached('pxv_low', LW, LH, () => {});   // 只用来拿一块 240×135 的底
  let buf = null;
  const getBuf = () => (buf = buf || (() => { const k = document.createElement('canvas'); k.width = LW; k.height = LH; return k; })());

  // 1px 黑边的实心块（逐部件描边 = NES 精灵的内轮廓）
  function box(g, x, y, w, h, col) {
    g.fillStyle = PAL.blk; g.fillRect(Math.round(x) - 1, Math.round(y) - 1, w + 2, h + 2);
    g.fillStyle = col; g.fillRect(Math.round(x), Math.round(y), w, h);
  }

  function pxCircle(g, cx, cy, r, col) {
    g.fillStyle = col;
    for (let y = -r; y <= r; y++) for (let x = -r; x <= r; x++)
      if (x * x + y * y <= r * r + r * 0.4) g.fillRect(cx + x, cy + y, 1, 1);
  }

  // ---------- 静态底 ----------
  function sky(g, t) {
    g.fillStyle = PAL.n0; g.fillRect(0, 0, LW, 44);
    g.fillStyle = PAL.n1; g.fillRect(0, 44, LW, 30);
    g.fillStyle = PAL.n2; g.fillRect(0, 74, LW, 30);
    // 两段交界做棋盘抖动（NES 唯一能做的渐变）
    g.fillStyle = PAL.n1;
    for (let x = 0; x < LW; x++) for (let y = 42; y < 46; y++) if ((x + y) % 2) g.fillRect(x, y, 1, 1);
    g.fillStyle = PAL.n2;
    for (let x = 0; x < LW; x++) for (let y = 72; y < 77; y++) if ((x + y) % 2) g.fillRect(x, y, 1, 1);
    // 星：一颗颗像素，各自闪
    [[18, 12], [46, 26], [72, 8], [104, 18], [132, 6], [158, 30], [186, 14], [220, 34], [94, 40], [206, 52]].forEach(([x, y], k) => {
      if (Math.sin(t * 2.4 + k * 1.9) > -0.55) { g.fillStyle = PAL.star; g.fillRect(x, y, 1, 1); if (k % 3 === 0) { g.fillStyle = 'rgba(255,234,160,.45)'; g.fillRect(x - 1, y, 1, 1); g.fillRect(x + 1, y, 1, 1); } }
    });
    // 月亮：带坑的像素圆
    pxCircle(g, 198, 24, 10, PAL.moon);
    pxCircle(g, 194, 20, 2, '#e2d6a4'); pxCircle(g, 202, 29, 2, '#e2d6a4'); pxCircle(g, 199, 25, 1, '#d8c894');
  }

  function village(g, t) {
    // 远山
    g.fillStyle = PAL.n3;
    for (let x = 0; x < LW; x += 1) {
      const h = 14 + Math.round(6 * Math.sin(x * 0.035) + 4 * Math.sin(x * 0.09 + 1));
      g.fillRect(x, 96 - h, 1, h + 4);
    }
    // 土屋：墙＋屋顶＋亮窗
    const huts = [[6, 62, 40, 34], [52, 70, 32, 26], [96, 58, 44, 38], [150, 68, 34, 28], [190, 60, 46, 36]];
    huts.forEach(([x, top, w, h], i) => {
      const base = 100;
      box(g, x, top + 10, w, base - top - 10, i % 2 ? PAL.mud : PAL.mudD);
      // 屋顶：底边与墙齐、逐行收到尖，1px 黑边
      const rh = 13;
      for (let k = 0; k < rh; k++) {
        const inset = Math.round((rh - 1 - k) * (w / 2 + 7) / (rh - 1));
        g.fillStyle = PAL.blk; g.fillRect(x - 7 + inset, top + k, Math.max(1, w + 14 - 2 * inset), 1);
      }
      for (let k = 1; k < rh - 1; k++) {
        const inset = Math.round((rh - 1 - k) * (w / 2 + 7) / (rh - 1));
        g.fillStyle = i % 2 ? PAL.roof : PAL.roofD; g.fillRect(x - 6 + inset, top + k, Math.max(1, w + 12 - 2 * inset), 1);
      }
      // 檐下一道深影
      g.fillStyle = PAL.blk; g.fillRect(x, top + rh - 1, w, 1);
      // 门窗
      const wx = x + Math.floor(w * 0.34), wy = top + 18;
      const lit = Math.sin(t * 3.1 + i * 2.2) > -0.82;
      box(g, wx, wy, 6, 6, lit ? PAL.win : PAL.winD);
      if (lit) { g.fillStyle = PAL.winD; g.fillRect(wx + 2, wy, 1, 6); g.fillRect(wx, wy + 3, 6, 1); }
      // 烟
      if (i % 2 === 0) { g.fillStyle = 'rgba(120,140,170,.35)'; for (let k = 0; k < 4; k++) { const q = (t * 0.5 + k * 0.25) % 1; g.fillRect(x + w - 8 + Math.round(Math.sin(q * 6) * 2), top + 6 - Math.round(q * 16), 2, 2); } }
    });
    // 树：长在两间土屋之间，树干接到地面
    box(g, 90, 78, 5, 30, PAL.mudD);
    pxCircle(g, 92, 72, 11, PAL.blk);
    pxCircle(g, 92, 72, 10, PAL.grnD);
    pxCircle(g, 85, 66, 6, PAL.blk); pxCircle(g, 85, 66, 5, PAL.grn);
    pxCircle(g, 99, 67, 6, PAL.blk); pxCircle(g, 99, 67, 5, PAL.grn);
    // 水井
    box(g, 66, 104, 12, 8, PAL.mud); box(g, 68, 106, 8, 4, PAL.blk);
    // 灯柱
    box(g, 196, 62, 3, 42, PAL.mudD);
    box(g, 189, 58, 12, 8, PAL.blk);
    box(g, 191, 60, 8, 4, PAL.win);
  }

  function ground(g, t) {
    g.fillStyle = PAL.grd; g.fillRect(0, 100, LW, 35);
    g.fillStyle = PAL.grdD; g.fillRect(0, 100, LW, 3);
    // 土路上的石块与车辙
    g.fillStyle = PAL.dust;
    [[10, 112], [30, 120], [58, 116], [88, 124], [120, 114], [152, 122], [180, 116], [214, 126], [200, 110]].forEach(([x, y]) => g.fillRect(x, y, 2, 1));
    g.fillStyle = 'rgba(255,207,106,.06)';
    pxCircle(g, 196, 122, 11, 'rgba(255,207,106,.06)');
  }

  // ---------- 精灵 ----------
  // 小孩：背面，跑步三帧步进
  function kid(g, x, feetY, frame, shirt) {
    const up = frame % 3;                       // 0 1 2 步进
    const bob = up === 1 ? 0 : 1;
    const by = feetY - 15 + bob;
    g.fillStyle = PAL.blk; g.fillRect(x - 1, by - 1, 9, 7);
    g.fillStyle = shirt; g.fillRect(x, by, 7, 6);
    // 腿
    g.fillStyle = PAL.blk;
    if (up === 0) { g.fillRect(x + 1, by + 6, 2, 5); g.fillRect(x + 5, by + 6, 2, 5); }
    else if (up === 1) { g.fillRect(x, by + 6, 3, 4); g.fillRect(x + 5, by + 6, 3, 4); }
    else { g.fillRect(x + 1, by + 6, 2, 4); g.fillRect(x + 6, by + 6, 2, 5); }
    // 头（背面：黑发）
    g.fillStyle = PAL.blk; g.fillRect(x + 1, by - 5, 6, 6);
    g.fillStyle = PAL.skin; g.fillRect(x + 2, by - 1, 4, 2);
    g.fillStyle = '#1a1208'; g.fillRect(x + 1, by - 6, 6, 3);
    // 手臂
    g.fillStyle = PAL.skin;
    if (up === 0) { g.fillRect(x - 1, by + 1, 1, 4); g.fillRect(x + 7, by + 1, 1, 4); }
    else if (up === 1) { g.fillRect(x - 1, by, 1, 4); g.fillRect(x + 7, by + 2, 1, 3); }
    else { g.fillRect(x - 1, by + 2, 1, 4); g.fillRect(x + 7, by, 1, 4); }
  }

  // 女人：坐在绳床上，背面（脖子、头巾后脑、耳环、手撑在膝上）
  function seatedWoman(g, x, seatY, scarf, bob) {
    const hip = seatY + bob;                    // 臀部坐在床沿
    // 身体（背面）
    g.fillStyle = PAL.blk; g.fillRect(x, hip - 15, 12, 15);
    g.fillStyle = scarf; g.fillRect(x + 1, hip - 14, 10, 13);
    // 脖子
    g.fillStyle = PAL.skin; g.fillRect(x + 4, hip - 18, 4, 3);
    // 头
    g.fillStyle = PAL.blk; g.fillRect(x + 1, hip - 26, 10, 9);
    g.fillStyle = scarf; g.fillRect(x + 2, hip - 25, 8, 7);
    // 头巾垂到背
    g.fillStyle = scarf; g.fillRect(x, hip - 15, 2, 9); g.fillRect(x + 10, hip - 15, 2, 9);
    // 耳环
    g.fillStyle = PAL.yel; g.fillRect(x + 1, hip - 21, 1, 1); g.fillRect(x + 10, hip - 21, 1, 1);
    // 手撑在膝上
    g.fillStyle = PAL.skin; g.fillRect(x - 2, hip - 4, 2, 3); g.fillRect(x + 12, hip - 4, 2, 3);
  }

  function cot(g) {
    box(g, 22, 118, 62, 3, PAL.mud);
    box(g, 24, 121, 3, 9, PAL.mudD); box(g, 78, 121, 3, 9, PAL.mudD);
    g.fillStyle = PAL.mudD; for (let i = 0; i < 12; i++) g.fillRect(25 + i * 5, 118, 1, 2);
  }

  function dog(g, x, feetY, t) {
    const step = Math.sin(t * 9) > 0 ? 0 : 1;
    g.fillStyle = PAL.blk; g.fillRect(x - 1, feetY - 8, 12, 6);
    g.fillStyle = '#9a7a4e'; g.fillRect(x, feetY - 7, 10, 4);
    g.fillStyle = PAL.blk; g.fillRect(x + 8, feetY - 12, 7, 7);
    g.fillStyle = '#9a7a4e'; g.fillRect(x + 9, feetY - 11, 5, 5);
    g.fillStyle = PAL.blk; g.fillRect(x + 1, feetY - 3, 2, 3); g.fillRect(x + 6, feetY - 3, 2, 3);
    g.fillStyle = '#9a7a4e'; g.fillRect(x + 1, feetY - 3 + step, 2, 3); g.fillRect(x + 6, feetY - 2 - step, 2, 3);
    // 尾巴
    g.fillStyle = '#9a7a4e'; g.fillRect(x - 3, feetY - 9 - step, 3, 1);
  }

  return {
    draw(c, lt, t) {
      const b = getBuf(), g = b.getContext('2d');
      g.imageSmoothingEnabled = false;
      g.clearRect(0, 0, LW, LH);
      sky(g, t);
      village(g, t);
      ground(g, t);

      cot(g);
      seatedWoman(g, 30, 120, PAL.red, Math.sin(t * 1.4) > 0 ? 0 : 1);
      seatedWoman(g, 54, 120, '#2b5f8a', Math.sin(t * 1.4 + 1.2) > 0 ? 0 : 1);

      // 三个孩子，跑步步进（12fps 的「几张图交替」）
      const fr = Math.floor(t * 12);
      kid(g, 112 + ((t * 9) % 26), 128, fr, PAL.yel);
      kid(g, 138 + ((t * 9) % 26), 128, fr + 1, PAL.red);
      kid(g, 165 + ((t * 9) % 26), 128, fr + 2, PAL.wht);

      dog(g, 200, 130, t);

      // 火塘：石块围一圈，火苗两帧跳
      const f2 = Math.floor(t * 10) % 2;
      g.fillStyle = PAL.blk; g.fillRect(80, 125, 19, 6);
      g.fillStyle = PAL.mudD; g.fillRect(81, 126, 17, 4);
      g.fillStyle = PAL.winD; g.fillRect(84, 123 + f2, 2, 4); g.fillRect(91, 121 + f2, 2, 5);
      g.fillStyle = PAL.win; g.fillRect(87, 118 - f2, 3, 9);
      g.fillStyle = '#fff0b0'; g.fillRect(88, 123, 1, 3);
      // 火星像素
      for (let k = 0; k < 5; k++) { const q = (t * 0.4 + k * 0.2) % 1; g.fillStyle = `rgba(255,190,90,${1 - q})`; g.fillRect(88 + Math.round(Math.sin(k + t) * 2), 118 - Math.round(q * 16), 1, 1); }

      // 萤火虫
      for (let k = 0; k < 7; k++) {
        const x = 30 + k * 30 + Math.sin(t * 1.1 + k) * 10, y = 106 + Math.cos(t * 1.4 + k * 2) * 8;
        if (Math.sin(t * 3 + k * 2.5) > -0.3) { g.fillStyle = PAL.yel; g.fillRect(Math.round(x), Math.round(y), 1, 1); }
      }

      // 放大到全幅，关闭插值
      c.save();
      c.imageSmoothingEnabled = false;
      c.drawImage(b, 0, 0, LW, LH, 0, 0, W, H);
      c.restore();

      // 极轻的扫描线，压住大面积纯色，别让它读成一张放大图
      c.save(); c.globalAlpha = 0.07; c.fillStyle = '#000';
      for (let y = 0; y < H; y += 4) c.fillRect(0, y, W, 1);
      c.restore();
    },
  };
})();
