const SIZE = 480;
const CENTER = SIZE / 2;
const RADIUS = SIZE / 2 - 2;

const canvas = document.getElementById("clockCanvas");
const ctx = canvas.getContext("2d");
const menuOverlay = document.getElementById("menuOverlay");
const menuGrid = document.getElementById("menuGrid");
const btnMode = document.getElementById("btnMode");
const btnShuffle = document.getElementById("btnShuffle");
const btnMenu = document.getElementById("btnMenu");
const btnPopout = document.getElementById("btnPopout");

// 描画ヘルパー
function rect(c, x, y, w, h, fill, stroke, lw = 2) {
  if (fill) { c.fillStyle = fill; c.fillRect(x, y, w, h); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.strokeRect(x, y, w, h); }
}
function circle(c, x, y, r, fill, stroke, lw = 2) {
  c.beginPath(); c.arc(x, y, r, 0, Math.PI * 2);
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); }
}
function line(c, x1, y1, x2, y2, stroke, lw = 2) {
  c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2);
  c.strokeStyle = stroke; c.lineWidth = lw; c.stroke();
}
function poly(c, pts, fill, stroke, lw = 2) {
  c.beginPath();
  pts.forEach((p, i) => (i === 0 ? c.moveTo(p[0], p[1]) : c.lineTo(p[0], p[1])));
  c.closePath();
  if (fill) { c.fillStyle = fill; c.fill(); }
  if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); }
}

