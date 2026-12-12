// Retro Game Clock 100 - Games 51 to 100
window.RETRO_GAMES = window.RETRO_GAMES || [];

(function() {
  const SIZE = 480;
  const CENTER = 240;
  const PI = Math.PI;
  const sin = Math.sin, cos = Math.cos, abs = Math.abs, min = Math.min, max = Math.max, floor = Math.floor;
  const mod = (n, m) => ((n % m) + m) % m;
  const rgb = (r, g, b) => `rgb(${r|0},${g|0},${b|0})`;

  const list = [
    // 51. SPINACH-HEART
    ["SPINACH-HEART", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(15, 20, 45));
      for (const fy of [165, 260, 355]) d.rect(65, fy, 415, fy + 10, rgb(195, 115, 55));
      for (let i = 0; i < 3; i++) {
        const hy = floor(110 + ((t * 75 + i * 95) % 245)), hx = floor(150 + i * 90 + sin(t * 4 + i) * 24);
        d.ellipse(hx - 10, hy - 8, hx, hy + 2, rgb(255, 90, 155));
        d.ellipse(hx, hy - 8, hx + 10, hy + 2, rgb(255, 90, 155));
        d.poly([[hx - 10, hy], [hx + 10, hy], [hx, hy + 12]], rgb(255, 90, 155));
      }
      const px = floor(CENTER + sin(t * 2.1) * 110);
      d.rect(px - 10, 325, px + 10, 355, rgb(35, 90, 220));
      d.rect(px - 10, 315, px + 10, 325, "#fff");
    }],

    // 52. TOWER-GOLD
    ["TOWER-GOLD", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(20, 16, 12));
      for (const x of [110, 195, 285, 370]) d.line([x, 95, x, 385], rgb(70, 115, 205), 6);
      for (const y of [120, 210, 300, 385]) d.line([110, y, 370, y], rgb(70, 115, 205), 6);
      d.ellipse(142, 148, 162, 168, null, rgb(255, 225, 50), 3);
      d.line([152, 168, 152, 188], rgb(255, 225, 50), 3);
      d.rect(315, 330, 345, 358, rgb(195, 120, 35), rgb(255, 230, 90), 2);
      const gx = floor(240 + sin(t * 1.9) * 70);
      d.rect(gx - 11, 240, gx + 11, 268, rgb(245, 205, 45), rgb(140, 90, 10), 2);
      d.ellipse(230, 152, 256, 174, rgb(70, 225, 95));
    }],

    // 53. PAINT-CAR
    ["PAINT-CAR", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(18, 22, 52));
      const scroll = floor(t * 140);
      for (let i = 0; i < 6; i++) {
        const bx = mod(i * 100 - floor(scroll / 3), SIZE + 100) - 50, bh = 110 + (i % 3) * 35;
        d.rect(bx, 370 - bh, bx + 60, 370, rgb(35, 45, 85));
      }
      for (const fy of [210, 290, 370]) d.rect(0, fy, SIZE, fy + 10, rgb(235, 65, 65));
      d.rect(0, 370, 240, 380, rgb(245, 245, 255));
      const cy = 352 - floor(abs(sin(t * 3)) * 75);
      d.rect(215, cy - 12, 265, cy + 10, rgb(245, 245, 255), rgb(60, 160, 255), 2);
      d.ellipse(220, cy + 4, 234, cy + 18, rgb(30, 30, 35));
      d.ellipse(246, cy + 4, 260, cy + 18, rgb(30, 30, 35));
    }],

    // 54. STAR-SHOT
    ["STAR-SHOT", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(8, 8, 22));
      const scroll = floor(t * 160);
      for (let r = -1; r < 8; r++) {
        const ty = mod(r * 72 + scroll, SIZE + 72) - 72;
        for (let c = 0; c < 5; c++) {
          const tx = 70 + c * 80;
          d.rect(tx, ty, tx + 60, ty + 52, null, rgb(75, 95, 165), 2);
          d.ellipse(tx + 22, ty + 18, tx + 38, ty + 34, null, rgb(140, 160, 220), 1);
        }
      }
      const sx = floor(CENTER + sin(t * 2.6) * 115);
      d.poly([[sx, 350], [sx - 18, 385], [sx + 18, 385]], rgb(240, 245, 255));
      for (let k = 0; k < 4; k++) {
        const ly = 345 - floor((t * 520 + k * 90) % 320);
        d.rect(sx - 3, ly, sx + 3, ly + 16, rgb(255, 240, 80));
      }
    }],

    // 55. KUNG-TOWER
    ["KUNG-TOWER", (d, t) => {
      d.rect(0, 0, SIZE, 340, rgb(195, 170, 125));
      d.rect(0, 340, SIZE, SIZE, rgb(140, 95, 55));
      const scroll = floor(t * 90);
      for (let i = 0; i < 5; i++) {
        const px = mod(i * 125 - scroll, SIZE + 125) - 60;
        d.rect(px, 60, px + 24, 340, rgb(155, 45, 35));
        d.rect(px + 42, 130, px + 95, 210, rgb(60, 40, 30), rgb(95, 65, 40), 3);
      }
      const kick = floor(t * 4) % 2 === 0;
      d.ellipse(190, 260, 210, 280, rgb(255, 215, 175));
      d.rect(188, 280, 212, 315, rgb(245, 245, 245));
      d.line([200, 315, 192, 340], rgb(50, 90, 210), 6);
      d.line([210, 305, kick ? 248 : 212, kick ? 290 : 340], rgb(50, 90, 210), 6);
      const ex = 420 - floor((t * 140) % 200);
      d.rect(ex - 10, 275, ex + 10, 340, rgb(155, 65, 210));
    }],

    // 56. SLASH-MAZE
    ["SLASH-MAZE", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(108, 94, 181));
      d.rect(48, 48, 432, 432, rgb(53, 40, 121));
      const step = 24, shift = floor(t * 2.5);
      for (let r = 0; r < 16; r++) {
        for (let c = 0; c < 16; c++) {
          const x0 = 48 + c * step, y0 = 48 + r * step;
          if (((r + shift) * 19 + c * 37 + (r + shift) * c) % 2 === 0)
            d.line([x0, y0, x0 + step, y0 + step], rgb(124, 112, 218), 3);
          else
            d.line([x0 + step, y0, x0, y0 + step], rgb(124, 112, 218), 3);
        }
      }
    }],

    // 57. MOON-LAND
    ["MOON-LAND", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, "#000");
      const white = rgb(235, 245, 255);
      d.line([[0,320],[85,290],[145,360],[200,360],[280,360],[335,305],[410,345],[480,310]], white, 2);
      d.line([200, 360, 280, 360], rgb(90, 255, 130), 4);
      const p = (t * 0.25) % 1, lx = floor(CENTER + sin(t * 1.2) * 35 * (1 - p)), ly = floor(115 + p * 218);
      d.poly([[lx, ly - 16], [lx - 14, ly], [lx + 14, ly]], null, white, 2);
      d.line([lx - 10, ly, lx - 18, ly + 14], white, 2);
      d.line([lx + 10, ly, lx + 18, ly + 14], white, 2);
      if (floor(t * 10) % 2 === 0) d.poly([[lx - 6, ly + 2], [lx + 6, ly + 2], [lx, ly + 26]], null, rgb(255, 190, 60), 2);
    }],

    // 58. LIGHT-CYCLE
    ["LIGHT-CYCLE", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(4, 8, 22));
      for (let g = 60; g < SIZE; g += 40) {
        d.line([g, 0, g, SIZE], rgb(15, 35, 70), 1);
        d.line([0, g, SIZE, g], rgb(15, 35, 70), 1);
      }
      const p = (t * 0.4) % 1, l1 = floor(p * 260);
      d.line([110, 340, 110, max(120, 340 - l1)], rgb(40, 225, 255), 5);
      if (l1 > 220) d.line([110, 120, 110 + (l1 - 220) * 4, 120], rgb(40, 225, 255), 5);
      d.line([370, 140, 370, min(360, 140 + l1)], rgb(255, 145, 35), 5);
      if (l1 > 220) d.line([370, 360, 370 - (l1 - 220) * 4, 360], rgb(255, 145, 35), 5);
    }],

    // 59. GEM-DROP
    ["GEM-DROP", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(18, 12, 28));
      const ox = 144, oy = 72, cell = 32;
      d.rect(ox - 4, oy - 4, ox + 6 * cell + 4, oy + 10 * cell + 4, rgb(8, 6, 16), rgb(210, 185, 110), 4);
      const gems = [rgb(245, 50, 75), rgb(255, 215, 45), rgb(55, 225, 115), rgb(65, 155, 255), rgb(215, 75, 245)];
      for (let r = 6; r < 10; r++) {
        for (let c = 0; c < 6; c++) {
          const cx = ox + c * cell + 16, cy = oy + r * cell + 16;
          d.poly([[cx, cy - 12], [cx + 12, cy], [cx, cy + 12], [cx - 12, cy]], gems[(r * 2 + c) % 5], "#fff", 1);
        }
      }
      const dy = oy + floor(((t % 1.6) / 1.6) * 140), cx = ox + (1 + floor(t / 1.6) % 4) * cell + 16;
      for (let k = 0; k < 3; k++) {
        const cy = dy + k * cell;
        d.poly([[cx, cy - 12], [cx + 12, cy], [cx, cy + 12], [cx - 12, cy]], gems[(floor(t) + k) % 5], "#fff", 1);
      }
    }],

    // 60. DREAM-WING
    ["DREAM-WING", (d, t) => {
      d.rect(0, 0, SIZE, 300, rgb(135, 215, 255));
      d.rect(0, 300, SIZE, SIZE, rgb(255, 165, 210));
      const scroll = floor(t * 110);
      for (let i = 0; i < 6; i++) {
        const cx = mod(i * 110 - scroll, SIZE + 110) - 55;
        d.ellipse(cx - 40, 275, cx + 40, 325, rgb(255, 200, 230));
        d.ellipse(cx - 25, 110 + (i % 2) * 35, cx + 25, 145 + (i % 2) * 35, rgb(255, 245, 160));
      }
      const oy = floor(210 + sin(t * 2.8) * 55), ox = 175, wing = floor(t * 10) % 2 === 0 ? 14 : -6;
      d.poly([[ox - 6, oy - 14], [ox - 24, oy - 24 - wing], [ox + 4, oy - 12]], rgb(75, 235, 130));
      d.ellipse(ox - 18, oy - 15, ox + 18, oy + 15, rgb(255, 95, 115), "#fff", 2);
      d.ellipse(ox + 2, oy - 8, ox + 14, oy + 4, rgb(255, 240, 70));
      const sx = ox + 25 + floor((t * 360) % 260);
      d.ellipse(sx - 6, oy - 6, sx + 6, oy + 6, rgb(255, 255, 100));
    }],

    // 61. WORLD-TREE
    ["WORLD-TREE", (d, t) => {
      d.rect(0, 0, SIZE, 275, rgb(70, 155, 245));
      d.rect(0, 275, SIZE, SIZE, rgb(60, 175, 70));
      d.rect(CENTER - 24, 175, CENTER + 24, 285, rgb(135, 90, 50));
      const glow = floor(sin(t * 3) * 18);
      d.ellipse(CENTER - 115, 70, CENTER + 115, 200, rgb(45, 165, 85));
      d.ellipse(CENTER - 90, 85, CENTER + 90, 185, rgb(90, 210, 110));
      const rs = 14 + floor(abs(sin(t * 4)) * 8);
      d.ellipse(CENTER - rs, 115 - rs, CENTER + rs, 115 + rs, rgb(255, 245, 150));
      for (let i = 0; i < 12; i++) {
        const a = t * 0.9 + i * 0.55;
        const ox = floor(CENTER + cos(a) * (95 + (i % 3) * 30)), oy = floor(145 + sin(a * 1.4) * 55);
        d.ellipse(ox - 4, oy - 4, ox + 4, oy + 4, i % 2 === 0 ? rgb(255, 230 + glow, 120) : rgb(160, 235, 255));
      }
      const pcols = [rgb(110, 75, 195), rgb(50, 150, 220), rgb(225, 55, 65), rgb(70, 200, 130)];
      const bx = floor((t * 65) % (SIZE + 180)) - 90;
      pcols.forEach((col, idx) => {
        const px = bx - idx * 32, py = 335 + (floor(t * 6 + idx) % 2 === 0 ? -3 : 0);
        d.rect(px - 8, py - 24, px + 8, py - 12, rgb(255, 215, 180));
        d.rect(px - 9, py - 12, px + 9, py + 4, col);
        d.rect(px - 8, py - 28, px + 8, py - 22, idx === 0 ? rgb(85, 55, 35) : col);
      });
      const yx = floor(CENTER + sin(t * 1.8) * 110), yy = 390 + (floor(t * 8) % 2 === 0 ? -4 : 0);
      d.ellipse(yx - 10, yy - 18, yx + 10, yy + 4, rgb(245, 245, 250), rgb(170, 175, 190), 1);
      d.point(yx - 4, yy - 10, rgb(20, 20, 20));
      d.point(yx + 4, yy - 10, rgb(20, 20, 20));
    }],

    // 62. SKY-SHIP
    ["SKY-SHIP", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(28, 78, 195));
      const sx = floor(t * 85);
      for (let i = 0; i < 5; i++) {
        const cx = mod(i * 150 - sx, SIZE + 160) - 80, cy = 120 + (i % 3) * 110;
        d.ellipse(cx - 55, cy - 35, cx + 55, cy + 35, rgb(55, 165, 65));
        d.poly([[cx, cy - 22], [cx - 18, cy + 12], [cx + 18, cy + 12]], rgb(150, 115, 70));
      }
      const ay = floor(CENTER + sin(t * 2.4) * 18);
      d.ellipse(CENTER - 26, ay + 42, CENTER + 26, ay + 56, rgb(15, 45, 120));
      d.poly([[CENTER + 34, ay], [CENTER - 26, ay - 16], [CENTER - 18, ay], [CENTER - 26, ay + 16]], rgb(210, 155, 75), rgb(255, 235, 180), 2);
      const pr = floor(t * 18) % 2 === 0 ? 24 : 8;
      d.line([CENTER - 4, ay - pr, CENTER - 4, ay + pr], rgb(240, 245, 255), 3);
    }],

    // 63. SUBURB-RPG
    ["SUBURB-RPG", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(105, 195, 95));
      const scroll = floor(t * 75);
      d.rect(0, 250, SIZE, 345, rgb(115, 115, 125));
      for (let i = 0; i < 6; i++) {
        const dx = mod(i * 95 - scroll, SIZE + 95) - 45;
        d.rect(dx, 294, dx + 42, 300, rgb(255, 230, 80));
      }
      const hc = [rgb(235, 95, 95), rgb(95, 165, 240), rgb(245, 210, 85)];
      for (let i = 0; i < 4; i++) {
        const hx = mod(i * 155 - scroll, SIZE + 155) - 75;
        d.rect(hx, 155, hx + 82, 235, rgb(245, 240, 225), rgb(60, 60, 70), 2);
        d.poly([[hx - 8, 155], [hx + 41, 112], [hx + 90, 155]], hc[i % 3]);
      }
      [rgb(235, 50, 50), rgb(255, 140, 200), rgb(80, 140, 245)].forEach((col, idx) => {
        const px = 260 - idx * 36, py = 290 + (floor(t * 7 + idx) % 2 === 0 ? -3 : 0);
        d.rect(px - 9, py - 24, px + 9, py - 12, rgb(255, 215, 175));
        d.rect(px - 10, py - 28, px + 12, py - 22, col);
        d.rect(px - 9, py - 12, px + 9, py + 4, col);
      });
    }],

    // 64. TIME-GATE
    ["TIME-GATE", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(6, 10, 28));
      for (let r = 190; r > 20; r -= 24) {
        const a = t * (2.5 - r * 0.008) * 180 / PI;
        d.arc(CENTER - r, CENTER - r, CENTER + r, CENTER + r, a, a + 250, rgb(60, 160 + (r % 80), 255), 4);
      }
      for (let i = 0; i < 16; i++) {
        const p = 1 - ((t * 0.6 + i * 0.0625) % 1), a = i * 1.3 + t * 3;
        const px = CENTER + cos(a) * (p * 195), py = CENTER + sin(a) * (p * 195);
        d.ellipse(px - 3, py - 3, px + 3, py + 3, rgb(210, 245, 255));
      }
      d.ellipse(CENTER - 18, CENTER - 18, CENTER + 18, CENTER + 18, rgb(220, 250, 255));
    }],

    // 65. MORPH-CAVE
    ["MORPH-CAVE", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(6, 4, 14));
      for (let bx = 40; bx < 440; bx += 28) {
        d.rect(bx, 110, bx + 26, 136, rgb(70, 55, 125), rgb(120, 95, 185), 1);
        d.rect(bx, 355, bx + 26, 381, rgb(70, 55, 125), rgb(120, 95, 185), 1);
      }
      const mx = floor(CENTER + sin(t * 2.3) * 130), my = 342;
      d.ellipse(mx - 12, my - 12, mx + 12, my + 12, rgb(235, 65, 45), rgb(255, 215, 60), 3);
      const ex = floor(CENTER + cos(t * 1.5) * 95), ey = floor(220 + sin(t * 2.8) * 35);
      d.ellipse(ex - 26, ey - 20, ex + 26, ey + 14, rgb(75, 215, 145), rgb(180, 255, 210), 2);
      for (const ox of [-10, 0, 10]) d.ellipse(ex + ox - 5, ey - 8, ex + ox + 5, ey + 2, rgb(245, 60, 75));
    }],

    // 66. BLUE-BUSTER
    ["BLUE-BUSTER", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(18, 28, 65));
      const scroll = floor(t * 110);
      for (let bx = -mod(scroll, 40); bx < SIZE + 40; bx += 40) d.rect(bx, 340, bx + 38, 380, rgb(90, 125, 185), rgb(180, 215, 255), 2);
      const rx = 165, ry = 340 - floor(abs(sin(t * 2.8)) * 70);
      d.ellipse(rx - 13, ry - 36, rx + 13, ry - 14, rgb(45, 120, 245));
      d.rect(rx - 6, ry - 30, rx + 10, ry - 18, rgb(255, 215, 180));
      d.rect(rx - 10, ry - 14, rx + 10, ry, rgb(70, 190, 255));
      for (let k = 0; k < 3; k++) {
        const lx = rx + 20 + floor((t * 380 + k * 95) % 270);
        d.ellipse(lx - 7, ry - 20, lx + 7, ry - 10, rgb(255, 240, 70));
      }
    }],

    // 67. CASTLE-WHIP
    ["CASTLE-WHIP", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(18, 12, 34));
      d.ellipse(285, 85, 365, 165, rgb(245, 235, 180));
      d.rect(0, 345, SIZE, SIZE, rgb(85, 70, 90));
      for (let bx = 0; bx < SIZE; bx += 32) d.rect(bx, 345, bx + 30, 368, null, rgb(45, 35, 50), 2);
      const hx = 175;
      d.rect(hx - 10, 305, hx + 10, 345, rgb(185, 115, 55));
      d.ellipse(hx - 8, 289, hx + 8, 305, rgb(255, 210, 175));
      if (floor(t * 3.5) % 2 === 0) d.line([hx + 10, 315, hx + 115, 315], rgb(235, 210, 145), 4);
      const bx = SIZE - floor((t * 150) % (SIZE + 60)), by = 290 + floor(sin(t * 8) * 24), fl = floor(t * 12) % 2 === 0 ? 12 : -6;
      d.poly([[bx, by], [bx - 16, by - fl], [bx + 16, by - fl]], rgb(195, 70, 215));
    }],

    // 68. SPREAD-RUN
    ["SPREAD-RUN", (d, t) => {
      d.rect(0, 0, SIZE, 280, rgb(20, 75, 45));
      d.rect(0, 280, SIZE, SIZE, rgb(25, 65, 155));
      d.rect(0, 290, SIZE, 312, rgb(155, 95, 50), rgb(90, 50, 20), 2);
      const sx = 155, sy = 290;
      d.rect(sx - 8, sy - 24, sx + 8, sy, rgb(55, 125, 245));
      d.ellipse(sx - 7, sy - 36, sx + 7, sy - 22, rgb(255, 210, 175));
      for (let k = -2; k <= 2; k++) {
        const dist = (t * 320) % 260, a = k * 0.22;
        const bx = sx + 14 + cos(a) * dist, by = sy - 18 + sin(a) * dist;
        d.ellipse(bx - 6, by - 6, bx + 6, by + 6, rgb(255, 65, 55), rgb(255, 235, 120), 2);
      }
    }],

    // 69. SPIN-LOOP
    ["SPIN-LOOP", (d, t) => {
      d.rect(0, 0, SIZE, 340, rgb(65, 155, 255));
      for (let gx = 0; gx < SIZE; gx += 32)
        for (let gy = 340; gy < SIZE; gy += 32)
          d.rect(gx, gy, gx + 32, gy + 32, ((gx / 32 + gy / 32) % 2 === 0) ? rgb(185, 105, 45) : rgb(135, 70, 25));
      d.rect(0, 330, SIZE, 348, rgb(55, 205, 65));
      d.ellipse(CENTER - 95, 145, CENTER + 95, 335, null, rgb(175, 100, 45), 18);
      for (const ad of [210, 245, 270, 295, 330]) {
        const a = ad * PI / 180, rx = CENTER + cos(a) * 82, ry = 240 + sin(a) * 82;
        d.ellipse(rx - 7, ry - 7, rx + 7, ry + 7, null, rgb(255, 225, 40), 3);
      }
      const ang = t * 5.2, sx = CENTER + cos(ang) * 82, sy = 240 + sin(ang) * 82;
      d.ellipse(sx - 15, sy - 15, sx + 15, sy + 15, rgb(35, 95, 245), rgb(180, 220, 255), 2);
    }],

    // 70. WAVE-FIGHT
    ["WAVE-FIGHT", (d, t) => {
      d.rect(0, 0, SIZE, 320, rgb(215, 125, 65));
      d.rect(0, 320, SIZE, SIZE, rgb(175, 145, 100));
      d.rect(70, 95, 220, 112, rgb(245, 220, 40), "#fff", 2);
      d.rect(260, 95, 410, 112, rgb(245, 220, 40), "#fff", 2);
      d.rect(115, 260, 145, 320, rgb(245, 245, 245));
      d.rect(120, 242, 140, 260, rgb(255, 210, 175));
      d.rect(120, 242, 140, 247, rgb(235, 40, 40));
      const hx = 160 + floor((t * 240) % 210);
      d.ellipse(hx - 18, 268, hx + 18, 300, rgb(70, 195, 255), rgb(220, 250, 255), 3);
      const jump = floor(abs(sin(t * 2.5)) * 75);
      d.rect(335, 260 - jump, 365, 320 - jump, rgb(230, 50, 50));
      d.rect(340, 242 - jump, 360, 260 - jump, rgb(255, 210, 175));
    }],

    // 71. KIKORI-AXE
    ["KIKORI-AXE", (d, t) => {
      d.rect(0, 0, SIZE, 345, rgb(45, 115, 210));
      d.rect(0, 345, SIZE, SIZE, rgb(45, 155, 55));
      const trees = [115, 240, 365], cc = t % 4, falling = cc > 3.1;
      trees.forEach((tx, idx) => {
        if (idx === 1 && falling) {
          const tilt = (cc - 3.1) * 110;
          d.line([tx, 345, tx + tilt, 175 + tilt * 0.4], rgb(135, 80, 35), 26);
          d.ellipse(tx + tilt - 48, 125 + tilt * 0.4, tx + tilt + 48, 205 + tilt * 0.4, rgb(35, 145, 45));
        } else {
          d.rect(tx - 15, 170, tx + 15, 345, rgb(135, 80, 35));
          d.ellipse(tx - 52, 110, tx + 52, 195, rgb(35, 145, 45));
          if (idx === 1) {
            const cut = floor((cc / 3.1) * 14);
            d.poly([[tx - 15, 298], [tx - 15 + cut, 306], [tx - 15, 314]], rgb(45, 115, 210));
          }
        }
      });
      const kx = 192, ky = 345, sw = floor(t * 6) % 2 === 0;
      d.ellipse(kx - 9, ky - 44, kx + 9, ky - 26, rgb(255, 215, 175));
      d.rect(kx - 10, ky - 46, kx + 10, ky - 40, rgb(245, 245, 245));
      d.rect(kx - 10, ky - 26, kx + 10, ky - 6, rgb(65, 95, 185));
      d.line([kx - 5, ky - 6, kx - 8, ky], rgb(40, 40, 50), 4);
      d.line([kx + 5, ky - 6, kx + 8, ky], rgb(40, 40, 50), 4);
      if (sw) {
        d.line([kx + 6, ky - 20, kx + 34, ky - 30], rgb(180, 120, 60), 4);
        d.rect(kx + 28, ky - 38, kx + 40, ky - 26, rgb(215, 225, 235));
      } else {
        d.line([kx + 6, ky - 20, kx - 12, ky - 48], rgb(180, 120, 60), 4);
        d.rect(kx - 20, ky - 56, kx - 8, ky - 44, rgb(215, 225, 235));
      }
      const sy = 185 + floor((t * 85) % 155), sx = 345 + floor(sin(t * 8) * 10);
      d.line([[sx - 10, sy], [sx, sy + 6], [sx + 10, sy]], rgb(245, 225, 55), 4);
      const bx = floor((t * 115) % (SIZE + 60)) - 30, by = 105 + floor(sin(t * 5) * 12), fl = floor(t * 10) % 2 === 0 ? 8 : -6;
      d.line([[bx - 12, by - fl], [bx, by], [bx + 12, by - fl]], rgb(245, 245, 255), 3);
    }],

    // 72. CODE-PEGS
    ["CODE-PEGS", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(32, 24, 20));
      d.rect(105, 70, 375, 415, rgb(95, 62, 42), rgb(165, 115, 75), 4);
      const pegs = [rgb(235, 50, 55), rgb(50, 145, 245), rgb(250, 220, 45), rgb(55, 215, 90), rgb(245, 245, 250), rgb(225, 85, 225)];
      const step = floor(t * 1.2) % 8 + 1;
      for (let row = 0; row < 7; row++) {
        const y = 105 + row * 44;
        for (let col = 0; col < 4; col++) {
          const x = 140 + col * 42;
          if (row < step) d.ellipse(x - 13, y - 13, x + 13, y + 13, pegs[(row * 3 + col * 2 + floor(t / 8)) % pegs.length], rgb(25, 20, 15), 2);
          else d.ellipse(x - 7, y - 7, x + 7, y + 7, rgb(45, 28, 18));
        }
        for (let k = 0; k < 4; k++) {
          const hx = 315 + (k % 2) * 18, hy = y - 8 + floor(k / 2) * 16;
          if (row < step) d.ellipse(hx - 5, hy - 5, hx + 5, hy + 5, (row + k) % 2 === 0 ? rgb(240, 45, 45) : rgb(245, 245, 245));
          else d.ellipse(hx - 3, hy - 3, hx + 3, hy + 3, rgb(45, 28, 18));
        }
      }
    }],

    // 73. BOT-CHAT
    ["BOT-CHAT", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(0, 12, 4));
      const gr = rgb(80, 255, 110), dim = rgb(35, 130, 50);
      const lines = floor(t * 1.8) % 9 + 2;
      for (let i = 0; i < lines; i++) {
        const y = 95 + i * 32, el = i % 2 === 0;
        d.rect(75, y, 85, y + 14, el ? gr : dim);
        let w = 140 + ((i * 67) % 165);
        if (i === lines - 1) w = floor(w * ((t * 1.8) % 1));
        d.rect(98, y + 2, 98 + w, y + 12, el ? gr : rgb(140, 255, 160));
      }
      if (floor(t * 4) % 2 === 0) {
        const cy = 95 + (lines - 1) * 32, cw = floor(180 * ((t * 1.8) % 1));
        d.rect(98 + cw, cy, 110 + cw, cy + 16, gr);
      }
    }],

    // 74. SABO-PARA
    ["SABO-PARA", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, "#000");
      const hx = floor((t * 130) % (SIZE + 100)) - 50;
      d.rect(hx - 22, 98, hx + 22, 112, rgb(255, 85, 210));
      d.line([hx - 28, 92, hx + 28, 92], "#fff", 2);
      for (let i = 0; i < 3; i++) {
        const px = 110 + i * 130, py = floor(125 + ((t * 55 + i * 90) % 245));
        d.pieslice(px - 16, py - 18, px + 16, py + 6, 180, 360, rgb(90, 235, 255));
        d.line([px - 12, py - 6, px, py + 8], rgb(220, 220, 220), 1);
        d.line([px + 12, py - 6, px, py + 8], rgb(220, 220, 220), 1);
        d.rect(px - 4, py + 8, px + 4, py + 20, "#fff");
      }
      const ang = (-90 + sin(t * 2.2) * 65) * PI / 180;
      d.rect(CENTER - 28, 385, CENTER + 28, 415, rgb(80, 240, 90));
      d.pieslice(CENTER - 22, 365, CENTER + 22, 405, 180, 360, rgb(255, 230, 60));
      d.line([CENTER, 385, CENTER + cos(ang) * 42, 385 + sin(ang) * 42], "#fff", 5);
      const dist = 45 + (t * 320) % 240;
      d.ellipse(CENTER + cos(ang) * dist - 4, 385 + sin(ang) * dist - 4, CENTER + cos(ang) * dist + 4, 385 + sin(ang) * dist + 4, rgb(255, 90, 90));
    }],

    // 75. ROBO-WIRE
    ["ROBO-WIRE", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(10, 8, 22));
      d.rect(95, 95, 385, 385, null, rgb(120, 190, 255), 6);
      d.rect(140, 150, 200, 195, rgb(220, 80, 190), "#fff", 2);
      d.rect(140, 280, 200, 325, rgb(80, 195, 245), "#fff", 2);
      d.rect(275, 215, 335, 260, rgb(245, 195, 50), "#fff", 2);
      const s1 = floor(t * 4) % 2 === 0 ? rgb(255, 70, 70) : rgb(90, 40, 40);
      const s2 = floor(t * 4 + 1) % 2 === 0 ? rgb(255, 70, 70) : rgb(90, 40, 40);
      d.line([95, 172, 140, 172], s1, 4);
      d.line([[200, 172], [240, 172], [240, 230], [275, 230]], s1, 4);
      d.line([95, 302, 140, 302], s2, 4);
      d.line([[200, 302], [240, 302], [240, 248], [275, 248]], s2, 4);
      d.line([335, 238, 385, 238], floor(t * 2) % 2 === 0 ? rgb(255, 240, 80) : rgb(80, 80, 40), 5);
      if (floor(t * 2) % 2 === 0) d.poly([[388, 226], [425, 238], [388, 250]], rgb(255, 150, 40));
    }],

    // 76. PIXEL-TOWN
    ["PIXEL-TOWN", (d, t) => {
      d.rect(0, 0, SIZE, 270, rgb(108, 94, 181));
      d.rect(0, 270, SIZE, SIZE, rgb(154, 103, 89));
      d.rect(80, 155, 190, 270, rgb(184, 199, 111), rgb(40, 40, 40), 2);
      d.rect(290, 140, 400, 270, rgb(112, 164, 178), rgb(40, 40, 40), 2);
      const a1x = floor(165 + sin(t * 1.4) * 35), a2x = floor(315 + cos(t * 1.2) * 35);
      for (const [ax, col] of [[a1x, rgb(220, 75, 75)], [a2x, rgb(85, 195, 95)]]) {
        d.ellipse(ax - 12, 255, ax + 12, 279, rgb(235, 195, 155), "#000", 2);
        d.rect(ax - 11, 279, ax + 11, 318, col, "#000", 2);
        d.line([ax - 6, 318, ax - 8, 345], rgb(35, 35, 55), 5);
        d.line([ax + 6, 318, ax + 8, 345], rgb(35, 35, 55), 5);
      }
      const bx = floor(t * 0.8) % 2 === 0 ? a1x : a2x;
      d.roundRect(bx - 48, 200, bx + 48, 240, 10, "#fff", "#000", 2);
      d.rect(bx - 34, 214, bx + 28, 222, rgb(50, 50, 60));
    }],

    // 77. ALIEN-PIT
    ["ALIEN-PIT", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(70, 145, 65));
      for (const p of [[110,130,195,185],[285,130,370,185],[110,295,195,350],[285,295,370,350]]) d.ellipse(p[0], p[1], p[2], p[3], rgb(20, 20, 25));
      const neck = floor(abs(sin(t * 2.5)) * 24), ex = floor(CENTER + sin(t * 1.1) * 75), ey = 250 - (floor(t * 0.8) % 2 === 0 ? neck : 0);
      d.rect(ex - 14, ey, ex + 14, ey + 28, rgb(155, 105, 55));
      d.rect(ex - 5, ey - 10 - neck, ex + 5, ey, rgb(155, 105, 55));
      d.rect(ex - 14, ey - 24 - neck, ex + 14, ey - 10 - neck, rgb(155, 105, 55));
      d.ellipse(ex - 9, ey - 20 - neck, ex - 3, ey - 14 - neck, rgb(120, 210, 255));
      d.ellipse(ex + 3, ey - 20 - neck, ex + 9, ey - 14 - neck, rgb(120, 210, 255));
    }],

    // 78. ONE-ON-ONE
    ["ONE-ON-ONE", (d, t) => {
      d.rect(0, 0, SIZE, 185, rgb(35, 45, 75));
      d.rect(0, 185, SIZE, SIZE, rgb(215, 165, 95));
      d.rect(330, 115, 390, 175, rgb(245, 245, 250), rgb(220, 40, 40), 3);
      d.line([312, 162, 345, 162], rgb(245, 95, 35), 5);
      const p1x = floor(170 + sin(t * 2) * 55);
      d.rect(p1x - 10, 260, p1x + 10, 315, rgb(225, 45, 55));
      d.ellipse(p1x - 9, 240, p1x + 9, 258, rgb(125, 75, 45));
      d.rect(265, 265, 285, 320, rgb(45, 165, 65));
      d.ellipse(266, 245, 284, 263, rgb(245, 210, 175));
      const p = (t * 0.85) % 1, bx = floor(p1x + (328 - p1x) * p), by = floor(260 - sin(p * PI) * 140 - p * 90);
      d.ellipse(bx - 10, by - 10, bx + 10, by + 10, rgb(240, 115, 30), rgb(40, 20, 0), 2);
    }],

    // 79. PRINCE-JUMP
    ["PRINCE-JUMP", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(45, 34, 28));
      d.rect(0, 330, 205, 365, rgb(155, 130, 105), rgb(70, 55, 45), 2);
      d.rect(285, 330, SIZE, 365, rgb(155, 130, 105), rgb(70, 55, 45), 2);
      const fh = 16 + floor(sin(t * 14) * 5);
      d.rect(140, 225, 148, 255, rgb(110, 70, 35));
      d.poly([[136, 225], [152, 225], [144, 225 - fh]], rgb(255, 195, 45));
      for (let sx = 210; sx < 285; sx += 16) d.poly([[sx, 410], [sx + 8, 375], [sx + 16, 410]], rgb(195, 205, 215));
      const p = (t * 0.75) % 1, px = floor(85 + p * 310);
      const jump = (p >= 0.3 && p <= 0.7) ? floor(sin(((p - 0.3) / 0.4) * PI) * 75) : 0, py = 330 - jump;
      d.rect(px - 8, py - 34, px + 8, py - 12, rgb(245, 245, 250));
      d.ellipse(px - 7, py - 46, px + 7, py - 32, rgb(240, 200, 165));
      d.line([px - 4, py - 12, px - 10, py], rgb(185, 160, 120), 4);
      d.line([px + 4, py - 12, px + 10, py], rgb(185, 160, 120), 4);
    }],

    // 80. TILE-WORLD
    ["TILE-WORLD", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, "#000");
      const tile = 28, ox = 68, oy = 72, sx = floor(t * 2);
      for (let r = 0; r < 10; r++) {
        for (let c = 0; c < 10; c++) {
          const x0 = ox + c * tile, y0 = oy + r * tile, h = mod((c + sx) * 13 + r * 29, 11);
          const col = h < 2 ? rgb(40, 90, 220) : h < 5 ? rgb(30, 130, 45) : h === 6 ? rgb(140, 140, 150) : rgb(65, 185, 70);
          d.rect(x0, y0, x0 + tile, y0 + tile, col);
        }
      }
      const cx = ox + 154, cy = oy + 154;
      d.rect(cx - 8, cy - 10, cx + 8, cy + 10, "#fff", rgb(220, 40, 40), 2);
      d.rect(68, 362, 412, 416, null, rgb(210, 210, 220), 2);
      for (let k = 0; k < 3; k++) d.rect(82, 372 + k * 14, 240 + (k % 2) * 80, 380 + k * 14, rgb(120, 240, 130));
    }],

    // 81. CIRCUS-POP
    ["CIRCUS-POP", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, "#000");
      const cols = [rgb(255, 235, 60), rgb(80, 240, 110), rgb(80, 195, 255)];
      for (let r = 0; r < 3; r++) {
        const spd = r % 2 === 0 ? 55 : -65;
        for (let i = 0; i < 9; i++) {
          const bx = floor(mod(i * 58 + t * spd, SIZE + 40)) - 20, by = 95 + r * 28;
          d.ellipse(bx - 10, by - 10, bx + 10, by + 10, cols[r]);
        }
      }
      const sx = floor(CENTER + sin(t * 1.4) * 90), tilt = floor(t * 2) % 2 === 0 ? 14 : -14;
      d.line([sx - 38, 385 + tilt, sx + 38, 385 - tilt], rgb(245, 245, 255), 5);
      d.poly([[sx, 385], [sx - 12, 405], [sx + 12, 405]], rgb(235, 65, 65));
      const py = floor(370 - abs(sin(t * 2.6)) * 255), px = floor(CENTER + cos(t * 1.3) * 110);
      d.ellipse(px - 8, py - 8, px + 8, py + 8, "#fff");
      d.line([px - 12, py + 8, px + 12, py + 8], rgb(255, 120, 180), 4);
    }],

    // 82. LCD-WATCH
    ["LCD-WATCH", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(175, 185, 155));
      const ink = rgb(30, 35, 28), ghost = rgb(158, 168, 140);
      d.rect(55, 75, 425, 405, null, ink, 4);
      const step = floor(t * 4.5) % 8;
      [85, 120, 155].forEach((r, idx) => {
        for (let k = 0; k < 8; k++) {
          const a = (195 + k * 21) * PI / 180, bx = CENTER + cos(a) * r, by = 330 + sin(a) * r;
          d.ellipse(bx - 8, by - 8, bx + 8, by + 8, (k + idx * 3) % 8 === step ? ink : ghost);
        }
      });
      d.ellipse(CENTER - 18, 255, CENTER + 18, 291, ink);
      d.rect(CENTER - 16, 291, CENTER + 16, 355, ink);
      const ay = step % 2 === 0 ? 305 : 325;
      d.line([CENTER - 16, 305, CENTER - 80, ay], ink, 9);
      d.line([CENTER + 16, 305, CENTER + 80, ay], ink, 9);
    }],

    // 83. POW-PIPE
    ["POW-PIPE", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, "#000");
      for (const fy of [165, 255, 355]) {
        d.rect(45, fy, 200, fy + 12, rgb(80, 190, 245));
        d.rect(280, fy, 435, fy + 12, rgb(80, 190, 245));
      }
      d.rect(140, 210, 340, 222, rgb(80, 190, 245));
      d.rect(CENTER - 18, 290, CENTER + 18, 322, floor(t * 4) % 2 === 0 ? rgb(255, 240, 80) : rgb(70, 145, 255), "#fff", 2);
      d.rect(45, 110, 95, 150, rgb(45, 195, 65));
      d.rect(385, 110, 435, 150, rgb(45, 195, 65));
      const jump = floor(abs(sin(t * 3.2)) * 55);
      d.rect(165, 325 - jump, 185, 355 - jump, rgb(235, 45, 45));
      d.rect(295, 325, 315, 355, rgb(55, 210, 70));
      const kx = floor(CENTER + sin(t * 1.8) * 75);
      d.ellipse(kx - 14, 192, kx + 14, 210, rgb(65, 225, 85));
    }],

    // 84. PIXEL-BALL
    ["PIXEL-BALL", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(55, 175, 65));
      d.poly([[CENTER, 125], [365, 240], [CENTER, 355], [115, 240]], rgb(195, 140, 75));
      d.poly([[CENTER, 165], [320, 240], [CENTER, 315], [160, 240]], rgb(55, 175, 65));
      d.ellipse(CENTER - 14, 226, CENTER + 14, 254, rgb(195, 140, 75));
      for (const [bx, by] of [[CENTER, 125], [365, 240], [CENTER, 355], [115, 240]]) d.rect(bx - 7, by - 7, bx + 7, by + 7, "#fff");
      const ph = (t * 0.7) % 1;
      let bx, by;
      if (ph < 0.45) { bx = CENTER; by = floor(240 + (ph / 0.45) * 115); }
      else { const p = (ph - 0.45) / 0.55; bx = floor(CENTER + p * 120); by = floor(355 - p * 270); }
      d.ellipse(bx - 5, by - 5, bx + 5, by + 5, "#fff");
      d.rect(CENTER - 8, 224, CENTER + 8, 244, rgb(245, 245, 255));
      d.rect(CENTER - 24, 342, CENTER - 8, 364, rgb(235, 55, 55));
    }],

    // 85. RED-FLEET
    ["RED-FLEET", (d, t) => {
      d.rect(0, 0, SIZE, 300, rgb(16, 22, 58));
      d.rect(0, 300, SIZE, SIZE, rgb(70, 95, 155));
      const scroll = floor(t * 95);
      for (let i = 0; i < 7; i++) {
        const cx = mod(i * 95 - scroll, SIZE + 100) - 50;
        d.ellipse(cx - 48, 278, cx + 48, 326, rgb(145, 165, 210));
      }
      for (const [bx, by, sc] of [[255, 185, 1.0], [155, 145, 0.75], [165, 235, 0.75]]) {
        const yy = by + floor(sin(t * 2.5 + bx) * 8), w = floor(36 * sc), h = floor(15 * sc);
        d.poly([[bx + w, yy], [bx - w, yy - h], [bx - floor(w / 2), yy], [bx - w, yy + h]], rgb(210, 45, 55), rgb(255, 210, 120), 2);
        d.rect(bx - 8, yy - h - 8, bx + 8, yy - h + 4, rgb(240, 240, 245));
      }
    }],

    // 86. FRAGILE-CAVE
    ["FRAGILE-CAVE", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(12, 8, 20));
      d.rect(45, 165, 210, 185, rgb(70, 130, 225));
      d.rect(265, 235, 435, 255, rgb(70, 130, 225));
      d.rect(45, 345, 435, 365, rgb(70, 130, 225));
      d.line([235, 110, 235, 345], rgb(235, 205, 120), 4);
      const ph = (t * 0.6) % 1;
      if (ph < 0.75) {
        const px = floor(105 + (ph / 0.75) * 105), py = 165;
        d.rect(px - 8, py - 24, px + 8, py, rgb(245, 95, 75));
        d.ellipse(px - 9, py - 34, px + 9, py - 20, rgb(255, 230, 50));
      } else if (floor(t * 14) % 2 === 0) {
        d.rect(215, 225, 245, 238, rgb(255, 230, 50));
      }
      const gx = floor(330 + sin(t * 2.4) * 45), gy = floor(175 + cos(t * 2) * 25);
      d.ellipse(gx - 14, gy - 14, gx + 14, gy + 14, rgb(130, 215, 255));
    }],

    // 87. SAMURAI-MAP
    ["SAMURAI-MAP", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(18, 45, 110));
      const provs = [
        [105,305,145,345],[145,275,195,315],[195,255,245,295],[245,235,295,275],
        [295,210,345,250],[325,165,375,210],[345,115,395,165],[225,295,275,335]
      ];
      const conq = floor(t * 1.1) % (provs.length + 1);
      provs.forEach((p, idx) => d.rect(p[0], p[1], p[2], p[3], idx < conq ? rgb(225, 55, 55) : rgb(75, 165, 75), rgb(235, 235, 220), 2));
      d.rect(85, 375, 395, 422, "#000", rgb(235, 215, 145), 2);
      for (let i = 0; i < 4; i++) d.rect(105 + i * 72, 390, 155 + i * 72, 406, rgb(235, 235, 220));
    }],

    // 88. BUMP-KNIGHT
    ["BUMP-KNIGHT", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(55, 165, 65));
      d.rect(0, 185, SIZE, 225, rgb(45, 115, 235));
      d.rect(210, 185, 270, 225, rgb(175, 125, 65));
      for (const [tx, ty] of [[115, 125], [345, 130], [125, 310], [355, 320]]) d.ellipse(tx - 24, ty - 24, tx + 24, ty + 24, rgb(25, 105, 35));
      const jx = floor(CENTER + sin(t * 2.5) * 85), jy = 285;
      d.rect(jx - 10, jy - 12, jx + 10, jy + 12, rgb(235, 55, 55), rgb(245, 245, 255), 2);
      const sx = floor(CENTER - sin(t * 2.5) * 65);
      d.ellipse(sx - 12, jy - 8, sx + 12, jy + 12, rgb(110, 245, 95));
      d.rect(295, 88, 395, 102, rgb(235, 50, 50), "#fff", 2);
    }],

    // 89. PUSH-BOX
    ["PUSH-BOX", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(28, 26, 32));
      const cell = 44, ox = 108, oy = 108;
      for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 6; c++) {
          const x0 = ox + c * cell, y0 = oy + r * cell;
          if (r === 0 || r === 5 || c === 0 || c === 5) d.rect(x0 + 2, y0 + 2, x0 + cell - 2, y0 + cell - 2, rgb(175, 85, 55), rgb(95, 40, 25), 2);
          else d.rect(x0, y0, x0 + cell, y0 + cell, rgb(70, 68, 78));
        }
      }
      const gx = ox + 4 * cell + 22, gy = oy + 3 * cell + 22;
      d.ellipse(gx - 9, gy - 9, gx + 9, gy + 9, rgb(235, 75, 85));
      const push = floor((t * 1.2) % 3) * cell, bx = ox + 2 * cell + push, by = oy + 3 * cell;
      d.rect(bx + 4, by + 4, bx + cell - 4, by + cell - 4, rgb(215, 165, 75), rgb(120, 80, 30), 3);
      d.line([bx + 6, by + 6, bx + cell - 6, by + cell - 6], rgb(140, 95, 35), 2);
      const px = bx - cell + 22, py = by + 22;
      d.ellipse(px - 12, py - 12, px + 12, py + 12, rgb(70, 160, 245));
    }],

    // 90. MYSTERY-ADV
    ["MYSTERY-ADV", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, "#000");
      d.rect(70, 75, 410, 275, rgb(35, 45, 75), rgb(230, 230, 240), 3);
      d.rect(185, 105, 295, 195, rgb(15, 25, 55), rgb(210, 210, 220), 2);
      d.ellipse(255, 118, 278, 141, rgb(245, 235, 160));
      d.rect(140, 220, 340, 272, rgb(135, 85, 45), rgb(80, 45, 20), 2);
      const mx = floor(240 + sin(t * 2) * 95), my = floor(185 + cos(t * 1.5) * 45);
      d.ellipse(mx - 14, my - 14, mx + 14, my + 14, null, rgb(255, 230, 80), 3);
      d.line([mx + 10, my + 10, mx + 24, my + 24], rgb(255, 230, 80), 4);
      d.rect(70, 292, 410, 405, "#000", rgb(230, 230, 240), 3);
      const lines = floor(t * 2.5) % 4 + 1;
      for (let i = 0; i < lines; i++) d.rect(92, 310 + i * 22, 360 - (i % 2) * 55, 322 + i * 22, rgb(235, 235, 245));
    }],

    // 91. TOP-GP
    ["TOP-GP", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(35, 135, 55));
      const scroll = floor(t * 320);
      d.rect(120, 0, 360, SIZE, rgb(48, 50, 58));
      d.line([124, 0, 124, SIZE], rgb(245, 245, 245), 4);
      d.line([356, 0, 356, SIZE], rgb(245, 245, 245), 4);
      for (let y = -40; y < SIZE + 40; y += 48) {
        const ly = y + mod(scroll, 48);
        d.rect(CENTER - 3, ly, CENTER + 3, ly + 22, rgb(255, 225, 60));
      }
      const wy = mod(floor(scroll / 2), SIZE + 120) - 60;
      d.ellipse(150, wy, 230, wy + 45, rgb(70, 175, 255));
      [[175, rgb(60, 140, 255)], [305, rgb(255, 215, 50)]].forEach(([rx, col], idx) => {
        const ry = mod(floor(t * 180) + idx * 240, SIZE + 80) - 40;
        d.rect(rx - 14, ry - 22, rx + 14, ry + 22, col, rgb(20, 20, 20), 2);
      });
      const px = floor(CENTER + sin(t * 2.4) * 75), py = 355;
      d.rect(px - 14, py - 24, px + 14, py + 24, rgb(235, 35, 45), "#fff", 2);
      d.rect(px - 20, py - 14, px - 13, py - 2, rgb(15, 15, 15));
      d.rect(px + 13, py - 14, px + 20, py - 2, rgb(15, 15, 15));
    }],

    // 92. WALL-CANNON
    ["WALL-CANNON", (d, t) => {
      d.rect(0, 0, 300, SIZE, rgb(55, 145, 65));
      d.rect(300, 0, SIZE, SIZE, rgb(30, 85, 195));
      d.rect(95, 130, 255, 350, null, rgb(185, 175, 155), 16);
      d.rect(145, 205, 205, 275, rgb(205, 190, 160), rgb(95, 85, 70), 3);
      for (const cy of [165, 240, 315]) {
        d.ellipse(220, cy - 10, 240, cy + 10, rgb(40, 40, 45));
        d.line([230, cy, 252, cy], rgb(25, 25, 30), 6);
      }
      const sy = floor(240 + sin(t * 1.5) * 90);
      d.poly([[345, sy], [405, sy], [392, sy + 20], [358, sy + 20]], rgb(140, 80, 40));
      d.poly([[375, sy - 26], [375, sy], [398, sy - 8]], rgb(245, 245, 245));
      const p = (t * 1.1) % 1, bx = floor(252 + p * 120), by = floor(240 + (sy - 240) * p - sin(p * PI) * 45);
      d.ellipse(bx - 5, by - 5, bx + 5, by + 5, rgb(255, 235, 90));
      if (p > 0.9) d.ellipse(355, sy - 15, 395, sy + 25, rgb(255, 140, 40));
    }],

    // 93. ROLL-SLOPE
    ["ROLL-SLOPE", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(12, 16, 32));
      for (let i = 0; i < 6; i++) {
        const yOff = 95 + i * 44;
        for (let j = 0; j < 5; j++) {
          const cx = 120 + j * 56 + (i % 2) * 28, cy = yOff;
          d.poly([[cx, cy - 18], [cx + 28, cy], [cx, cy + 18], [cx - 28, cy]], (i + j) % 2 === 0 ? rgb(85, 155, 205) : rgb(65, 125, 175), rgb(180, 225, 255), 1);
        }
      }
      const p = (t * 0.55) % 1, mx = floor(130 + p * 210 + sin(t * 5) * 18), my = floor(115 + p * 235);
      d.ellipse(mx - 10, my + 8, mx + 12, my + 16, rgb(15, 25, 45));
      d.ellipse(mx - 14, my - 14, mx + 14, my + 14, rgb(55, 145, 255), rgb(220, 245, 255), 2);
      d.ellipse(mx - 7, my - 8, mx - 2, my - 3, "#fff");
    }],

    // 94. FANTASY-RUN
    ["FANTASY-RUN", (d, t) => {
      const h = 215;
      d.rect(0, 0, SIZE, h, rgb(225, 130, 175));
      d.rect(0, 0, SIZE, 120, rgb(120, 95, 205));
      const ph = t * 12;
      for (let y = h; y < SIZE; y += 6) {
        const p = (y - h) / (SIZE - h), ri = floor(ph + 6 / (p + 0.08));
        const c1 = ri % 2 === 0 ? rgb(65, 210, 85) : rgb(35, 155, 55);
        const c2 = ri % 2 === 0 ? rgb(35, 155, 55) : rgb(65, 210, 85);
        d.rect(0, y, SIZE, y + 6, c1);
        for (const k of [-2, 0, 2]) {
          const x0 = floor(CENTER + (k - 0.5) * (40 + p * 180)), x1 = floor(CENTER + (k + 0.5) * (40 + p * 180));
          d.rect(x0, y, x1, y + 6, c2);
        }
      }
      const p = (t * 0.8) % 1, oy = floor(h + Math.pow(p, 1.7) * 145), ox = floor(CENTER + 35 + Math.pow(p, 1.4) * 140), s = floor(8 + p * 42);
      d.rect(ox - floor(s / 2), oy - s * 2, ox + floor(s / 2), oy, rgb(235, 210, 170), rgb(120, 90, 60), 2);
      const hx = floor(CENTER + sin(t * 2.2) * 85), hy = floor(315 + cos(t * 2.8) * 35);
      d.rect(hx - 12, hy - 22, hx + 12, hy + 16, rgb(235, 45, 55));
      d.ellipse(hx - 9, hy - 36, hx + 9, hy - 18, rgb(255, 215, 175));
      const lp = (t * 3.5) % 1, lx = floor(hx + (CENTER - hx) * lp), ly = floor(hy - 8 + (h - hy) * lp), lr = max(3, floor(14 * (1 - lp)));
      d.ellipse(lx - lr, ly - lr, lx + lr, ly + lr, rgb(255, 245, 120));
    }],

    // 95. JET-LOCK
    ["JET-LOCK", (d, t) => {
      const roll = sin(t * 1.4) * 0.42, dy = floor(Math.tan(roll) * 260);
      d.poly([[0, 0], [SIZE, 0], [SIZE, CENTER + dy], [0, CENTER - dy]], rgb(70, 155, 245));
      d.poly([[0, CENTER - dy], [SIZE, CENTER + dy], [SIZE, SIZE], [0, SIZE]], rgb(25, 75, 175));
      const ex = floor(CENTER + cos(t * 2) * 90), ey = floor(175 + sin(t * 1.7) * 45);
      d.poly([[ex, ey - 10], [ex - 18, ey + 8], [ex + 18, ey + 8]], rgb(195, 200, 210));
      d.rect(ex - 22, ey - 18, ex + 22, ey + 18, null, floor(t * 6) % 2 === 0 ? rgb(255, 50, 50) : rgb(80, 255, 120), 2);
      const mp = (t * 1.6) % 1, mx = floor(CENTER + (ex - CENTER) * mp), my = floor(340 + (ey - 340) * mp);
      d.line([CENTER, 340, mx, my], rgb(245, 245, 255), max(2, floor(8 * (1 - mp))));
      const jx = floor(CENTER + sin(t * 1.4) * 55), jy = 345;
      d.poly([[jx, jy - 26], [jx - 56, jy + 12], [jx - 14, jy + 18], [jx + 14, jy + 18], [jx + 56, jy + 12]], rgb(210, 215, 225), rgb(70, 75, 85), 2);
      const fc = floor(t * 16) % 2 === 0 ? rgb(255, 185, 45) : rgb(255, 95, 30);
      d.ellipse(jx - 16, jy + 12, jx - 4, jy + 26, fc);
      d.ellipse(jx + 4, jy + 12, jx + 16, jy + 26, fc);
    }],

    // 96. BEAT-DOG
    ["BEAT-DOG", (d, t) => {
      d.rect(0, 0, SIZE, 310, rgb(255, 220, 95));
      d.rect(0, 310, SIZE, SIZE, rgb(210, 140, 70));
      d.rect(60, 105, 420, 145, rgb(35, 35, 45), "#fff", 3);
      const bc = [rgb(255, 85, 115), rgb(90, 185, 255), rgb(85, 235, 125), rgb(245, 130, 225)];
      for (let i = 0; i < 5; i++) {
        const ix = 95 + i * 68, r = floor(t * 3.5) % 5 === i ? 14 : 10;
        d.ellipse(ix - r, 125 - r, ix + r, 125 + r, bc[i % 4], "#fff", 2);
      }
      const b = floor(abs(sin(t * 7)) * 18);
      d.rect(140, 255 - b, 180, 315 - b, rgb(70, 150, 245), rgb(20, 20, 20), 2);
      d.ellipse(142, 215 - b, 178, 255 - b, rgb(215, 165, 105), rgb(20, 20, 20), 2);
      d.pieslice(138, 195 - b, 182, 235 - b, 180, 360, rgb(255, 115, 40), rgb(20, 20, 20), 2);
      const b2 = 18 - b;
      d.rect(295, 245 - b2, 340, 315 - b2, rgb(245, 245, 250), rgb(20, 20, 20), 2);
      d.ellipse(292, 195 - b2, 343, 245 - b2, rgb(240, 195, 115), rgb(20, 20, 20), 2);
      d.poly([[318, 165 - b2], [308, 198 - b2], [328, 198 - b2]], rgb(65, 195, 75));
    }],

    // 97. LINE-LINK
    ["LINE-LINK", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(178, 192, 152));
      const ink = rgb(30, 38, 28), cols = 5, rows = 7, cw = 56, ch = 44, ox = CENTER - (cols * cw) / 2, oy = 88;
      d.rect(ox - 4, oy - 4, ox + cols * cw + 4, oy + rows * ch + 4, null, ink, 4);
      const flash = (t % 3.5) > 2.7, shift = floor(t / 3.5);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x0 = ox + c * cw, y0 = oy + r * ch;
          d.rect(x0, y0, x0 + cw, y0 + ch, null, rgb(145, 158, 122), 1);
          if (r === 3) {
            if (flash && floor(t * 14) % 2 === 0) continue;
            if (c % 2 === 0) d.line([x0, y0 + ch, x0 + cw, y0], ink, 5);
            else d.line([x0, y0, x0 + cw, y0 + ch], ink, 5);
          } else if (r >= 4) {
            if ((r + c + shift) % 2 === 0) d.line([x0, y0, x0 + cw, y0 + ch], ink, 4);
            else d.line([x0, y0 + ch, x0 + cw, y0], ink, 4);
          }
        }
      }
      const cx0 = ox + (floor(t * 2) % cols) * cw;
      d.rect(cx0 + 2, oy + 2 * ch + 2, cx0 + cw - 2, oy + 4 * ch - 2, null, ink, 4);
    }],

    // 98. COURT-RALLY
    ["COURT-RALLY", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, rgb(45, 155, 65));
      d.poly([[125, 115], [355, 115], [415, 385], [65, 385]], rgb(55, 175, 75), "#fff", 3);
      d.line([95, 240, 385, 240], rgb(245, 245, 250), 5);
      const p = (t * 0.9) % 2, prog = p < 1 ? p : 2 - p;
      const bx = floor(CENTER + sin(t * 1.6) * 75), by = floor(125 + prog * 240);
      d.rect(bx - 10, 100, bx + 10, 126, rgb(235, 55, 55));
      d.rect(bx - 12, 355, bx + 12, 388, rgb(55, 115, 245));
      const arc = floor(sin(prog * PI) * 28);
      d.ellipse(bx - 5, by - 5 - arc, bx + 5, by + 5 - arc, rgb(255, 240, 60));
    }],

    // 99. RED-TREASURE
    ["RED-TREASURE", (d, t) => {
      d.rect(0, 0, SIZE, SIZE, "#000");
      const rb = rgb(255, 25, 25), rm = rgb(165, 10, 10), rd = rgb(75, 0, 0);
      for (let x = 60; x < 420; x += 72) d.rect(x, 125, x + 48, 275, rd, rm, 2);
      const scroll = floor(t * 95);
      for (let gx = -mod(scroll, 36); gx < SIZE + 36; gx += 36) d.rect(gx, 335, gx + 34, 375, rm, rb, 2);
      d.rect(310, 295, 360, 335, rd, rb, 3);
      d.line([310, 312, 360, 312], rb, 2);
      const wx = floor(145 + abs(sin(t * 1.8)) * 95), wy = 335 - floor(abs(sin(t * 3.6)) * 55);
      d.rect(wx - 16, wy - 36, wx + 16, wy, rb);
      d.rect(wx - 12, wy - 48, wx + 14, wy - 34, rm, rb, 2);
    }],

    // 100. FACE-FISH
    ["FACE-FISH", (d, t) => {
      d.rect(0, 0, SIZE, 360, rgb(18, 68, 88));
      d.rect(0, 360, SIZE, SIZE, rgb(135, 115, 80));
      for (const wx of [95, 130, 355, 390]) d.line([wx, 360, wx + floor(sin(t * 2.2 + wx) * 14), 220], rgb(45, 145, 75), 8);
      for (let i = 0; i < 8; i++) {
        const by = 355 - floor((t * 70 + i * 48) % 280), bx = 345 + floor(sin(t * 4 + i) * 12);
        d.ellipse(bx - 5, by - 5, bx + 5, by + 5, null, rgb(175, 235, 255), 2);
      }
      const fx = floor(CENTER + sin(t * 1.1) * 45), fy = floor(245 + cos(t * 1.7) * 22), tail = floor(sin(t * 8) * 10);
      d.poly([[fx + 36, fy], [fx + 76, fy - 24 + tail], [fx + 76, fy + 24 + tail]], rgb(125, 165, 155));
      d.ellipse(fx - 46, fy - 30, fx + 46, fy + 30, rgb(145, 185, 175), rgb(70, 105, 100), 2);
      d.ellipse(fx - 42, fy - 24, fx + 2, fy + 24, rgb(225, 195, 165));
      d.line([fx - 34, fy - 12, fx - 22, fy - 12], rgb(55, 45, 40), 2);
      d.line([fx - 16, fy - 12, fx - 4, fy - 12], rgb(55, 45, 40), 2);
      d.ellipse(fx - 31, fy - 8, fx - 25, fy - 2, rgb(25, 25, 30));
      d.ellipse(fx - 13, fy - 8, fx - 7, fy - 2, rgb(25, 25, 30));
      const mh = floor(t * 5) % 2 === 0 ? 6 : 2;
      d.ellipse(fx - 26, fy + 8 - mh, fx - 12, fy + 8 + mh, rgb(155, 65, 65));
      if (floor(t * 0.7) % 2 === 0) {
        d.roundRect(fx - 95, fy - 82, fx + 25, fy - 42, 10, rgb(245, 245, 250), rgb(30, 40, 50), 2);
        d.rect(fx - 78, fy - 66, fx + 6, fy - 58, rgb(50, 60, 70));
      }
    }],
  ];

  list.forEach(([name, draw]) => window.RETRO_GAMES.push({ name, draw }));
})();
