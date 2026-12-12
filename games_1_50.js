// Retro Game Clock 100 - Games 01 to 50
window.RETRO_GAMES = window.RETRO_GAMES || [];

(function() {
  const SIZE = 480;
  const CENTER = 240;
  const PI = Math.PI;
  const sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, floor = Math.floor;
  const mod = (n, m) => ((n % m) + m) % m;
  const rgb = (r, g, b) => `rgb(${r|0},${g|0},${b|0})`;

  window.createPilDraw = function(ctx) {
    return {
      rect(x0, y0, x1, y1, fill, outline, width = 1) {
        const x = min(x0, x1), y = min(y0, y1), w = abs(x1 - x0), h = abs(y1 - y0);
        if (fill) { ctx.fillStyle = fill; ctx.fillRect(x, y, w, h); }
        if (outline) { ctx.strokeStyle = outline; ctx.lineWidth = width; ctx.strokeRect(x, y, w, h); }
      },
      ellipse(x0, y0, x1, y1, fill, outline, width = 1) {
        const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
        const rx = max(0.5, abs(x1 - x0) / 2), ry = max(0.5, abs(y1 - y0) / 2);
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, 0, PI * 2);
        if (fill) { ctx.fillStyle = fill; ctx.fill(); }
        if (outline) { ctx.strokeStyle = outline; ctx.lineWidth = width; ctx.stroke(); }
      },
      line(pts, fill, width = 1) {
        ctx.beginPath();
        if (Array.isArray(pts[0])) {
          pts.forEach((p, i) => i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]));
        } else {
          ctx.moveTo(pts[0], pts[1]);
          for (let i = 2; i < pts.length; i += 2) ctx.lineTo(pts[i], pts[i + 1]);
        }
        ctx.strokeStyle = fill;
        ctx.lineWidth = width;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        ctx.stroke();
      },
      poly(pts, fill, outline, width = 1) {
        ctx.beginPath();
        pts.forEach((p, i) => i === 0 ? ctx.moveTo(p[0], p[1]) : ctx.lineTo(p[0], p[1]));
        ctx.closePath();
        if (fill) { ctx.fillStyle = fill; ctx.fill(); }
        if (outline) { ctx.strokeStyle = outline; ctx.lineWidth = width; ctx.stroke(); }
      },
      pieslice(x0, y0, x1, y1, startDeg, endDeg, fill, outline, width = 1) {
        const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
        const rx = max(0.5, abs(x1 - x0) / 2), ry = max(0.5, abs(y1 - y0) / 2);
        ctx.beginPath();
        ctx.moveTo(cx, cy);
        ctx.ellipse(cx, cy, rx, ry, 0, startDeg * PI / 180, endDeg * PI / 180);
        ctx.closePath();
        if (fill) { ctx.fillStyle = fill; ctx.fill(); }
        if (outline) { ctx.strokeStyle = outline; ctx.lineWidth = width; ctx.stroke(); }
      },
      arc(x0, y0, x1, y1, startDeg, endDeg, fill, width = 1) {
        const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
        const rx = max(0.5, abs(x1 - x0) / 2), ry = max(0.5, abs(y1 - y0) / 2);
        ctx.beginPath();
        ctx.ellipse(cx, cy, rx, ry, 0, startDeg * PI / 180, endDeg * PI / 180);
        ctx.strokeStyle = fill;
        ctx.lineWidth = width;
        ctx.stroke();
      },
      roundRect(x0, y0, x1, y1, r, fill, outline, width = 1) {
        const x = min(x0, x1), y = min(y0, y1), w = abs(x1 - x0), h = abs(y1 - y0);
        ctx.beginPath();
        ctx.roundRect(x, y, w, h, r);
        if (fill) { ctx.fillStyle = fill; ctx.fill(); }
        if (outline) { ctx.strokeStyle = outline; ctx.lineWidth = width; ctx.stroke(); }
      },
      point(x, y, fill) {
        ctx.fillStyle = fill;
        ctx.fillRect(x, y, 2, 2);
      }
    };
  };

  const list = [
    // 1. SPACE-DUEL
    ["SPACE-DUEL", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(0, 8, 6));
      const glow = rgb(170, 255, 220), dim = rgb(50, 140, 110);
      for (let i = 0; i < 24; i++) {
        if ((floor(t * 6) + i) % 5 !== 0) d.point((i * 97 + 31) % SIZE, (i * 67 + 43) % SIZE, dim);
      }
      const sr = 16 + floor(sin(t * 8) * 3);
      for (let k = 0; k < 8; k++) {
        const a = k * (PI / 4) + t * 0.7;
        d.line([CENTER - cos(a) * sr, CENTER - sin(a) * sr, CENTER + cos(a) * sr, CENTER + sin(a) * sr], glow, 2);
      }
      const a1 = t * 0.85, x1 = CENTER + cos(a1) * 145, y1 = CENTER + sin(a1) * 145, ang1 = a1 + PI / 2;
      d.poly([
        [x1 + cos(ang1) * 18, y1 + sin(ang1) * 18],
        [x1 + cos(ang1 + 2.6) * 12, y1 + sin(ang1 + 2.6) * 12],
        [x1 + cos(ang1 - 2.6) * 12, y1 + sin(ang1 - 2.6) * 12],
      ], null, glow, 2);
      const a2 = t * 0.85 + PI + 0.35, x2 = CENTER + cos(a2) * 155, y2 = CENTER + sin(a2) * 155, ang2 = a2 + PI / 2;
      d.poly([
        [x2 + cos(ang2) * 16, y2 + sin(ang2) * 16],
        [x2 + cos(ang2 + 2.2) * 16, y2 + sin(ang2 + 2.2) * 16],
        [x2 + cos(ang2 - 2.2) * 16, y2 + sin(ang2 - 2.2) * 16],
      ], null, rgb(255, 255, 180), 2);
      for (let k = 0; k < 3; k++) {
        const p = (t * 1.4 + k * 0.33) % 1;
        const tx = x1 + (x2 - x1) * p, ty = y1 + (y2 - y1) * p;
        d.ellipse(tx - 3, ty - 3, tx + 3, ty + 3, glow);
      }
    }],

    // 2. FALL-BLOCK
    ["FALL-BLOCK", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(12, 12, 26));
      const cell = 22, cols = 10, rows = 16, ox = CENTER - (cols * cell) / 2, oy = 62;
      d.rect(ox - 4, oy - 4, ox + cols * cell + 4, oy + rows * cell + 4, "#000", rgb(140, 150, 190), 4);
      const shapes = [
        [[[0,0],[1,0],[2,0],[3,0]], rgb(0, 240, 240)],
        [[[0,0],[1,0],[0,1],[1,1]], rgb(240, 240, 0)],
        [[[1,0],[0,1],[1,1],[2,1]], rgb(180, 50, 240)],
        [[[1,0],[2,0],[0,1],[1,1]], rgb(60, 230, 80)],
        [[[0,0],[1,0],[1,1],[2,1]], rgb(240, 50, 60)],
        [[[0,0],[0,1],[1,1],[2,1]], rgb(50, 100, 250)],
        [[[2,0],[0,1],[1,1],[2,1]], rgb(245, 150, 40)],
      ];
      const cyc = t % 12, clearing = cyc > 10.2, filled = min(6, floor(cyc / 1.7) + 2);
      for (let r = rows - filled; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (r < rows - 2 && (r * 7 + c * 3) % 5 === 0) continue;
          let col = shapes[(r + c * 2) % shapes.length][1];
          if (clearing && r >= rows - 2) col = floor(t * 16) % 2 === 0 ? "#fff" : rgb(40, 40, 40);
          const x0 = ox + c * cell + 1, y0 = oy + r * cell + 1;
          d.rect(x0, y0, x0 + cell - 2, y0 + cell - 2, col);
        }
      }
      const pi = floor(t / 1.6) % shapes.length;
      const [cells, pcol] = shapes[pi];
      const dr = floor(((t % 1.6) / 1.6) * (rows - filled - 1));
      const tc = 2 + (pi * 3) % 5;
      for (const [cx, cy] of cells) {
        const x0 = ox + (tc + cx) * cell + 1, y0 = oy + (dr + cy) * cell + 1;
        d.rect(x0, y0, x0 + cell - 2, y0 + cell - 2, pcol);
      }
    }],

    // 3. TINY-HOUSE
    ["TINY-HOUSE", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(25, 35, 65));
      d.poly([[80, 145], [240, 65], [400, 145]], rgb(140, 65, 50));
      d.rect(95, 145, 385, 395, rgb(215, 195, 155), rgb(90, 55, 35), 5);
      for (const fy of [225, 310]) d.rect(95, fy, 385, fy + 8, rgb(115, 70, 40));
      for (let s = 0; s < 7; s++) {
        d.rect(315 + s * 6, 305 - s * 11, 325 + s * 6, 310 - s * 11, rgb(130, 85, 50));
        d.rect(315 + s * 6, 220 - s * 11, 325 + s * 6, 225 - s * 11, rgb(130, 85, 50));
      }
      d.rect(115, 200, 185, 224, rgb(70, 130, 210));
      d.rect(115, 192, 132, 204, rgb(245, 245, 245));
      d.rect(225, 165, 265, 200, rgb(40, 60, 110), rgb(240, 240, 240), 2);
      d.rect(120, 282, 175, 309, rgb(120, 75, 45));
      d.rect(132, 262, 160, 282, rgb(200, 200, 190));
      d.rect(136, 266, 156, 278, floor(t * 3) % 2 === 0 ? rgb(80, 255, 120) : rgb(40, 180, 90));
      d.rect(225, 276, 280, 309, rgb(45, 35, 30));
      d.rect(230, 290, 275, 296, rgb(245, 245, 245));
      d.rect(120, 368, 185, 392, rgb(180, 60, 60));
      d.rect(245, 360, 285, 392, rgb(65, 55, 50));
      d.rect(250, 365, 276, 384, [rgb(120,210,255), rgb(255,180,120), rgb(140,255,160)][floor(t * 4) % 3]);
      const py = [392, 309, 224][floor(t / 4) % 3];
      const px = floor(165 + sin(t * 1.4) * 95);
      d.ellipse(px - 6, py - 34, px + 6, py - 22, rgb(255, 210, 175));
      d.rect(px - 6, py - 22, px + 6, py - 8, rgb(50, 110, 230));
      const sdx = floor(t * 6) % 2 === 0 ? 4 : -4;
      d.line([px, py - 8, px + sdx, py], rgb(40, 40, 60), 3);
      d.line([px, py - 8, px - sdx, py], rgb(40, 40, 60), 3);
      const dx = floor(205 + cos(t * 2.2) * 80), dy = 386;
      d.rect(dx - 8, dy - 6, dx + 8, dy + 2, rgb(195, 120, 55));
      d.rect(dx + 6, dy - 10, dx + 13, dy - 3, rgb(195, 120, 55));
      d.line([dx - 6, dy + 2, dx - 6, dy + 6], rgb(150, 85, 35), 2);
      d.line([dx + 6, dy + 2, dx + 6, dy + 6], rgb(150, 85, 35), 2);
    }],

    // 4. SKY-ZAPPER
    ["SKY-ZAPPER", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(45, 125, 55));
      const scroll = floor(t * 70);
      for (let y = -20; y < SIZE + 20; y += 16) {
        const wy = y + mod(scroll, 16);
        const wx = floor(240 + sin((y - scroll) * 0.015) * 90);
        d.rect(wx - 45, wy, wx + 45, wy + 18, rgb(40, 105, 210));
      }
      for (let i = 0; i < 14; i++) {
        const fy = mod(i * 55 + scroll, SIZE + 80) - 40;
        const fx = (i * 97) % (SIZE - 60) + 30;
        d.ellipse(fx - 26, fy - 18, fx + 26, fy + 18, rgb(22, 85, 35));
      }
      for (let i = 0; i < 4; i++) {
        const gy = mod(i * 150 + scroll, SIZE + 120) - 60;
        const gx = 120 + (i * 73) % 240;
        d.rect(gx - 12, gy - 12, gx + 12, gy + 12, rgb(160, 165, 175), rgb(70, 70, 80), 2);
        d.ellipse(gx - 4, gy - 4, gx + 4, gy + 4, rgb(255, 60, 60));
      }
      const by = mod(floor(t * 140), SIZE + 60) - 30;
      const bx = floor(t / 3) % 2 === 0 ? 160 : 320;
      const bh = max(2, floor(abs(sin(t * 12)) * 14));
      d.rect(bx - 16, by - bh, bx + 16, by + bh, rgb(220, 230, 245));
      const sx = floor(CENTER + sin(t * 1.9) * 110), sy = 355;
      d.rect(sx - 12, sy - 115, sx + 12, sy - 91, null, rgb(255, 80, 80), 2);
      for (let k = 0; k < 3; k++) {
        const zy = sy - 20 - floor((t * 420 + k * 110) % 320);
        d.rect(sx - 6, zy, sx - 3, zy + 14, rgb(255, 255, 180));
        d.rect(sx + 3, zy, sx + 6, zy + 14, rgb(255, 255, 180));
      }
      d.poly([[sx, sy - 18], [sx - 18, sy + 14], [sx, sy + 6], [sx + 18, sy + 14]], rgb(235, 240, 250));
      d.rect(sx - 3, sy - 6, sx + 3, sy + 6, rgb(230, 50, 50));
    }],

    // 5. BRO-JUMP
    ["BRO-JUMP", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(92, 148, 252));
      const scroll = floor(t * 120);
      for (let i = 0; i < 4; i++) {
        const cx = mod(i * 150 - floor(scroll / 2), SIZE + 120) - 60;
        const cy = 90 + (i % 2) * 45;
        d.ellipse(cx - 28, cy - 14, cx + 28, cy + 14, "#fff");
        d.ellipse(cx - 14, cy - 22, cx + 14, cy + 6, "#fff");
      }
      const gy = 355;
      d.rect(0, gy, SIZE, SIZE, rgb(200, 76, 12));
      for (let gx = -mod(scroll, 32); gx < SIZE + 32; gx += 32) {
        d.rect(gx, gy, gx + 30, gy + 28, null, rgb(90, 30, 0), 2);
        d.rect(gx - 16, gy + 28, gx + 14, gy + 56, null, rgb(90, 30, 0), 2);
      }
      for (let i = 0; i < 3; i++) {
        const bx = mod(i * 220 - scroll, SIZE + 160) - 80;
        d.rect(bx, 235, bx + 28, 263, rgb(200, 76, 12), "#000", 2);
        const qc = floor(t * 6) % 2 === 0 ? rgb(252, 188, 60) : rgb(228, 140, 20);
        d.rect(bx + 28, 235, bx + 56, 263, qc, "#000", 2);
        d.rect(bx + 56, 235, bx + 84, 263, rgb(200, 76, 12), "#000", 2);
        d.ellipse(bx + 36, 200, bx + 48, 218, rgb(255, 220, 40), rgb(180, 120, 0), 2);
      }
      const px = mod(320 - scroll, SIZE + 140) - 70;
      d.rect(px, gy - 54, px + 48, gy, rgb(0, 168, 0), rgb(0, 60, 0), 2);
      d.rect(px - 4, gy - 68, px + 52, gy - 50, rgb(0, 200, 0), rgb(0, 60, 0), 2);
      const mx = 155, jump = abs(sin(t * 2.6)), my = gy - floor(max(0, jump - 0.35) * 145);
      d.rect(mx - 10, my - 36, mx + 12, my - 28, rgb(228, 30, 30));
      d.rect(mx - 8, my - 28, mx + 8, my - 18, rgb(255, 204, 150));
      d.rect(mx - 10, my - 18, mx + 10, my - 6, rgb(30, 80, 220));
      d.rect(mx - 10, my - 6, mx - 2, my, rgb(110, 60, 20));
      d.rect(mx + 2, my - 6, mx + 10, my, rgb(110, 60, 20));
      const ex = mod(500 - floor(t * 155), SIZE + 80) - 40;
      d.ellipse(ex - 12, gy - 24, ex + 12, gy - 4, rgb(165, 75, 25));
      d.rect(ex - 8, gy - 8, ex + 8, gy, rgb(245, 210, 170));
    }],

    // 6. GOLD-RUN
    ["GOLD-RUN", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, "#000");
      for (const ly of [150, 235, 320, 405]) {
        for (let bx = 40; bx < SIZE - 40; bx += 24) d.rect(bx, ly, bx + 22, ly + 14, rgb(200, 65, 35), rgb(240, 180, 140), 1);
      }
      for (const [lx, y0, y1] of [[125,150,235],[320,150,235],[210,235,320],[355,235,320],[140,320,405]]) {
        d.line([lx, y0, lx, y1], rgb(230, 230, 240), 2);
        d.line([lx + 18, y0, lx + 18, y1], rgb(230, 230, 240), 2);
        for (let ry = y0 + 6; ry < y1; ry += 10) d.line([lx, ry, lx + 18, ry], rgb(230, 230, 240), 2);
      }
      d.line([150, 185, 315, 185], rgb(120, 220, 255), 2);
      const gc = floor(t * 5) % 2 === 0 ? rgb(255, 225, 40) : rgb(240, 175, 20);
      for (const [gx, gy] of [[175,138],[280,223],[300,308],[220,393]]) {
        d.poly([[gx - 9, gy + 12], [gx + 9, gy + 12], [gx + 5, gy], [gx - 5, gy]], gc);
      }
      const rx = floor(240 + sin(t * 1.6) * 120), ry = 235;
      d.ellipse(rx - 5, ry - 26, rx + 5, ry - 16, "#fff");
      d.line([rx, ry - 16, rx, ry - 4], "#fff", 3);
      d.line([rx, ry - 4, rx - 6, ry], "#fff", 2);
      d.line([rx, ry - 4, rx + 6, ry], "#fff", 2);
      const ex = floor(240 + sin(t * 1.6 - 0.65) * 120);
      d.ellipse(ex - 5, ry - 26, ex + 5, ry - 16, rgb(255, 80, 160));
      d.line([ex, ry - 16, ex, ry - 4], rgb(255, 80, 160), 3);
      d.line([ex, ry - 4, ex - 6, ry], rgb(255, 80, 160), 2);
      d.line([ex, ry - 4, ex + 6, ry], rgb(255, 80, 160), 2);
    }],

    // 7. PIN-MAKER
    ["PIN-MAKER", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(18, 10, 34));
      d.line([95, 340, 175, 395], rgb(80, 220, 255), 5);
      d.line([385, 340, 305, 395], rgb(80, 220, 255), 5);
      d.arc(60, 50, 420, 380, 180, 360, rgb(255, 90, 180), 5);
      [[175, 175], [305, 175], [240, 250]].forEach(([bx, by], idx) => {
        const hit = floor(t * 5) % 3 === idx;
        const r = hit ? 28 : 24;
        d.ellipse(bx - r, by - r, bx + r, by + r, hit ? rgb(255, 240, 80) : rgb(230, 50, 150), "#fff", 3);
      });
      const lu = floor(t * 4) % 2 === 0 ? -18 : 14;
      const ru = floor(t * 4 + 1) % 2 === 0 ? -18 : 14;
      d.line([175, 395, 225, 395 + lu], rgb(255, 200, 40), 9);
      d.line([305, 395, 255, 395 + ru], rgb(255, 200, 40), 9);
      const bx = 100 + floor(abs(((t * 280) % 560) - 280));
      const by = 110 + floor(abs(((t * 340) % 540) - 270));
      d.ellipse(bx - 9, by - 9, bx + 9, by + 9, rgb(235, 240, 255), rgb(120, 130, 150), 2);
    }],

    // 8. DOT-EATER
    ["DOT-EATER", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(0, 0, 14));
      for (const r of [62, 132, 200]) d.rect(CENTER - r, CENTER - r, CENTER + r, CENTER + r, null, rgb(35, 65, 255), 5);
      for (let i = 0; i < 18; i++) {
        const a = i * (2 * PI / 18), dx = CENTER + cos(a) * 166, dy = CENTER + sin(a) * 166;
        d.ellipse(dx - 4, dy - 4, dx + 4, dy + 4, rgb(255, 210, 170));
      }
      const pa = (t * 0.95) % (2 * PI), px = CENTER + cos(pa) * 166, py = CENTER + sin(pa) * 166;
      const mouth = 14 + floor(abs(sin(t * 14)) * 30), deg = pa * 180 / PI + 90;
      d.pieslice(px - 18, py - 18, px + 18, py + 18, deg + mouth, deg + 360 - mouth, rgb(255, 230, 0));
      [rgb(255, 40, 40), rgb(255, 160, 220), rgb(0, 230, 255)].forEach((gc, idx) => {
        const ga = pa - 0.65 - idx * 0.42, gx = CENTER + cos(ga) * 166, gy = CENTER + sin(ga) * 166;
        d.ellipse(gx - 15, gy - 15, gx + 15, gy + 15, gc);
        d.rect(gx - 15, gy, gx + 15, gy + 14, gc);
        d.ellipse(gx - 8, gy - 6, gx - 2, gy, "#fff");
        d.ellipse(gx + 2, gy - 6, gx + 8, gy, "#fff");
      });
    }],

    // 9. UFO-INV
    ["UFO-INV", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(4, 4, 16));
      const ux = floor((t * 90) % (SIZE + 140)) - 70;
      d.ellipse(ux - 20, 62, ux + 20, 78, rgb(255, 40, 60));
      const ox = sin(t * 1.4) * 55, oy = floor((t % 12) * 6);
      const cols = [rgb(255, 80, 120), rgb(80, 255, 140), rgb(80, 200, 255), rgb(255, 220, 80)];
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 7; c++) {
          const x = floor(95 + c * 48 + ox), y = floor(100 + r * 34 + oy);
          d.rect(x - 10, y - 6, x + 10, y + 6, cols[r]);
          d.rect(x - 6, y - 10, x + 6, y - 6, cols[r]);
          const leg = floor(t * 4) % 2 === 0 ? 4 : -2;
          d.rect(x - 10, y + 6, x - 6, y + 10 + floor(leg / 2), cols[r]);
          d.rect(x + 6, y + 6, x + 10, y + 10 + floor(leg / 2), cols[r]);
        }
      }
      for (const tx of [125, 240, 355]) d.rect(tx - 22, 340, tx + 22, 358, rgb(70, 240, 90));
      const sx = floor(CENTER + sin(t * 2.1) * 120);
      d.rect(sx - 16, 390, sx + 16, 404, rgb(80, 255, 100));
      d.rect(sx - 4, 380, sx + 4, 390, rgb(80, 255, 100));
      const ly = 380 - floor((t * 340) % 320);
      d.rect(sx - 2, ly, sx + 2, ly + 16, rgb(255, 255, 140));
    }],

    // 10. ROCK-VEC
    ["ROCK-VEC", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, "#000");
      const white = rgb(235, 245, 255);
      const rocks = [
        [110, 130, 34, 40, 22, 0.8], [340, 120, 28, -32, 30, -1.1],
        [140, 340, 40, 26, -24, 0.6], [360, 320, 24, -45, -18, 1.4], [260, 90, 20, 18, 38, -0.9]
      ];
      for (const [bx, by, rad, vx, vy, rs] of rocks) {
        const cx = mod(bx + t * vx, SIZE), cy = mod(by + t * vy, SIZE), pts = [];
        for (let k = 0; k < 8; k++) {
          const a = k * (2 * PI / 8) + t * rs, rv = rad * (0.78 + 0.28 * ((k * 3) % 3) / 2);
          pts.push([cx + cos(a) * rv, cy + sin(a) * rv]);
        }
        d.poly(pts, null, white, 2);
      }
      const ang = t * 1.3;
      d.poly([
        [CENTER + cos(ang) * 20, CENTER + sin(ang) * 20],
        [CENTER + cos(ang + 2.4) * 16, CENTER + sin(ang + 2.4) * 16],
        [CENTER + cos(ang - 2.4) * 16, CENTER + sin(ang - 2.4) * 16],
      ], null, white, 2);
      for (let k = 0; k < 2; k++) {
        const dist = 24 + ((t * 280 + k * 140) % 210);
        const lx = CENTER + cos(ang) * dist, ly = CENTER + sin(ang) * dist;
        d.ellipse(lx - 2, ly - 2, lx + 2, ly + 2, white);
      }
    }],

    // 11. HERO-WALK
    ["HERO-WALK", (d, t) => {
      const tile = 32, sx = floor(t * 48), sy = floor(t * 24);
      for (let gy = -1; gy <= SIZE / tile + 1; gy++) {
        for (let gx = -1; gx <= SIZE / tile + 1; gx++) {
          const wx = gx + floor(sx / tile), wy = gy + floor(sy / tile);
          const px = gx * tile - mod(sx, tile), py = gy * tile - mod(sy, tile);
          const h = mod(wx * 37 + wy * 17, 19);
          if (h < 3) {
            d.rect(px, py, px + tile, py + tile, rgb(30, 80, 210));
            const wv = floor(t * 3) % 2 === 0 ? 4 : 0;
            d.line([px + 4 + wv, py + 12, px + 14 + wv, py + 12], rgb(150, 210, 255), 2);
          } else if (h < 7) {
            d.rect(px, py, px + tile, py + tile, rgb(40, 155, 50));
            d.ellipse(px + 4, py + 4, px + 28, py + 24, rgb(15, 95, 25));
            d.rect(px + 13, py + 22, px + 19, py + 30, rgb(110, 65, 30));
          } else if (h === 10) {
            d.rect(px, py, px + tile, py + tile, rgb(55, 170, 60));
            d.poly([[px + 16, py + 4], [px + 2, py + 28], [px + 30, py + 28]], rgb(155, 115, 70));
          } else {
            d.rect(px, py, px + tile, py + tile, rgb(65, 185, 65));
            d.point(px + 10, py + 10, rgb(35, 130, 35));
          }
        }
      }
      const bob = floor(t * 6) % 2 === 0 ? -3 : 0;
      d.rect(CENTER - 10, CENTER - 16 + bob, CENTER + 10, CENTER - 4 + bob, rgb(40, 120, 255));
      d.rect(CENTER - 8, CENTER - 4 + bob, CENTER + 8, CENTER + 6 + bob, rgb(255, 210, 170));
      d.rect(CENTER - 10, CENTER + 6 + bob, CENTER + 10, CENTER + 18 + bob, rgb(50, 100, 220));
      d.rect(CENTER + 10, CENTER - 2 + bob, CENTER + 16, CENTER + 16 + bob, rgb(220, 60, 60));
      const slx = floor((t * 75) % (SIZE + 80)) - 40, sly = 330 + floor(abs(sin(t * 7)) * -18);
      d.ellipse(slx - 14, sly - 10, slx + 14, sly + 12, rgb(50, 160, 255));
      d.poly([[slx, sly - 20], [slx - 9, sly - 6], [slx + 9, sly - 6]], rgb(50, 160, 255));
      d.ellipse(slx - 6, sly - 3, slx - 2, sly + 1, "#fff");
      d.ellipse(slx + 2, sly - 3, slx + 6, sly + 1, "#fff");
      d.rect(110, 375, 370, 428, "#000", "#fff", 3);
      for (let k = 0; k < 3; k++) {
        d.rect(130 + k * 75, 392, 185 + k * 75, 400, "#fff");
        d.rect(130 + k * 75, 408, 170 + k * 75, 416, rgb(180, 180, 180));
      }
    }],

    // 12. HORI-HORI
    ["HORI-HORI", (d, t) => {
      d.rect(0, 0, SIZE, 110, rgb(60, 140, 255));
      for (const [y0, y1, col] of [[110,195,rgb(230,165,65)],[195,280,rgb(205,115,45)],[280,365,rgb(170,75,35)],[365,SIZE,rgb(125,45,25)]]) {
        d.rect(0, y0, SIZE, y1, col);
      }
      d.rect(CENTER - 20, 110, CENTER + 20, 330, "#000");
      d.rect(110, 220, 370, 256, "#000");
      d.rect(140, 310, 340, 346, "#000");
      const px = floor(CENTER + sin(t * 1.8) * 100), py = 238;
      d.ellipse(px - 12, py - 12, px + 12, py + 12, "#fff");
      d.rect(px - 10, py - 2, px + 10, py + 10, rgb(40, 120, 255));
      const inf = floor(abs(sin(t * 3.0)) * 10), ex = 290, ey = 328;
      d.ellipse(ex - 13 - inf, ey - 13 - inf, ex + 13 + inf, ey + 13 + inf, rgb(235, 50, 50));
      d.rect(ex - 8, ey - 5, ex + 8, ey, rgb(255, 240, 60));
      const ry = 155 + floor(max(0, sin(t * 1.5)) * 45);
      d.ellipse(150, ry, 184, ry + 30, rgb(150, 150, 160), rgb(80, 80, 90), 2);
    }],

    // 13. KAERU-GO
    ["KAERU-GO", (d, t) => {
      d.rect(0, 0, SIZE, 235, rgb(15, 35, 130));
      d.rect(0, 235, SIZE, 265, rgb(110, 50, 160));
      d.rect(0, 265, SIZE, 415, rgb(25, 25, 30));
      d.rect(0, 415, SIZE, SIZE, rgb(110, 50, 160));
      for (const [lane, spd] of [[115, 70], [155, -85], [195, 60]]) {
        for (let i = 0; i < 3; i++) {
          const lx = floor(mod(i * 190 + t * spd, SIZE + 120)) - 60;
          d.rect(lx, lane, lx + 82, lane + 26, rgb(165, 95, 45), rgb(100, 55, 20), 2);
        }
      }
      const ccols = [rgb(240, 50, 60), rgb(250, 210, 40), rgb(60, 220, 240)];
      [[280, -110], [325, 130], [370, -90]].forEach(([lane, spd], idx) => {
        for (let i = 0; i < 3; i++) {
          const cx = floor(mod(i * 185 + t * spd, SIZE + 100)) - 50;
          d.rect(cx, lane, cx + 46, lane + 26, ccols[idx]);
          d.rect(cx + 8, lane + 4, cx + 38, lane + 22, rgb(220, 240, 255));
        }
      });
      const step = floor(t * 2.2) % 9, fy = 420 - step * 38, fx = CENTER + floor(sin(step) * 35);
      d.ellipse(fx - 12, fy - 12, fx + 12, fy + 12, rgb(60, 235, 80));
      d.ellipse(fx - 9, fy - 14, fx - 3, fy - 8, "#fff");
      d.ellipse(fx + 3, fy - 14, fx + 9, fy - 8, "#fff");
    }],

    // 14. STAR-SWARM
    ["STAR-SWARM", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(0, 0, 10));
      for (let i = 0; i < 28; i++) {
        const sx = (i * 83) % SIZE, sy = floor((i * 47 + t * (60 + (i % 3) * 40)) % SIZE);
        const c = ["#fff", rgb(255, 120, 120), rgb(120, 180, 255)][i % 3];
        d.rect(sx, sy, sx + 2, sy + 2, c);
      }
      const sway = sin(t * 2.0) * 32;
      [[0, rgb(80, 230, 100)], [1, rgb(240, 60, 80)], [2, rgb(255, 210, 50)]].forEach(([row, col]) => {
        for (let k = 0; k < 6; k++) {
          const ex = floor(115 + k * 50 + sway), ey = 105 + row * 34;
          d.poly([[ex, ey - 10], [ex - 13, ey + 8], [ex + 13, ey + 8]], col);
        }
      });
      const ang = t * 2.8, dx = floor(CENTER + sin(ang) * 135), dy = floor(210 + cos(ang * 0.7) * 115);
      d.poly([[dx, dy + 14], [dx - 16, dy - 10], [dx + 16, dy - 10]], rgb(255, 80, 180));
      const fx = floor(CENTER + sin(t * 2.4) * 115), fy = 390;
      d.poly([[fx, fy - 18], [fx - 18, fy + 14], [fx + 18, fy + 14]], rgb(245, 245, 255));
      d.rect(fx - 4, fy - 6, fx + 4, fy + 8, rgb(240, 40, 40));
      for (let k = 0; k < 2; k++) {
        const ly = fy - 20 - floor((t * 420 + k * 180) % 340);
        d.rect(fx - 2, ly, fx + 2, ly + 14, rgb(255, 255, 100));
      }
    }],

    // 15. F1-CURVE
    ["F1-CURVE", (d, t) => {
      const h = 205;
      d.rect(0, 0, SIZE, h, rgb(90, 175, 255));
      d.poly([[0,h],[90,145],[185,h],[290,130],[395,h],[480,155],[480,h]], rgb(70, 110, 165));
      d.rect(0, h, SIZE, SIZE, rgb(55, 165, 65));
      const curve = sin(t * 1.1) * 130, sp = t * 14.0;
      for (let y = h; y < SIZE; y += 4) {
        const p = (y - h) / (SIZE - h);
        const rw = floor(18 + Math.pow(p, 1.45) * 210);
        const cx = floor(CENTER + curve * Math.pow(1 - p, 2));
        const st = floor(sp + 8.0 / (p + 0.08)) % 2 === 0;
        const cw = max(4, floor(rw * 0.12));
        d.rect(cx - rw - cw, y, cx + rw + cw, y + 4, st ? rgb(240, 45, 45) : rgb(245, 245, 245));
        d.rect(cx - rw, y, cx + rw, y + 4, st ? rgb(95, 95, 105) : rgb(80, 80, 90));
        if (st) d.rect(cx - 3, y, cx + 3, y + 4, "#fff");
      }
      const mx = CENTER + floor(sin(t * 2.2) * 38), my = 375;
      d.rect(mx - 28, my - 10, mx + 28, my + 12, rgb(235, 35, 35));
      d.rect(mx - 36, my - 4, mx - 24, my + 16, rgb(20, 20, 20));
      d.rect(mx + 24, my - 4, mx + 36, my + 16, rgb(20, 20, 20));
      d.rect(mx - 12, my - 22, mx + 12, my - 6, rgb(245, 245, 245));
    }],

    // 16. BIKE-JUMP
    ["BIKE-JUMP", (d, t) => {
      d.rect(0, 0, SIZE, 155, rgb(40, 90, 200));
      d.rect(0, 155, SIZE, 215, rgb(70, 70, 85));
      d.rect(0, 215, SIZE, SIZE, rgb(195, 120, 60));
      for (const ly of [260, 305, 350, 395]) d.line([0, ly, SIZE, ly], rgb(140, 80, 35), 2);
      const scroll = floor(t * 210), rx = SIZE - mod(scroll, SIZE + 140);
      d.poly([[rx, 350], [rx + 70, 295], [rx + 100, 350]], rgb(230, 180, 90), rgb(90, 50, 20), 2);
      const bx = 165, dist = abs(bx - (rx + 50));
      const jh = dist < 75 ? max(0, floor((75 - dist) * 1.15)) : 0, by = 335 - jh;
      d.ellipse(bx - 22, by - 4, bx - 4, by + 14, rgb(20, 20, 20), rgb(220, 220, 220), 2);
      d.ellipse(bx + 6, by - 4, bx + 24, by + 14, rgb(20, 20, 20), rgb(220, 220, 220), 2);
      d.line([bx - 12, by + 4, bx + 14, by - 6], rgb(240, 40, 40), 7);
      d.ellipse(bx - 6, by - 26, bx + 8, by - 12, "#fff");
    }],

    // 17. ASCII-DUN
    ["ASCII-DUN", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, "#000");
      for (const [x0, y0, x1, y1] of [[95, 110, 235, 225], [245, 255, 385, 365]]) {
        d.rect(x0, y0, x1, y1, null, rgb(180, 140, 80), 3);
        for (let gy = y0 + 16; gy < y1 - 8; gy += 18)
          for (let gx = x0 + 16; gx < x1 - 8; gx += 18) d.rect(gx, gy, gx + 2, gy + 2, rgb(90, 90, 90));
      }
      for (let k = 0; k < 8; k++) {
        d.rect(235 + k * 8, 170, 240 + k * 8, 176, rgb(120, 120, 120));
        d.rect(295, 176 + k * 10, 301, 182 + k * 10, rgb(120, 120, 120));
      }
      const step = floor(t * 2.5) % 10, px = 125 + step * 10, py = 165;
      d.ellipse(px - 7, py - 7, px + 7, py + 7, null, rgb(255, 255, 80), 2);
      d.rect(px - 2, py - 2, px + 2, py + 2, rgb(255, 255, 80));
      const mx = 320, my = 305 + (floor(t * 2) % 2 === 0 ? 8 : -8);
      d.line([[mx - 7, my + 7], [mx - 7, my - 7], [mx, my], [mx + 7, my - 7], [mx + 7, my + 7]], rgb(255, 70, 70), 2);
      d.ellipse(150, 190, 162, 202, null, rgb(255, 210, 40), 2);
    }],

    // 18. TANK-3D
    ["TANK-3D", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(0, 8, 0));
      const green = rgb(70, 255, 95), h = 225;
      d.line([0, h, SIZE, h], green, 2);
      const shift = floor(sin(t * 0.7) * 90);
      const peaks = [[-60, h], [40, 155], [140, h], [250, 140], [360, h], [460, 165], [560, h]].map(([x, y]) => [x + shift, y]);
      d.line(peaks, green, 2);
      const sc = 0.55 + abs(sin(t * 0.9)) * 0.75;
      const tx = CENTER + floor(sin(t * 1.1) * 70), ty = h + floor(45 * sc);
      const w = floor(42 * sc), ht = floor(22 * sc);
      d.rect(tx - w, ty - ht, tx + w, ty + ht, null, green, 2);
      d.rect(tx - floor(w / 2), ty - ht - floor(ht / 2), tx + floor(w / 2), ty - ht, null, green, 2);
      d.line([tx, ty - ht - floor(ht / 4), tx + floor(w * 0.8), ty - ht - floor(ht / 2)], green, 2);
      d.line([CENTER - 35, CENTER, CENTER - 12, CENTER], rgb(255, 80, 60), 2);
      d.line([CENTER + 12, CENTER, CENTER + 35, CENTER], rgb(255, 80, 60), 2);
      d.line([CENTER, CENTER - 35, CENTER, CENTER - 12], rgb(255, 80, 60), 2);
      d.line([CENTER, CENTER + 12, CENTER, CENTER + 35], rgb(255, 80, 60), 2);
      d.ellipse(CENTER - 32, 90, CENTER + 32, 154, null, green, 2);
      const ang = t * 3.0;
      d.line([CENTER, 122, CENTER + cos(ang) * 30, 122 + sin(ang) * 30], green, 2);
    }],

    // 19. CITY-DEF
    ["CITY-DEF", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(0, 0, 12));
      d.rect(0, 395, SIZE, SIZE, rgb(210, 170, 50));
      for (const cx of [110, 175, 305, 370]) {
        d.rect(cx - 18, 375, cx + 18, 395, rgb(60, 180, 255));
        d.rect(cx - 10, 362, cx + 4, 375, rgb(60, 180, 255));
      }
      for (let i = 0; i < 4; i++) {
        const prog = (t * 0.35 + i * 0.27) % 1;
        const sx = 80 + i * 105, ex = 110 + ((i * 2 + 1) % 4) * 85;
        const cx = floor(sx + (ex - sx) * prog), cy = floor(50 + (370 - 50) * prog);
        d.line([sx, 50, cx, cy], rgb(255, 50, 60), 2);
        d.ellipse(cx - 3, cy - 3, cx + 3, cy + 3, "#fff");
      }
      [[180, 210], [300, 180], [240, 260]].forEach(([bx, by], i) => {
        const ph = (t * 0.9 + i * 0.33) % 1;
        if (ph < 0.6) {
          const r = floor(sin((ph / 0.6) * PI) * 34);
          const col = [rgb(255, 255, 100), rgb(255, 110, 40), rgb(255, 60, 200)][floor(t * 12 + i) % 3];
          d.ellipse(bx - r, by - r, bx + r, by + r, col);
        }
      });
    }],

    // 20. LIFE-CELL
    ["LIFE-CELL", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(4, 14, 18));
      const cell = 16, cols = SIZE / cell, gen = floor(t * 5);
      for (let r = 0; r < cols; r++) {
        for (let c = 0; c < cols; c++) {
          const v1 = mod(c - gen, 9) === 0 && mod(r - gen, 9) <= 2;
          const v2 = mod(c + floor(gen / 2), 11) === 3 && (mod(r - floor(gen / 2), 11) === 2 || mod(r - floor(gen / 2), 11) === 3);
          const v3 = mod(c * 3 + r * 5 + gen, 17) === 0;
          if (v1 || v2 || v3) {
            const x0 = c * cell + 2, y0 = r * cell + 2;
            d.rect(x0, y0, x0 + cell - 4, y0 + cell - 4, (r + c) % 2 === 0 ? rgb(70, 255, 180) : rgb(40, 200, 255));
          }
        }
      }
    }],

    // 21. WIRE-MAZE
    ["WIRE-MAZE", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(0, 6, 0));
      const wire = rgb(120, 255, 140), dim = rgb(40, 120, 50);
      const step = floor(t / 1.2), frac = (t % 1.2) / 1.2;
      const depths = [220, 155, 105, 68, 42], zoom = 1 + (frac > 0.82 ? 0.08 : 0);
      for (const [cx, cy] of [[0, 0], [SIZE, 0], [0, SIZE], [SIZE, SIZE]]) d.line([cx, cy, CENTER, CENTER], dim, 1);
      depths.forEach((r, i) => {
        const rr = floor(r * zoom), x0 = CENTER - rr, y0 = CENTER - rr, x1 = CENTER + rr, y1 = CENTER + rr;
        d.rect(x0, y0, x1, y1, null, wire, i < 2 ? 2 : 1);
        const seed = (step + i * 3) % 7;
        if ((seed === 1 || seed === 4) && i < 4) {
          const nx = CENTER - floor(depths[i + 1] * zoom), dt = y0 + floor(rr * 0.25);
          d.line([x0 + 8, y1, x0 + 8, dt], wire, 2);
          d.line([x0 + 8, dt, nx - 6, y0 + floor(rr * 0.35)], wire, 2);
          d.line([nx - 6, y0 + floor(rr * 0.35), nx - 6, CENTER + floor(depths[i + 1] * zoom)], wire, 2);
        }
        if ((seed === 2 || seed === 5) && i < 4) {
          const nx = CENTER + floor(depths[i + 1] * zoom), dt = y0 + floor(rr * 0.25);
          d.line([x1 - 8, y1, x1 - 8, dt], wire, 2);
          d.line([x1 - 8, dt, nx + 6, y0 + floor(rr * 0.35)], wire, 2);
          d.line([nx + 6, y0 + floor(rr * 0.35), nx + 6, CENTER + floor(depths[i + 1] * zoom)], wire, 2);
        }
      });
      if (step % 4 === 2) {
        d.rect(CENTER - 28, CENTER + 18, CENTER + 28, CENTER + 52, null, rgb(255, 230, 80), 2);
        d.line([CENTER - 28, CENTER + 30, CENTER + 28, CENTER + 30], rgb(255, 230, 80), 2);
        d.rect(CENTER - 5, CENTER + 26, CENTER + 5, CENTER + 36, rgb(255, 230, 80));
      }
      d.rect(105, 385, 375, 435, rgb(0, 14, 0), wire, 2);
      for (let i = 0; i < 6; i++) {
        const bx = 122 + i * 42;
        d.rect(bx, 396, bx + 28, 406, wire);
        d.rect(bx, 414, bx + 20, 422, dim);
      }
    }],

    // 22. TENNIS-72
    ["TENNIS-72", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, "#000");
      for (let y = 24; y < SIZE - 24; y += 24) d.rect(CENTER - 3, y, CENTER + 3, y + 12, rgb(210, 210, 210));
      const bx = 95 + floor(abs(((t * 320) % 580) - 290)), by = 95 + floor(abs(((t * 230) % 580) - 290));
      d.rect(bx - 7, by - 7, bx + 7, by + 7, "#fff");
      const ly = max(110, min(370, by + floor(sin(t * 2) * 18))), ry = max(110, min(370, by - floor(cos(t * 2) * 18)));
      d.rect(72, ly - 38, 86, ly + 38, "#fff");
      d.rect(394, ry - 38, 408, ry + 38, "#fff");
    }],

    // 23. BLAST-GUY
    ["BLAST-GUY", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(45, 130, 55));
      const cell = 40, ox = 60, oy = 60;
      for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
          const x0 = ox + c * cell, y0 = oy + r * cell;
          if (r % 2 === 1 && c % 2 === 1) d.rect(x0 + 2, y0 + 2, x0 + cell - 2, y0 + cell - 2, rgb(155, 160, 170), rgb(70, 75, 85), 2);
          else if ((r * 3 + c * 5) % 4 === 0 && !(r === 4 && c >= 3 && c <= 5)) d.rect(x0 + 3, y0 + 3, x0 + cell - 3, y0 + cell - 3, rgb(195, 115, 75), rgb(110, 55, 30), 2);
        }
      }
      const cyc = t % 3, bx = ox + 180, by = oy + 180;
      if (cyc < 2.1) {
        const pu = floor(t * 10) % 2 === 0 ? 2 : 0;
        d.ellipse(bx - 13 - pu, by - 13 - pu, bx + 13 + pu, by + 13 + pu, rgb(25, 25, 35));
        d.ellipse(bx - 5, by - 19, bx + 3, by - 11, rgb(255, 160, 40));
      } else {
        const fc = floor(t * 20) % 2 === 0 ? rgb(255, 230, 70) : rgb(255, 90, 30);
        d.rect(bx - 16, by - 95, bx + 16, by + 95, fc);
        d.rect(bx - 95, by - 16, bx + 95, by + 16, fc);
      }
      const px = floor(CENTER + sin(t * 2.1) * 110), py = oy + 100;
      d.ellipse(px - 13, py - 15, px + 13, py + 7, "#fff", rgb(40, 40, 40), 2);
      d.rect(px - 9, py - 8, px + 9, py, rgb(255, 195, 160));
      d.rect(px - 10, py + 7, px + 10, py + 17, rgb(40, 90, 230));
    }],

    // 24. LASER-JET
    ["LASER-JET", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(0, 0, 14));
      const scroll = floor(t * 110);
      for (let i = 0; i < 22; i++) {
        const sx = mod(i * 91 - floor(scroll / 2), SIZE), sy = (i * 53) % SIZE;
        d.rect(sx, sy, sx + 2, sy + 2, rgb(210, 220, 255));
      }
      const pt = [[0, 0]], pb = [[0, SIZE]];
      for (let x = 0; x <= SIZE; x += 40) {
        const wx = x + scroll;
        pt.push([x, 85 + floor(abs(sin(wx * 0.012)) * 55)]);
        pb.push([x, SIZE - 85 - floor(abs(cos(wx * 0.011)) * 60)]);
      }
      pt.push([SIZE, 0]); pb.push([SIZE, SIZE]);
      d.poly(pt, rgb(145, 70, 35), rgb(220, 130, 65), 2);
      d.poly(pb, rgb(145, 70, 35), rgb(220, 130, 65), 2);
      const sy = floor(CENTER + sin(t * 2.2) * 65), sx = 155;
      for (const idx of [1, 2]) {
        const oy = floor(CENTER + sin(t * 2.2 - idx * 0.35) * 65), ox = sx - idx * 36;
        d.ellipse(ox - 9, oy - 6, ox + 9, oy + 6, rgb(255, 130, 30), rgb(255, 240, 120), 2);
        d.line([ox + 12, oy, SIZE, oy], rgb(80, 220, 255), 2);
      }
      d.poly([[sx + 22, sy], [sx - 16, sy - 11], [sx - 10, sy], [sx - 16, sy + 11]], rgb(240, 245, 255));
      d.rect(sx - 4, sy - 3, sx + 8, sy + 3, rgb(50, 120, 255));
      d.line([sx + 24, sy, SIZE, sy], rgb(120, 240, 255), 3);
    }],

    // 25. BAR-BOUNCE
    ["BAR-BOUNCE", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(10, 22, 58));
      d.rect(70, 70, 410, 430, null, rgb(185, 195, 215), 8);
      const cols = [rgb(240, 60, 60), rgb(255, 165, 40), rgb(255, 235, 60), rgb(70, 225, 110), rgb(70, 185, 255)];
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 7; c++) {
          if ((r + c + floor(t * 1.5)) % 9 === 0) continue;
          const x0 = 86 + c * 44, y0 = 105 + r * 22;
          d.rect(x0, y0, x0 + 40, y0 + 18, cols[r], rgb(20, 20, 40), 2);
        }
      }
      const bx = 85 + floor(abs(((t * 250) % 620) - 310)), by = 215 + floor(abs(((t * 290) % 340) - 170));
      d.ellipse(bx - 7, by - 7, bx + 7, by + 7, "#fff");
      const px = max(115, min(365, bx));
      d.rect(px - 36, 388, px + 36, 402, rgb(200, 210, 225), "#fff", 2);
      d.rect(px - 36, 388, px - 24, 402, rgb(235, 55, 55));
      d.rect(px + 24, 388, px + 36, 402, rgb(235, 55, 55));
    }],

    // 26. CLIMB-UP
    ["CLIMB-UP", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(15, 25, 55));
      const scroll = floor(t * 65);
      d.rect(90, 0, 390, SIZE, rgb(150, 155, 165));
      for (let row = -1; row < 9; row++) {
        const wy = mod(row * 64 + scroll, SIZE + 64) - 64;
        for (let col = 0; col < 4; col++) {
          const wx = 112 + col * 68;
          d.rect(wx, wy, wx + 46, wy + 44, rgb(35, 65, 115), rgb(220, 220, 230), 2);
          if (mod(row + col, 5) === 0) d.rect(wx, wy, wx + 46, wy + 22, rgb(195, 195, 205));
        }
      }
      const py = mod(floor(t * 210), SIZE + 40) - 20;
      d.poly([[315, py], [335, py], [330, py + 20], [320, py + 20]], rgb(210, 95, 45));
      const cx = 205, cy = 285, alt = floor(t * 6) % 2 === 0 ? 10 : -10;
      d.ellipse(cx - 9, cy - 26, cx + 9, cy - 8, rgb(255, 215, 175));
      d.rect(cx - 10, cy - 8, cx + 10, cy + 16, rgb(235, 60, 60));
      d.line([cx - 10, cy - 4, cx - 22, cy - 18 + alt], "#fff", 4);
      d.line([cx + 10, cy - 4, cx + 22, cy - 18 - alt], "#fff", 4);
      d.line([cx - 6, cy + 16, cx - 14, cy + 34 - alt / 2], rgb(40, 90, 220), 4);
      d.line([cx + 6, cy + 16, cx + 14, cy + 34 + alt / 2], rgb(40, 90, 220), 4);
    }],

    // 27. HOUSE-BOUNCE
    ["HOUSE-BOUNCE", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(18, 14, 32));
      for (const fy of [155, 245, 335]) {
        d.rect(55, fy, 195, fy + 10, rgb(215, 155, 65));
        d.rect(285, fy, 425, fy + 10, rgb(215, 155, 65));
        d.rect(105, fy - 24, 133, fy, rgb(70, 200, 255), "#fff", 2);
        d.rect(345, fy - 24, 373, fy, rgb(255, 215, 50), "#fff", 2);
      }
      const tc = [rgb(60, 240, 90), rgb(80, 180, 255), rgb(255, 220, 50), rgb(255, 60, 60)][floor(t * 2) % 4];
      d.line([198, 395, 282, 395], tc, 6);
      const my = floor(380 - abs(sin(t * 3.2)) * 225);
      d.ellipse(CENTER - 13, my - 13, CENTER + 13, my + 13, rgb(120, 160, 255));
      d.ellipse(CENTER - 16, my - 22, CENTER - 4, my - 10, rgb(120, 160, 255));
      d.ellipse(CENTER + 4, my - 22, CENTER + 16, my - 10, rgb(120, 160, 255));
      const cx = floor(345 + sin(t * 2.5) * 45);
      d.ellipse(cx - 12, 220, cx + 12, 244, rgb(255, 120, 175));
    }],

    // 28. ICE-JUMP
    ["ICE-JUMP", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(8, 12, 32));
      [135, 215, 295, 375].forEach((fy, row) => {
        for (let bx = 70; bx < 410; bx += 24) {
          if ((row === 1 || row === 2) && bx >= 215 && bx <= 255) continue;
          const col = floor(bx / 24) % 2 === 0 ? rgb(140, 225, 255) : rgb(95, 190, 245);
          d.rect(bx, fy, bx + 22, fy + 16, col, rgb(220, 245, 255), 1);
        }
      });
      const px = floor(CENTER + sin(t * 1.8) * 95), jump = floor(abs(sin(t * 3.5)) * 68), py = 295 - jump;
      d.ellipse(px - 12, py - 28, px + 12, py - 4, rgb(60, 140, 255), "#fff", 2);
      d.rect(px - 7, py - 20, px + 7, py - 10, rgb(255, 210, 175));
      d.line([px + 10, py - 14, px + 24, py - 24], rgb(195, 130, 60), 4);
      d.rect(px + 20, py - 32, px + 32, py - 18, rgb(210, 145, 70));
      const sx = floor(240 + cos(t * 2.0) * 110);
      d.ellipse(sx - 14, 355, sx + 14, 375, rgb(240, 245, 255));
    }],

    // 29. CUBE-HOP
    ["CUBE-HOP", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(10, 8, 22));
      const si = floor(t * 2.2) % 10, tx = CENTER, ty = 105, dx = 34, dy = 42, cubes = [];
      for (let row = 0; row < 5; row++) {
        for (let col = 0; col <= row; col++) {
          const cx = tx + (col - row / 2) * (dx * 2), cy = ty + row * dy;
          const lit = (row * 3 + col) <= si;
          d.poly([[cx, cy], [cx + dx, cy + 16], [cx, cy + 32], [cx - dx, cy + 16]], lit ? rgb(255, 225, 50) : rgb(75, 110, 230));
          d.poly([[cx - dx, cy + 16], [cx, cy + 32], [cx, cy + 56], [cx - dx, cy + 40]], rgb(40, 165, 165));
          d.poly([[cx + dx, cy + 16], [cx, cy + 32], [cx, cy + 56], [cx + dx, cy + 40]], rgb(25, 105, 115));
          cubes.push([cx, cy + 12]);
        }
      }
      const [qx, qy] = cubes[si % cubes.length], hop = floor(abs(sin(t * 2.2 * PI)) * 22);
      d.ellipse(qx - 13, qy - 18 - hop, qx + 13, qy + 8 - hop, rgb(255, 130, 35));
      d.ellipse(qx + 6, qy - 8 - hop, qx + 18, qy + 2 - hop, rgb(255, 130, 35));
    }],

    // 30. SNAKE-8BIT
    ["SNAKE-8BIT", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(12, 24, 12));
      d.rect(64, 64, 416, 416, null, rgb(80, 220, 90), 4);
      for (let i = 0; i < 16; i++) {
        const tt = t * 1.6 - i * 0.11;
        const sx = floor((CENTER + sin(tt) * 135) / 16) * 16, sy = floor((CENTER + sin(tt * 2) * 95) / 16) * 16;
        d.rect(sx, sy, sx + 14, sy + 14, i === 0 ? rgb(180, 255, 120) : rgb(70, 215, 85));
      }
      const [ax, ay] = [[144, 144], [320, 144], [320, 320], [144, 320]][floor(t / 2.5) % 4];
      d.rect(ax, ay, ax + 14, ay + 14, rgb(255, 65, 65));
    }],

    // 31. APE-BARREL
    ["APE-BARREL", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, "#000");
      for (const f of [[80,150,400,170],[400,235,80,260],[80,325,400,350],[400,405,80,420]]) d.line(f, rgb(220, 45, 75), 10);
      for (const [lx, y0, y1] of [[330,165,240],[140,255,330],[310,345,410]]) {
        d.line([lx, y0, lx, y1], rgb(90, 210, 255), 3);
        d.line([lx + 16, y0, lx + 16, y1], rgb(90, 210, 255), 3);
      }
      d.rect(100, 102, 150, 150, rgb(165, 85, 35));
      d.rect(112, 112, 138, 128, rgb(235, 185, 135));
      for (let i = 0; i < 3; i++) {
        const p = (t * 0.45 + i * 0.33) % 1, ev = floor(t + i) % 2 === 0;
        const bx = ev ? floor(150 + p * 230) : floor(380 - p * 230);
        const by = ev ? 152 + floor(p * 20) : 238 + floor(p * 22);
        d.ellipse(bx - 10, by - 10, bx + 10, by + 10, rgb(210, 130, 40), rgb(120, 60, 10), 2);
      }
      const mx = floor(240 + sin(t * 2) * 90), my = 335 - floor(abs(sin(t * 4)) * 28);
      d.rect(mx - 8, my - 22, mx + 8, my, rgb(235, 40, 40));
      d.rect(mx - 8, my - 10, mx + 8, my, rgb(40, 90, 230));
    }],

    // 32. BALLOON-FLY
    ["BALLOON-FLY", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(5, 8, 22));
      for (let i = 0; i < 18; i++) d.point((i * 73) % SIZE, (i * 41) % 340, rgb(255, 255, 220));
      d.rect(0, 390, SIZE, SIZE, rgb(25, 80, 210));
      d.rect(130, 260, 250, 276, rgb(175, 115, 55), rgb(90, 200, 90), 2);
      d.rect(280, 190, 380, 206, rgb(175, 115, 55), rgb(90, 200, 90), 2);
      const px = floor(CENTER + sin(t * 1.4) * 120), py = floor(200 + sin(t * 3.1) * 55);
      d.ellipse(px - 18, py - 34, px - 2, py - 14, rgb(255, 55, 65));
      d.ellipse(px + 2, py - 34, px + 18, py - 14, rgb(255, 55, 65));
      d.line([px - 10, py - 14, px, py], rgb(220, 220, 220), 1);
      d.line([px + 10, py - 14, px, py], rgb(220, 220, 220), 1);
      d.rect(px - 8, py, px + 8, py + 16, rgb(70, 150, 255));
      const ex = floor(CENTER + cos(t * 1.2) * 110), ey = floor(150 + cos(t * 2.5) * 45);
      d.ellipse(ex - 10, ey - 28, ex + 10, ey - 8, rgb(80, 235, 90));
      d.rect(ex - 8, ey - 4, ex + 8, ey + 12, rgb(235, 120, 200));
    }],

    // 33. SWORD-ROOM
    ["SWORD-ROOM", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(25, 55, 80));
      d.rect(60, 80, 420, 400, rgb(35, 95, 110), rgb(90, 175, 195), 14);
      for (const [bx, by] of [[135,155],[320,155],[135,305],[320,305]]) d.rect(bx, by, bx + 28, by + 28, rgb(75, 145, 165), rgb(20, 45, 60), 2);
      d.rect(CENTER - 24, 68, CENTER + 24, 96, rgb(15, 20, 25));
      const lx = floor(CENTER + cos(t * 1.6) * 75), ly = floor(CENTER + sin(t * 1.6) * 55);
      d.rect(lx - 11, ly - 11, lx + 11, ly + 11, rgb(45, 195, 60));
      d.rect(lx - 7, ly - 9, lx + 7, ly - 1, rgb(255, 210, 160));
      if (floor(t * 4) % 2 === 0) d.line([lx + 11, ly, lx + 34, ly], rgb(230, 240, 255), 4);
      const ex = floor(CENTER - cos(t * 2.1) * 80), ey = floor(CENTER - sin(t * 2.1) * 60);
      d.ellipse(ex - 11, ey - 11, ex + 11, ey + 11, rgb(235, 60, 50));
      const rc = floor(t * 8) % 2 === 0 ? rgb(60, 220, 255) : rgb(255, 230, 60);
      d.poly([[240, 160], [248, 172], [240, 184], [232, 172]], rc);
    }],

    // 34. SMOKE-FLAG
    ["SMOKE-FLAG", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(195, 160, 95));
      for (const b of [[70,90,170,160],[290,90,400,160],[70,280,170,360],[290,280,400,360],[195,195,285,265]]) {
        d.rect(b[0], b[1], b[2], b[3], rgb(35, 130, 50), rgb(20, 80, 30), 3);
      }
      for (const [fx, fy] of [[180,110],[350,225],[125,225],[240,345]]) {
        d.line([fx, fy, fx, fy + 22], "#fff", 2);
        d.poly([[fx, fy], [fx + 16, fy + 6], [fx, fy + 12]], rgb(255, 230, 30));
      }
      const ang = t * 1.5, cx = floor(CENTER + cos(ang) * 140), cy = floor(CENTER + sin(ang) * 140);
      for (let k = 1; k <= 3; k++) {
        const sx = floor(CENTER + cos(ang - k * 0.22) * 140), sy = floor(CENTER + sin(ang - k * 0.22) * 140);
        d.ellipse(sx - 10, sy - 10, sx + 10, sy + 10, rgb(240, 240, 245));
      }
      d.rect(cx - 12, cy - 10, cx + 12, cy + 10, rgb(40, 120, 255));
      const rx = floor(CENTER + cos(ang - 1.1) * 140), ry = floor(CENTER + sin(ang - 1.1) * 140);
      d.rect(rx - 12, ry - 10, rx + 12, ry + 10, rgb(240, 45, 45));
    }],

    // 35. ELEV-SPY
    ["ELEV-SPY", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(28, 34, 48));
      for (const fy of [140, 220, 300, 380]) {
        d.rect(50, fy, 430, fy + 8, rgb(160, 165, 175));
        d.rect(95, fy - 42, 125, fy, rgb(210, 45, 45), rgb(255, 200, 120), 2);
        d.rect(355, fy - 42, 385, fy, rgb(55, 110, 210), rgb(200, 220, 255), 2);
      }
      d.rect(210, 60, 270, 420, rgb(15, 18, 26), rgb(110, 115, 125), 2);
      const ey = floor(240 + sin(t * 1.4) * 110);
      d.line([240, 60, 240, ey - 38], rgb(200, 200, 210), 2);
      d.rect(216, ey - 38, 264, ey + 6, rgb(220, 190, 90), "#fff", 2);
      d.ellipse(234, ey - 32, 246, ey - 20, rgb(255, 215, 180));
      d.rect(234, ey - 20, 246, ey + 2, rgb(25, 25, 35));
    }],

    // 36. MOON-BUGGY
    ["MOON-BUGGY", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(8, 6, 24));
      const scroll = floor(t * 130), pts = [[0, 280]];
      for (let x = 0; x <= SIZE; x += 60) pts.push([x, 195 + floor(sin((x + scroll / 3) * 0.02) * 35)]);
      pts.push([SIZE, 280]);
      d.poly(pts, rgb(45, 80, 180));
      d.rect(0, 280, SIZE, SIZE, rgb(215, 130, 75));
      const cx = SIZE - mod(scroll, SIZE + 100);
      d.rect(cx, 280, cx + 42, 315, rgb(8, 6, 24));
      const bx = 160, dist = abs(bx - (cx + 21)), jump = dist < 60 ? max(0, floor((60 - dist) * 0.9)) : 0, by = 266 - jump;
      d.rect(bx - 24, by - 14, bx + 24, by + 2, rgb(255, 110, 190));
      for (const wx of [-16, 0, 16]) d.ellipse(bx + wx - 7, by, bx + wx + 7, by + 14, rgb(240, 240, 250), rgb(40, 40, 40), 2);
      const ly = by - 20 - floor((t * 320) % 180);
      d.line([bx, ly, bx, ly + 16], rgb(255, 255, 100), 3);
      const sx = bx + 30 + floor((t * 360) % 240);
      d.line([sx, by - 6, sx + 18, by - 6], rgb(120, 255, 255), 3);
    }],

    // 37. WEB-3D
    ["WEB-3D", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, "#000");
      const n = 12, rot = t * 0.35, op = [], ip = [];
      for (let i = 0; i < n; i++) {
        const a = i * (2 * PI / n) + rot;
        op.push([CENTER + cos(a) * 195, CENTER + sin(a) * 195]);
        ip.push([CENTER + cos(a) * 42, CENTER + sin(a) * 42]);
      }
      for (let i = 0; i < n; i++) d.line([ip[i][0], ip[i][1], op[i][0], op[i][1]], rgb(40, 90, 255), 2);
      d.poly(op, null, rgb(60, 140, 255), 2);
      d.poly(ip, null, rgb(40, 80, 220), 2);
      const lane = floor(t * 3) % n, p1 = op[lane], p2 = op[(lane + 1) % n];
      const mx = (p1[0] + p2[0]) / 2, my = (p1[1] + p2[1]) / 2;
      d.poly([p1, p2, [CENTER + (mx - CENTER) * 0.85, CENTER + (my - CENTER) * 0.85]], null, rgb(255, 235, 40), 3);
      const prog = (t * 0.8) % 1, el = (lane + 3) % n;
      const ex = ip[el][0] + (op[el][0] - ip[el][0]) * prog, ey = ip[el][1] + (op[el][1] - ip[el][1]) * prog;
      d.ellipse(ex - 9, ey - 9, ex + 9, ey + 9, null, rgb(255, 50, 90), 2);
    }],

    // 38. BURGER-DROP
    ["BURGER-DROP", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(12, 10, 20));
      for (const fy of [140, 215, 290, 365]) d.rect(65, fy, 415, fy + 8, rgb(60, 140, 240));
      for (const lx of [110, 240, 360]) {
        d.line([lx, 140, lx, 365], rgb(210, 215, 230), 3);
        d.line([lx + 14, 140, lx + 14, 365], rgb(210, 215, 230), 3);
      }
      const drop = floor((t % 3) * 35);
      [[126, rgb(235, 175, 85)], [201, rgb(70, 210, 80)], [276, rgb(150, 75, 40)], [351, rgb(235, 175, 85)]].forEach(([ly, col], idx) => {
        const yy = ly + (idx === 0 ? drop : 0);
        d.rect(145, yy, 225, yy + 14, col, "#fff", 1);
        d.rect(265, ly, 345, ly + 14, col, "#fff", 1);
      });
      const cx = floor(185 + sin(t * 2.5) * 45);
      d.rect(cx - 8, 112, cx + 8, 140, "#fff");
      const sx = floor(305 + cos(t * 2.2) * 45);
      d.rect(sx - 6, 264, sx + 6, 290, rgb(230, 80, 70));
    }],

    // 39. MUSH-BUG
    ["MUSH-BUG", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, "#000");
      for (let i = 0; i < 26; i++) {
        const mx = 60 + ((i * 67) % 360), my = 85 + ((i * 53) % 260);
        d.ellipse(mx - 8, my - 8, mx + 8, my + 2, rgb(255, 110, 50));
        d.rect(mx - 4, my, mx + 4, my + 8, rgb(110, 240, 120));
      }
      for (let seg = 0; seg < 10; seg++) {
        const tt = t * 2.4 - seg * 0.16;
        const cx = floor(CENTER + sin(tt * 2.2) * 140), cy = floor(80 + mod(tt * 28, 280));
        d.ellipse(cx - 10, cy - 10, cx + 10, cy + 10, seg === 0 ? rgb(255, 230, 60) : rgb(70, 245, 95), rgb(255, 50, 80), 2);
      }
      const px = floor(CENTER + sin(t * 2.8) * 110);
      d.poly([[px, 380], [px - 12, 402], [px + 12, 402]], rgb(235, 235, 255));
      const ly = 375 - floor((t * 420) % 300);
      d.line([px, ly, px, ly + 14], rgb(255, 80, 160), 3);
    }],

    // 40. BELL-WING
    ["BELL-WING", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(75, 160, 250));
      const scroll = floor(t * 75);
      for (let i = 0; i < 8; i++) {
        const cy = mod(i * 80 + scroll, SIZE + 80) - 40, cx = 70 + (i * 107) % 340;
        d.ellipse(cx - 38, cy - 18, cx + 38, cy + 18, rgb(245, 250, 255));
      }
      const bc = [rgb(255, 225, 40), rgb(70, 160, 255), rgb(245, 245, 255), rgb(80, 235, 95)][floor(t * 2) % 4];
      const by = 120 + floor(sin(t * 3.5) * 30);
      d.ellipse(290, by - 14, 322, by + 14, bc, rgb(60, 50, 20), 2);
      const sx = floor(CENTER + sin(t * 2) * 95), sy = 345;
      d.ellipse(sx - 18, sy - 18, sx + 18, sy + 18, rgb(65, 130, 245), "#fff", 2);
      d.ellipse(sx - 28, sy - 6, sx - 16, sy + 8, rgb(255, 230, 60));
      d.ellipse(sx + 16, sy - 6, sx + 28, sy + 8, rgb(255, 230, 60));
      d.ellipse(sx - 7, sy - 10, sx + 7, sy + 4, rgb(255, 190, 220));
    }],

    // 41. DOJO-KICK
    ["DOJO-KICK", (d, t) => {
      d.rect(0, 0, SIZE, 275, rgb(225, 110, 55));
      d.rect(0, 275, SIZE, SIZE, rgb(155, 115, 75));
      d.poly([[180, 275], [240, 175], [300, 275]], rgb(55, 35, 50));
      const kick = floor(t * 3) % 2 === 0;
      d.ellipse(150, 235, 170, 255, rgb(255, 220, 185));
      d.rect(146, 255, 174, 305, rgb(245, 245, 245));
      d.line([160, 305, 150, 345], rgb(245, 245, 245), 7);
      d.line(kick ? [170, 290, 228, 265] : [166, 305, 182, 345], rgb(245, 245, 245), 7);
      d.ellipse(290, 235, 310, 255, rgb(255, 210, 175));
      d.rect(286, 255, 314, 305, rgb(35, 35, 45));
      d.line([300, 305, 312, 345], rgb(35, 35, 45), 7);
      d.line(!kick ? [290, 290, 232, 265] : [294, 305, 278, 345], rgb(35, 35, 45), 7);
    }],

    // 42. CHOP-RESCUE
    ["CHOP-RESCUE", (d, t) => {
      d.rect(0, 0, SIZE, 335, rgb(15, 25, 65));
      d.rect(0, 335, SIZE, SIZE, rgb(155, 125, 70));
      d.rect(65, 290, 130, 335, rgb(185, 185, 195), rgb(90, 90, 100), 2);
      const hx = floor(CENTER + sin(t * 1.4) * 110), hy = floor(205 + sin(t * 2.5) * 55);
      const rot = floor(t * 20) % 2 === 0 ? 34 : 14;
      d.line([hx - rot, hy - 16, hx + rot, hy - 16], rgb(235, 240, 255), 3);
      d.ellipse(hx - 20, hy - 10, hx + 20, hy + 10, rgb(70, 220, 110));
      d.line([hx - 20, hy, hx - 42, hy - 4], rgb(70, 220, 110), 4);
      for (let i = 0; i < 4; i++) {
        const px = 190 + i * 45 + floor(sin(t * 4 + i) * 12);
        d.line([px, 322, px, 335], "#fff", 3);
        d.point(px, 319, rgb(255, 220, 180));
      }
    }],

    // 43. STAR-3D
    ["STAR-3D", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, "#000");
      for (const [cx, cy] of [[40, 40], [440, 40], [40, 440], [440, 440]]) d.line([cx, cy, CENTER, CENTER], rgb(255, 225, 60), 2);
      for (let i = 0; i < 4; i++) {
        const p = Math.pow((t * 0.9 + i * 0.25) % 1, 2), r = floor(20 + p * 205);
        d.rect(CENTER - r, CENTER - r, CENTER + r, CENTER + r, null, rgb(255, 180, 40), 2);
      }
      const tx = floor(CENTER + sin(t * 2.2) * 85), ty = floor(CENTER + cos(t * 1.7) * 55);
      d.line([tx - 20, ty - 18, tx - 20, ty + 18], rgb(80, 255, 120), 2);
      d.line([tx + 20, ty - 18, tx + 20, ty + 18], rgb(80, 255, 120), 2);
      d.line([tx - 20, ty, tx + 20, ty], rgb(80, 255, 120), 2);
      d.ellipse(tx - 7, ty - 7, tx + 7, ty + 7, null, rgb(80, 255, 120), 2);
      if (floor(t * 6) % 2 === 0) {
        for (const [sx, sy] of [[40, 380], [440, 380]]) d.line([sx, sy, tx, ty], rgb(255, 60, 60), 2);
      }
    }],

    // 44. BEACH-CAR
    ["BEACH-CAR", (d, t) => {
      const h = 215;
      d.rect(0, 0, SIZE, h, rgb(95, 200, 255));
      d.rect(0, h, SIZE, SIZE, rgb(235, 210, 145));
      const curve = sin(t * 0.9) * 140;
      for (let y = h; y < SIZE; y += 4) {
        const p = (y - h) / (SIZE - h), rw = floor(20 + Math.pow(p, 1.4) * 215);
        const cx = floor(CENTER + curve * Math.pow(1 - p, 2));
        const st = floor(t * 14 + 8 / (p + 0.08)) % 2 === 0;
        d.rect(cx - rw - 8, y, cx + rw + 8, y + 4, st ? "#fff" : rgb(235, 60, 60));
        d.rect(cx - rw, y, cx + rw, y + 4, st ? rgb(110, 110, 120) : rgb(95, 95, 105));
      }
      const p = (t * 0.9) % 1, py = floor(h + Math.pow(p, 1.6) * 180), px = floor(CENTER + 35 + Math.pow(p, 1.4) * 180), s = floor(10 + p * 38);
      d.line([px, py, px, py - s * 2], rgb(135, 85, 45), max(2, floor(s / 5)));
      d.ellipse(px - s, py - s * 2 - floor(s / 2), px + s, py - s * 2 + floor(s / 2), rgb(40, 175, 65));
      const mx = CENTER + floor(sin(t * 1.8) * 30);
      d.rect(mx - 34, 365, mx + 34, 392, rgb(235, 30, 40));
      d.rect(mx - 22, 352, mx + 22, 368, rgb(190, 235, 255));
    }],

    // 45. SLIME-POP
    ["SLIME-POP", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(22, 16, 48));
      const ox = 138, oy = 72, cell = 34;
      d.rect(ox - 4, oy - 4, ox + 6 * cell + 4, oy + 10 * cell + 4, rgb(10, 10, 24), rgb(170, 180, 220), 4);
      const pc = [rgb(245, 55, 65), rgb(60, 220, 90), rgb(65, 145, 255), rgb(255, 225, 45)];
      const flash = (t % 4) > 3.2;
      for (let r = 6; r < 10; r++) {
        for (let c = 0; c < 6; c++) {
          let col = pc[(r + c * 2) % 4];
          if (flash && r === 9 && c < 4) col = "#fff";
          const x = ox + c * cell + 17, y = oy + r * cell + 17;
          d.ellipse(x - 14, y - 14, x + 14, y + 14, col);
          d.ellipse(x - 6, y - 6, x - 2, y - 2, "#fff");
          d.ellipse(x + 2, y - 6, x + 6, y - 2, "#fff");
        }
      }
      const dy = oy + floor(((t % 1.5) / 1.5) * 180), dx = ox + (2 + floor(t / 1.5) % 3) * cell + 17;
      d.ellipse(dx - 14, dy - 14, dx + 14, dy + 14, pc[floor(t) % 4]);
      d.ellipse(dx - 14, dy + 18, dx + 14, dy + 46, pc[(floor(t) + 1) % 4]);
    }],

    // 46. ICE-PUSH
    ["ICE-PUSH", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(0, 0, 12));
      const ox = 72, oy = 72, cell = 42;
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          if ((r + c * 3) % 4 === 0) {
            const x0 = ox + c * cell, y0 = oy + r * cell;
            const dia = r === 3 && (c === 2 || c === 4 || c === 6);
            d.rect(x0 + 2, y0 + 2, x0 + cell - 2, y0 + cell - 2, dia ? rgb(255, 235, 80) : rgb(90, 195, 255), rgb(220, 245, 255), 2);
          }
        }
      }
      const px = floor(CENTER + sin(t * 2) * 115), py = 240;
      d.ellipse(px - 14, py - 14, px + 14, py + 14, rgb(240, 50, 50));
      d.ellipse(px - 8, py - 4, px + 8, py + 12, "#fff");
      d.poly([[px + 10, py - 4], [px + 20, py], [px + 10, py + 4]], rgb(255, 210, 40));
    }],

    // 47. LANCE-BIRD
    ["LANCE-BIRD", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, "#000");
      d.rect(0, 395, SIZE, SIZE, rgb(235, 75, 20));
      for (const [x0, y0, x1] of [[65, 200, 195], [275, 175, 415], [145, 305, 335]]) d.rect(x0, y0, x1, y0 + 12, rgb(185, 130, 65), rgb(245, 210, 120), 2);
      [rgb(255, 225, 60), rgb(240, 65, 85)].forEach((col, idx) => {
        const ang = t * (1.8 + idx * 0.4) + idx * 2.5;
        const jx = floor(CENTER + sin(ang) * 135), jy = floor(215 + cos(ang * 1.5) * 75);
        d.ellipse(jx - 14, jy - 8, jx + 14, jy + 10, col);
        d.line([jx + 10, jy - 6, jx + 32, jy - 6], rgb(240, 245, 255), 3);
      });
    }],

    // 48. JUNGLE-VINE
    ["JUNGLE-VINE", (d, t) => {
      d.rect(0, 0, SIZE, 145, rgb(45, 120, 45));
      d.rect(0, 145, SIZE, 305, rgb(95, 175, 75));
      d.rect(0, 305, SIZE, 365, rgb(215, 185, 70));
      d.rect(0, 365, SIZE, SIZE, rgb(90, 55, 25));
      for (const tx of [85, 240, 395]) d.rect(tx - 12, 130, tx + 12, 305, rgb(115, 65, 30));
      d.ellipse(155, 315, 325, 355, rgb(35, 90, 185));
      for (const wx of [190, 240, 290]) d.rect(wx - 12, 325, wx + 12, 337, rgb(40, 145, 50));
      const ang = sin(t * 2.4) * 0.85, vx = floor(CENTER + sin(ang) * 155), vy = floor(120 + cos(ang) * 155);
      d.line([CENTER, 120, vx, vy], rgb(175, 225, 110), 4);
      d.rect(vx - 7, vy - 12, vx + 7, vy + 14, rgb(60, 180, 60));
      d.ellipse(vx - 6, vy - 24, vx + 6, vy - 12, rgb(240, 190, 145));
    }],

    // 49. DEF-PLANET
    ["DEF-PLANET", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, "#000");
      d.rect(115, 92, 365, 132, null, rgb(90, 140, 255), 2);
      d.rect(225, 92, 255, 132, null, "#fff", 1);
      const scroll = floor(t * 220), pts = [];
      for (let x = 0; x <= SIZE; x += 30) pts.push([x, 355 - floor(abs(sin((x + scroll) * 0.02)) * 55)]);
      d.line(pts, rgb(215, 140, 50), 2);
      const sy = floor(240 + sin(t * 3) * 55);
      d.poly([[145, sy], [115, sy - 9], [115, sy + 9]], rgb(235, 240, 255));
      const lc = [rgb(255, 70, 70), rgb(255, 240, 70), rgb(70, 255, 240), rgb(240, 70, 255)][floor(t * 16) % 4];
      d.line([150, sy, 420, sy], lc, 3);
    }],

    // 50. BRICK-OUT
    ["BRICK-OUT", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, "#000");
      [[115, rgb(235, 50, 50)], [135, rgb(245, 145, 35)], [155, rgb(245, 230, 45)],
       [175, rgb(60, 215, 85)], [195, rgb(60, 145, 245)]].forEach(([ry, col], idx) => {
        for (let c = 0; c < 10; c++) {
          if ((idx + c + floor(t * 2)) % 11 === 0) continue;
          const x0 = 60 + c * 36;
          d.rect(x0, ry, x0 + 32, ry + 14, col);
        }
      });
      const bx = 75 + floor(abs(((t * 270) % 660) - 330)), by = 215 + floor(abs(((t * 310) % 350) - 175));
      d.rect(bx - 5, by - 5, bx + 5, by + 5, "#fff");
      const px = max(95, min(385, bx));
      d.rect(px - 34, 392, px + 34, 404, rgb(60, 145, 245));
    }],
  ];

  list.forEach(([name, draw]) => window.RETRO_GAMES.push({ name, draw }));
})();