// ============================================================
// 代表10本パック（Python版と同じ480x480座標系）
// ============================================================
const GAMES = [
  {
    name: "SPACE-DUEL",
    draw(c, t) {
      rect(c, 0, 0, SIZE, SIZE, "#000806");
      const glow = "#aaffdc", dim = "#328c6e";
      for (let i = 0; i < 24; i++) {
        if ((Math.floor(t * 6) + i) % 5 !== 0)
          rect(c, (i * 97 + 31) % SIZE, (i * 67 + 43) % SIZE, 2, 2, dim);
      }
      const sr = 16 + Math.sin(t * 8) * 3;
      for (let k = 0; k < 8; k++) {
        const a = k * (Math.PI / 4) + t * 0.7;
        line(c, CENTER - Math.cos(a) * sr, CENTER - Math.sin(a) * sr,
                CENTER + Math.cos(a) * sr, CENTER + Math.sin(a) * sr, glow, 2);
      }
      const a1 = t * 0.85, x1 = CENTER + Math.cos(a1) * 145, y1 = CENTER + Math.sin(a1) * 145, ang1 = a1 + Math.PI / 2;
      poly(c, [
        [x1 + Math.cos(ang1) * 18, y1 + Math.sin(ang1) * 18],
        [x1 + Math.cos(ang1 + 2.6) * 12, y1 + Math.sin(ang1 + 2.6) * 12],
        [x1 + Math.cos(ang1 - 2.6) * 12, y1 + Math.sin(ang1 - 2.6) * 12],
      ], null, glow, 2);
      const a2 = t * 0.85 + Math.PI + 0.35, x2 = CENTER + Math.cos(a2) * 155, y2 = CENTER + Math.sin(a2) * 155, ang2 = a2 + Math.PI / 2;
      poly(c, [
        [x2 + Math.cos(ang2) * 16, y2 + Math.sin(ang2) * 16],
        [x2 + Math.cos(ang2 + 2.2) * 16, y2 + Math.sin(ang2 + 2.2) * 16],
        [x2 + Math.cos(ang2 - 2.2) * 16, y2 + Math.sin(ang2 - 2.2) * 16],
      ], null, "#ffffb4", 2);
      for (let k = 0; k < 3; k++) {
        const p = (t * 1.4 + k * 0.33) % 1;
        circle(c, x1 + (x2 - x1) * p, y1 + (y2 - y1) * p, 3, glow);
      }
    }
  },
  {
    name: "FALL-BLOCK",
    draw(c, t) {
      rect(c, 0, 0, SIZE, SIZE, "#0c0c1a");
      const cell = 22, cols = 10, rows = 16, ox = CENTER - (cols * cell) / 2, oy = 62;
      rect(c, ox - 4, oy - 4, cols * cell + 8, rows * cell + 8, "#000", "#8c96be", 4);
      const shapes = [
        [[[0,0],[1,0],[2,0],[3,0]], "#00f0f0"],
        [[[0,0],[1,0],[0,1],[1,1]], "#f0f000"],
        [[[1,0],[0,1],[1,1],[2,1]], "#b432f0"],
        [[[1,0],[2,0],[0,1],[1,1]], "#3ce650"],
        [[[0,0],[1,0],[1,1],[2,1]], "#f0323c"],
        [[[0,0],[0,1],[1,1],[2,1]], "#3264fa"],
        [[[2,0],[0,1],[1,1],[2,1]], "#f59628"],
      ];
      const cyc = t % 12, clearing = cyc > 10.2, filled = Math.min(6, Math.floor(cyc / 1.7) + 2);
      for (let r = rows - filled; r < rows; r++) {
        for (let col = 0; col < cols; col++) {
          if (r < rows - 2 && (r * 7 + col * 3) % 5 === 0) continue;
          let color = shapes[(r + col * 2) % shapes.length][1];
          if (clearing && r >= rows - 2) color = Math.floor(t * 16) % 2 === 0 ? "#fff" : "#282828";
          rect(c, ox + col * cell + 1, oy + r * cell + 1, cell - 2, cell - 2, color);
        }
      }
      const pi = Math.floor(t / 1.6) % shapes.length;
      const [cells, pcol] = shapes[pi];
      const dr = Math.floor(((t % 1.6) / 1.6) * (rows - filled - 1));
      const tc = 2 + (pi * 3) % 5;
      cells.forEach(([cx, cy]) => rect(c, ox + (tc + cx) * cell + 1, oy + (dr + cy) * cell + 1, cell - 2, cell - 2, pcol));
    }
  },
  {
    name: "TINY-HOUSE",
    draw(c, t) {
      rect(c, 0, 0, SIZE, SIZE, "#192341");
      poly(c, [[80,145],[240,65],[400,145]], "#8c4132");
      rect(c, 95, 145, 290, 250, "#d7c39b", "#5a3723", 5);
      [225, 310].forEach(fy => rect(c, 95, fy, 290, 8, "#734628"));
      rect(c, 115, 200, 70, 24, "#4682d2");
      rect(c, 120, 282, 55, 27, "#784b2d");
      rect(c, 132, 262, 28, 20, "#c8c8be");
      rect(c, 136, 266, 20, 12, Math.floor(t * 3) % 2 === 0 ? "#50ff78" : "#28b45a");
      rect(c, 120, 368, 65, 24, "#b43c3c");
      rect(c, 245, 360, 40, 32, "#413732");
      rect(c, 250, 365, 26, 19, ["#78d2ff","#ffb478","#8cffaa"][Math.floor(t * 4) % 3]);
      const py = [392, 309, 224][Math.floor(t / 4) % 3];
      const px = 165 + Math.sin(t * 1.4) * 95;
      circle(c, px, py - 28, 6, "#ffd2af");
      rect(c, px - 6, py - 22, 12, 14, "#326ee6");
      const dx = 205 + Math.cos(t * 2.2) * 80;
      rect(c, dx - 8, 380, 16, 8, "#c37837");
    }
  },
  {
    name: "WIRE-MAZE",
    draw(c, t) {
      rect(c, 0, 0, SIZE, SIZE, "#000600");
      const wire = "#78ff8c", dim = "#287832";
      const step = Math.floor(t / 1.2), frac = (t % 1.2) / 1.2;
      const depths = [220, 155, 105, 68, 42];
      const zoom = 1 + (frac > 0.82 ? 0.08 : 0);
      [[0,0],[SIZE,0],[0,SIZE],[SIZE,SIZE]].forEach(([x,y]) => line(c, x, y, CENTER, CENTER, dim, 1));
      depths.forEach((r, i) => {
        const rr = r * zoom;
        rect(c, CENTER - rr, CENTER - rr, rr * 2, rr * 2, null, wire, i < 2 ? 2 : 1);
      });
      if (step % 4 === 2) {
        rect(c, CENTER - 28, CENTER + 18, 56, 34, null, "#ffe650", 2);
        line(c, CENTER - 28, CENTER + 30, CENTER + 28, CENTER + 30, "#ffe650", 2);
      }
      rect(c, 105, 385, 270, 50, "#000e00", wire, 2);
    }
  },
  {
    name: "DOT-EATER",
    draw(c, t) {
      rect(c, 0, 0, SIZE, SIZE, "#00000e");
      [62, 132, 200].forEach(r => rect(c, CENTER - r, CENTER - r, r * 2, r * 2, null, "#2341ff", 5));
      for (let i = 0; i < 18; i++) {
        const a = i * (Math.PI * 2 / 18);
        circle(c, CENTER + Math.cos(a) * 166, CENTER + Math.sin(a) * 166, 4, "#ffd2aa");
      }
      const pa = (t * 0.95) % (Math.PI * 2);
      const px = CENTER + Math.cos(pa) * 166, py = CENTER + Math.sin(pa) * 166;
      const mouth = 0.25 + Math.abs(Math.sin(t * 14)) * 0.5;
      const dir = pa + Math.PI / 2;
      c.beginPath(); c.moveTo(px, py);
      c.arc(px, py, 18, dir + mouth, dir + Math.PI * 2 - mouth);
      c.closePath(); c.fillStyle = "#ffe600"; c.fill();
      ["#ff2828", "#ffa0dc", "#00e6ff"].forEach((col, idx) => {
        const ga = pa - 0.65 - idx * 0.42;
        const gx = CENTER + Math.cos(ga) * 166, gy = CENTER + Math.sin(ga) * 166;
        circle(c, gx, gy, 14, col);
        rect(c, gx - 14, gy, 28, 13, col);
        circle(c, gx - 5, gy - 3, 3, "#fff"); circle(c, gx + 5, gy - 3, 3, "#fff");
      });
    }
  },
  {
    name: "UFO-INV",
    draw(c, t) {
      rect(c, 0, 0, SIZE, SIZE, "#040410");
      const ux = ((t * 90) % (SIZE + 140)) - 70;
      circle(c, ux, 70, 14, "#ff283c");
      const ox = Math.sin(t * 1.4) * 55, oy = (t % 12) * 6;
      const cols = ["#ff5078", "#50ff8c", "#50c8ff", "#ffdc50"];
      for (let r = 0; r < 4; r++) {
        for (let col = 0; col < 7; col++) {
          const x = 95 + col * 48 + ox, y = 100 + r * 34 + oy;
          rect(c, x - 10, y - 6, 20, 12, cols[r]);
          rect(c, x - 6, y - 10, 12, 4, cols[r]);
        }
      }
      [125, 240, 355].forEach(tx => rect(c, tx - 22, 340, 44, 18, "#46f05a"));
      const sx = CENTER + Math.sin(t * 2.1) * 120;
      rect(c, sx - 16, 390, 32, 14, "#50ff64");
      const ly = 380 - ((t * 340) % 320);
      rect(c, sx - 2, ly, 4, 16, "#ffff8c");
    }
  },
  {
    name: "WORLD-TREE",
    draw(c, t) {
      rect(c, 0, 0, SIZE, 275, "#469bf5");
      rect(c, 0, 275, SIZE, SIZE - 275, "#3caf46");
      rect(c, CENTER - 24, 175, 48, 110, "#875a32");
      circle(c, CENTER, 135, 85, "#2da555");
      circle(c, CENTER, 135, 65, "#5ad26e");
      circle(c, CENTER, 115, 14 + Math.abs(Math.sin(t * 4)) * 8, "#fff596");
      for (let i = 0; i < 12; i++) {
        const a = t * 0.9 + i * 0.55;
        circle(c, CENTER + Math.cos(a) * (95 + (i % 3) * 30), 145 + Math.sin(a * 1.4) * 55, 4, i % 2 === 0 ? "#ffe678" : "#a0ebff");
      }
      const bx = ((t * 65) % (SIZE + 180)) - 90;
      ["#6e4bc3", "#3296dc", "#e13741", "#46c882"].forEach((col, i) => {
        const px = bx - i * 32, py = 335 + (Math.floor(t * 6 + i) % 2 === 0 ? -3 : 0);
        rect(c, px - 8, py - 24, 16, 12, "#ffd7b4");
        rect(c, px - 9, py - 12, 18, 16, col);
      });
    }
  },
  {
    name: "LCD-WATCH",
    draw(c, t) {
      rect(c, 0, 0, SIZE, SIZE, "#afb99b");
      const ink = "#1e231c", ghost = "#9ea88c";
      rect(c, 55, 75, 370, 330, null, ink, 4);
      const step = Math.floor(t * 4.5) % 8;
      [85, 120, 155].forEach((r, idx) => {
        for (let k = 0; k < 8; k++) {
          const a = (195 + k * 21) * Math.PI / 180;
          circle(c, CENTER + Math.cos(a) * r, 330 + Math.sin(a) * r, 8, (k + idx * 3) % 8 === step ? ink : ghost);
        }
      });
      circle(c, CENTER, 273, 18, ink);
      rect(c, CENTER - 16, 291, 32, 64, ink);
      const ay = step % 2 === 0 ? 305 : 325;
      line(c, CENTER - 16, 305, CENTER - 80, ay, ink, 9);
      line(c, CENTER + 16, 305, CENTER + 80, ay, ink, 9);
    }
  },
  {
    name: "RED-TREASURE",
    draw(c, t) {
      rect(c, 0, 0, SIZE, SIZE, "#000");
      for (let x = 60; x < 420; x += 72) rect(c, x, 125, 48, 150, "#4b0000", "#a50a0a", 2);
      const scroll = Math.floor(t * 95);
      for (let gx = -(scroll % 36); gx < SIZE + 36; gx += 36) rect(c, gx, 335, 34, 40, "#a50a0a", "#ff1919", 2);
      rect(c, 310, 295, 50, 40, "#4b0000", "#ff1919", 3);
      const wx = 145 + Math.abs(Math.sin(t * 1.8)) * 95;
      const wy = 335 - Math.abs(Math.sin(t * 3.6)) * 55;
      rect(c, wx - 16, wy - 36, 32, 36, "#ff1919");
      rect(c, wx - 12, wy - 48, 26, 14, "#a50a0a", "#ff1919", 2);
    }
  },
  {
    name: "FACE-FISH",
    draw(c, t) {
      rect(c, 0, 0, SIZE, 360, "#124458");
      rect(c, 0, 360, SIZE, SIZE - 360, "#877350");
      [95, 130, 355, 390].forEach(wx => line(c, wx, 360, wx + Math.sin(t * 2.2 + wx) * 14, 220, "#2d914b", 8));
      for (let i = 0; i < 8; i++) {
        const by = 355 - ((t * 70 + i * 48) % 280);
        circle(c, 345 + Math.sin(t * 4 + i) * 12, by, 5, null, "#afebff", 2);
      }
      const fx = CENTER + Math.sin(t * 1.1) * 45, fy = 245 + Math.cos(t * 1.7) * 22;
      const tail = Math.sin(t * 8) * 10;
      poly(c, [[fx + 36, fy], [fx + 76, fy - 24 + tail], [fx + 76, fy + 24 + tail]], "#7da59b");
      c.save(); c.translate(fx, fy); c.scale(1.4, 0.9); circle(c, 0, 0, 32, "#91b9af", "#466964", 2); c.restore();
      circle(c, fx - 20, fy, 22, "#e1c3a5");
      circle(c, fx - 28, fy - 5, 3, "#19191e"); circle(c, fx - 10, fy - 5, 3, "#19191e");
      circle(c, fx - 19, fy + 9, Math.floor(t * 5) % 2 === 0 ? 5 : 2, "#9b4141");
    }
  }
];

// ============================================================
// 状態管理（開いた瞬間にランダム選出）
// ============================================================
let currentIdx = Math.floor(Math.random() * GAMES.length);
let autoMode = true;
let gameStartTime = performance.now();
let lastMinute = new Date().getMinutes();

// 画面アイコン付きメニューを自動生成（ミニCanvasに1フレーム描画）
function buildMenu() {
  menuGrid.innerHTML = "";
  GAMES.forEach((g, idx) => {
    const item = document.createElement("div");
    item.className = "menu-item" + (idx === currentIdx ? " selected" : "");
    const thumb = document.createElement("canvas");
    thumb.width = 96; thumb.height = 96;
    const tctx = thumb.getContext("2d");
    tctx.save();
    tctx.scale(96 / SIZE, 96 / SIZE);
    g.draw(tctx, 2.5); // 動きのある瞬間を切り取ってアイコン化
    tctx.restore();

    const label = document.createElement("span");
    label.textContent = g.name;
    item.appendChild(thumb);
    item.appendChild(label);
    item.addEventListener("click", () => {
      currentIdx = idx;
      autoMode = false;
      gameStartTime = performance.now();
      updateUI();
      menuOverlay.classList.remove("open");
    });
    menuGrid.appendChild(item);
  });
}

function updateUI() {
  btnMode.textContent = autoMode ? "AUTO (1m)" : "LOCKED";
  btnMode.classList.toggle("active", autoMode);
  document.querySelectorAll(".menu-item").forEach((el, i) => {
    el.classList.toggle("selected", i === currentIdx);
  });
}

// ボタンイベント
btnMode.addEventListener("click", () => {
  autoMode = !autoMode;
  updateUI();
});
btnShuffle.addEventListener("click", () => {
  let next = currentIdx;
  while (next === currentIdx && GAMES.length > 1) {
    next = Math.floor(Math.random() * GAMES.length);
  }
  currentIdx = next;
  gameStartTime = performance.now();
  updateUI();
});
btnMenu.addEventListener("click", () => {
  menuOverlay.classList.toggle("open");
});
canvas.addEventListener("click", () => {
  currentIdx = (currentIdx + 1) % GAMES.length;
  gameStartTime = performance.now();
  updateUI();
});
btnPopout.addEventListener("click", () => {
  window.open(
    "popup.html?popout=1",
    "retro_clock_win",
    "width=456,height=510,menubar=no,toolbar=no,location=no,status=no"
  );
});
if (new URLSearchParams(location.search).get("popout") === "1") {
  btnPopout.style.display = "none";
}

// 時計のオーバーレイ描画
function drawClockOverlay(now) {
  for (let h = 0; h < 12; h++) {
    const a = (h * 30 - 90) * Math.PI / 180;
    const x1 = CENTER + Math.cos(a) * (RADIUS - 20), y1 = CENTER + Math.sin(a) * (RADIUS - 20);
    const x2 = CENTER + Math.cos(a) * (RADIUS - 6), y2 = CENTER + Math.sin(a) * (RADIUS - 6);
    line(ctx, x1, y1, x2, y2, "#000", 5);
    line(ctx, x1, y1, x2, y2, "#f5f5f5", 3);
  }
  const sec = now.getSeconds() + now.getMilliseconds() / 1000;
  const min = now.getMinutes() + sec / 60;
  const hour = (now.getHours() % 12) + min / 60;

  function hand(angleDeg, len, back, w) {
    const a = (angleDeg - 90) * Math.PI / 180;
    const x1 = CENTER - Math.cos(a) * back, y1 = CENTER - Math.sin(a) * back;
    const x2 = CENTER + Math.cos(a) * len, y2 = CENTER + Math.sin(a) * len;
    line(ctx, x1, y1, x2, y2, "#000", w + 4);
    line(ctx, x1, y1, x2, y2, "#fff", w);
  }
  hand(hour * 30, 120, 16, 7);
  hand(min * 6, 175, 20, 5);

  const sa = (sec * 6 - 90) * Math.PI / 180;
  line(ctx, CENTER - Math.cos(sa) * 26, CENTER - Math.sin(sa) * 26,
            CENTER + Math.cos(sa) * 190, CENTER + Math.sin(sa) * 190, "#000", 5);
  line(ctx, CENTER - Math.cos(sa) * 26, CENTER - Math.sin(sa) * 26,
            CENTER + Math.cos(sa) * 190, CENTER + Math.sin(sa) * 190, "#ff692d", 3);
  circle(ctx, CENTER, CENTER, 7, "#ff692d");
}

function drawTitle(title, localT) {
  if (localT >= 8.0) return;
  if (localT > 6.5 && Math.floor(localT * 10) % 2 === 0) return;
  ctx.font = "bold 20px Consolas, Menlo, monospace";
  const tw = ctx.measureText(title).width;
  const tx = CENTER - tw / 2, ty = 52;
  rect(ctx, tx - 10, ty - 18, tw + 20, 26, "#000", "#ffdc50", 2);
  ctx.fillStyle = "#fff5a0";
  ctx.fillText(title, tx, ty + 2);
}

// メインループ
function render(nowMs) {
  const now = new Date();
  if (autoMode && now.getMinutes() !== lastMinute) {
    lastMinute = now.getMinutes();
    currentIdx = (currentIdx + 1) % GAMES.length;
    gameStartTime = nowMs;
    updateUI();
  }

  const localT = (nowMs - gameStartTime) / 1000;
  ctx.clearRect(0, 0, SIZE, SIZE);

  ctx.save();
  ctx.beginPath();
  ctx.arc(CENTER, CENTER, RADIUS, 0, Math.PI * 2);
  ctx.clip();

  const game = GAMES[currentIdx];
  game.draw(ctx, localT);

  // 薄いブラウン管走査線
  ctx.fillStyle = "rgba(0,0,0,0.18)";
  for (let y = 0; y < SIZE; y += 3) ctx.fillRect(0, y, SIZE, 1);

  drawTitle(game.name, localT);
  drawClockOverlay(now);
  ctx.restore();

  requestAnimationFrame(render);
}

buildMenu();
updateUI();
requestAnimationFrame(render);