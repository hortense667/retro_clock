#pragma once
#include <tuple>
#include <array>
#include "pil_draw.h"

// 51. SPINACH-HEART
static void draw_game_051(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(15, 20, 45));
      for (auto fy : {165, 260, 355}) d.rect(65, fy, 415, fy + 10, rgb(195, 115, 55));
      for (int i = 0; i < 3; i++) {
        auto hy = flr(110 + (fmodf((t * 75 + i * 95), (float)(245)))); auto hx = flr(150 + i * 90 + sinf(t * 4 + i) * 24);
        d.ellipse(hx - 10, hy - 8, hx, hy + 2, rgb(255, 90, 155));
        d.ellipse(hx, hy - 8, hx + 10, hy + 2, rgb(255, 90, 155));
        d.poly({{hx - 10, hy}, {hx + 10, hy}, {hx, hy + 12}}, rgb(255, 90, 155));
      }
      auto px = flr(CENTER + sinf(t * 2.1) * 110);
      d.rect(px - 10, 325, px + 10, 355, rgb(35, 90, 220));
      d.rect(px - 10, 315, px + 10, 325, rgb(255,255,255));
    
}

// 52. TOWER-GOLD
static void draw_game_052(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(20, 16, 12));
      for (auto x : {110, 195, 285, 370}) d.line(x, 95, x, 385, rgb(70, 115, 205), 6);
      for (auto y : {120, 210, 300, 385}) d.line(110, y, 370, y, rgb(70, 115, 205), 6);
      d.ellipse(142, 148, 162, 168, NONE, rgb(255, 225, 50), 3);
      d.line(152, 168, 152, 188, rgb(255, 225, 50), 3);
      d.rect(315, 330, 345, 358, rgb(195, 120, 35), rgb(255, 230, 90), 2);
      auto gx = flr(240 + sinf(t * 1.9) * 70);
      d.rect(gx - 11, 240, gx + 11, 268, rgb(245, 205, 45), rgb(140, 90, 10), 2);
      d.ellipse(230, 152, 256, 174, rgb(70, 225, 95));
    
}

// 53. PAINT-CAR
static void draw_game_053(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(18, 22, 52));
      auto scroll = flr(t * 140);
      for (int i = 0; i < 6; i++) {
        auto bx = fmod_pos(i * 100 - flr(scroll / 3), SIZE + 100) - 50; auto bh = 110 + (i % 3) * 35;
        d.rect(bx, 370 - bh, bx + 60, 370, rgb(35, 45, 85));
      }
      for (auto fy : {210, 290, 370}) d.rect(0, fy, SIZE, fy + 10, rgb(235, 65, 65));
      d.rect(0, 370, 240, 380, rgb(245, 245, 255));
      auto cy = 352 - flr(fabsf(sinf(t * 3)) * 75);
      d.rect(215, cy - 12, 265, cy + 10, rgb(245, 245, 255), rgb(60, 160, 255), 2);
      d.ellipse(220, cy + 4, 234, cy + 18, rgb(30, 30, 35));
      d.ellipse(246, cy + 4, 260, cy + 18, rgb(30, 30, 35));
    
}

// 54. STAR-SHOT
static void draw_game_054(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(8, 8, 22));
      auto scroll = flr(t * 160);
      for (int r = -1; r < 8; r++) {
        auto ty = fmod_pos(r * 72 + scroll, SIZE + 72) - 72;
        for (int c = 0; c < 5; c++) {
          auto tx = 70 + c * 80;
          d.rect(tx, ty, tx + 60, ty + 52, NONE, rgb(75, 95, 165), 2);
          d.ellipse(tx + 22, ty + 18, tx + 38, ty + 34, NONE, rgb(140, 160, 220), 1);
        }
      }
      auto sx = flr(CENTER + sinf(t * 2.6) * 115);
      d.poly({{sx, 350}, {sx - 18, 385}, {sx + 18, 385}}, rgb(240, 245, 255));
      for (int k = 0; k < 4; k++) {
        auto ly = 345 - flr(fmodf((t * 520 + k * 90), (float)(320)));
        d.rect(sx - 3, ly, sx + 3, ly + 16, rgb(255, 240, 80));
      }
    
}

// 55. KUNG-TOWER
static void draw_game_055(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, 340, rgb(195, 170, 125));
      d.rect(0, 340, SIZE, SIZE, rgb(140, 95, 55));
      auto scroll = flr(t * 90);
      for (int i = 0; i < 5; i++) {
        auto px = fmod_pos(i * 125 - scroll, SIZE + 125) - 60;
        d.rect(px, 60, px + 24, 340, rgb(155, 45, 35));
        d.rect(px + 42, 130, px + 95, 210, rgb(60, 40, 30), rgb(95, 65, 40), 3);
      }
      auto kick = flr(t * 4) % 2 == 0;
      d.ellipse(190, 260, 210, 280, rgb(255, 215, 175));
      d.rect(188, 280, 212, 315, rgb(245, 245, 245));
      d.line(200, 315, 192, 340, rgb(50, 90, 210), 6);
      d.line(210, 305, kick ? 248 : 212, kick ? 290 : 340, rgb(50, 90, 210), 6);
      auto ex = 420 - flr(fmodf((t * 140), (float)(200)));
      d.rect(ex - 10, 275, ex + 10, 340, rgb(155, 65, 210));
    
}

// 56. SLASH-MAZE
static void draw_game_056(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(108, 94, 181));
      d.rect(48, 48, 432, 432, rgb(53, 40, 121));
      auto step = 24; auto shift = flr(t * 2.5);
      for (int r = 0; r < 16; r++) {
        for (int c = 0; c < 16; c++) {
          auto x0 = 48 + c * step; auto y0 = 48 + r * step;
          if (((r + shift) * 19 + c * 37 + (r + shift) * c) % 2 == 0)
            d.line(x0, y0, x0 + step, y0 + step, rgb(124, 112, 218), 3);
          else
            d.line(x0 + step, y0, x0, y0 + step, rgb(124, 112, 218), 3);
        }
      }
    
}

// 57. MOON-LAND
static void draw_game_057(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      auto white = rgb(235, 245, 255);
      d.polyline({{0,320},{85,290},{145,360},{200,360},{280,360},{335,305},{410,345},{480,310}}, white, 2);
      d.line(200, 360, 280, 360, rgb(90, 255, 130), 4);
      auto p = fmodf((t * 0.25), (float)(1)); auto lx = flr(CENTER + sinf(t * 1.2) * 35 * (1 - p)); auto ly = flr(115 + p * 218);
      d.poly({{lx, ly - 16}, {lx - 14, ly}, {lx + 14, ly}}, NONE, white, 2);
      d.line(lx - 10, ly, lx - 18, ly + 14, white, 2);
      d.line(lx + 10, ly, lx + 18, ly + 14, white, 2);
      if (flr(t * 10) % 2 == 0) d.poly({{lx - 6, ly + 2}, {lx + 6, ly + 2}, {lx, ly + 26}}, NONE, rgb(255, 190, 60), 2);
    
}

// 58. LIGHT-CYCLE
static void draw_game_058(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(4, 8, 22));
      for (int g = 60; g < SIZE; g += 40) {
        d.line(g, 0, g, SIZE, rgb(15, 35, 70), 1);
        d.line(0, g, SIZE, g, rgb(15, 35, 70), 1);
      }
      auto p = fmodf((t * 0.4), (float)(1)); auto l1 = flr(p * 260);
      d.line(110, 340, 110, fmaxf(120, 340 - l1), rgb(40, 225, 255), 5);
      if (l1 > 220) d.line(110, 120, 110 + (l1 - 220) * 4, 120, rgb(40, 225, 255), 5);
      d.line(370, 140, 370, fminf(360, 140 + l1), rgb(255, 145, 35), 5);
      if (l1 > 220) d.line(370, 360, 370 - (l1 - 220) * 4, 360, rgb(255, 145, 35), 5);
    
}

// 59. GEM-DROP
static void draw_game_059(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(18, 12, 28));
      auto ox = 144; auto oy = 72; auto cell = 32;
      d.rect(ox - 4, oy - 4, ox + 6 * cell + 4, oy + 10 * cell + 4, rgb(8, 6, 16), rgb(210, 185, 110), 4);
      int32_t gems[] = {rgb(245, 50, 75), rgb(255, 215, 45), rgb(55, 225, 115), rgb(65, 155, 255), rgb(215, 75, 245)};
      for (int r = 6; r < 10; r++) {
        for (int c = 0; c < 6; c++) {
          auto cx = ox + c * cell + 16; auto cy = oy + r * cell + 16;
          d.poly({{cx, cy - 12}, {cx + 12, cy}, {cx, cy + 12}, {cx - 12, cy}}, gems[(r * 2 + c) % 5], rgb(255,255,255), 1);
        }
      }
      auto dy = oy + flr(((fmodf(t, 1.6f)) / 1.6) * 140); auto cx = ox + (1 + flr(t / 1.6) % 4) * cell + 16;
      for (int k = 0; k < 3; k++) {
        auto cy = dy + k * cell;
        d.poly({{cx, cy - 12}, {cx + 12, cy}, {cx, cy + 12}, {cx - 12, cy}}, gems[(flr(t) + k) % 5], rgb(255,255,255), 1);
      }
    
}

// 60. DREAM-WING
static void draw_game_060(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, 300, rgb(135, 215, 255));
      d.rect(0, 300, SIZE, SIZE, rgb(255, 165, 210));
      auto scroll = flr(t * 110);
      for (int i = 0; i < 6; i++) {
        auto cx = fmod_pos(i * 110 - scroll, SIZE + 110) - 55;
        d.ellipse(cx - 40, 275, cx + 40, 325, rgb(255, 200, 230));
        d.ellipse(cx - 25, 110 + (i % 2) * 35, cx + 25, 145 + (i % 2) * 35, rgb(255, 245, 160));
      }
      auto oy = flr(210 + sinf(t * 2.8) * 55); auto ox = 175; auto wing = flr(t * 10) % 2 == 0 ? 14 : -6;
      d.poly({{ox - 6, oy - 14}, {ox - 24, oy - 24 - wing}, {ox + 4, oy - 12}}, rgb(75, 235, 130));
      d.ellipse(ox - 18, oy - 15, ox + 18, oy + 15, rgb(255, 95, 115), rgb(255,255,255), 2);
      d.ellipse(ox + 2, oy - 8, ox + 14, oy + 4, rgb(255, 240, 70));
      auto sx = ox + 25 + flr(fmodf((t * 360), (float)(260)));
      d.ellipse(sx - 6, oy - 6, sx + 6, oy + 6, rgb(255, 255, 100));
    
}

// 61. WORLD-TREE
static void draw_game_061(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, 275, rgb(70, 155, 245));
      d.rect(0, 275, SIZE, SIZE, rgb(60, 175, 70));
      d.rect(CENTER - 24, 175, CENTER + 24, 285, rgb(135, 90, 50));
      auto glow = flr(sinf(t * 3) * 18);
      d.ellipse(CENTER - 115, 70, CENTER + 115, 200, rgb(45, 165, 85));
      d.ellipse(CENTER - 90, 85, CENTER + 90, 185, rgb(90, 210, 110));
      auto rs = 14 + flr(fabsf(sinf(t * 4)) * 8);
      d.ellipse(CENTER - rs, 115 - rs, CENTER + rs, 115 + rs, rgb(255, 245, 150));
      for (int i = 0; i < 12; i++) {
        auto a = t * 0.9 + i * 0.55;
        auto ox = flr(CENTER + cosf(a) * (95 + (i % 3) * 30)); auto oy = flr(145 + sinf(a * 1.4) * 55);
        d.ellipse(ox - 4, oy - 4, ox + 4, oy + 4, i % 2 == 0 ? rgb(255, 230 + glow, 120) : rgb(160, 235, 255));
      }
      int32_t pcols[] = {rgb(110, 75, 195), rgb(50, 150, 220), rgb(225, 55, 65), rgb(70, 200, 130)};
      auto bx = flr(fmodf((t * 65), (float)((SIZE + 180)))) - 90;
      { int idx = 0; for (auto &col : pcols) { 
        auto px = bx - idx * 32; auto py = 335 + (flr(t * 6 + idx) % 2 == 0 ? -3 : 0);
        d.rect(px - 8, py - 24, px + 8, py - 12, rgb(255, 215, 180));
        d.rect(px - 9, py - 12, px + 9, py + 4, col);
        d.rect(px - 8, py - 28, px + 8, py - 22, idx == 0 ? rgb(85, 55, 35) : col);
       idx++; } }
      auto yx = flr(CENTER + sinf(t * 1.8) * 110); auto yy = 390 + (flr(t * 8) % 2 == 0 ? -4 : 0);
      d.ellipse(yx - 10, yy - 18, yx + 10, yy + 4, rgb(245, 245, 250), rgb(170, 175, 190), 1);
      d.point(yx - 4, yy - 10, rgb(20, 20, 20));
      d.point(yx + 4, yy - 10, rgb(20, 20, 20));
    
}

// 62. SKY-SHIP
static void draw_game_062(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(28, 78, 195));
      auto sx = flr(t * 85);
      for (int i = 0; i < 5; i++) {
        auto cx = fmod_pos(i * 150 - sx, SIZE + 160) - 80; auto cy = 120 + (i % 3) * 110;
        d.ellipse(cx - 55, cy - 35, cx + 55, cy + 35, rgb(55, 165, 65));
        d.poly({{cx, cy - 22}, {cx - 18, cy + 12}, {cx + 18, cy + 12}}, rgb(150, 115, 70));
      }
      auto ay = flr(CENTER + sinf(t * 2.4) * 18);
      d.ellipse(CENTER - 26, ay + 42, CENTER + 26, ay + 56, rgb(15, 45, 120));
      d.poly({{CENTER + 34, ay}, {CENTER - 26, ay - 16}, {CENTER - 18, ay}, {CENTER - 26, ay + 16}}, rgb(210, 155, 75), rgb(255, 235, 180), 2);
      auto pr = flr(t * 18) % 2 == 0 ? 24 : 8;
      d.line(CENTER - 4, ay - pr, CENTER - 4, ay + pr, rgb(240, 245, 255), 3);
    
}

// 63. SUBURB-RPG
static void draw_game_063(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(105, 195, 95));
      auto scroll = flr(t * 75);
      d.rect(0, 250, SIZE, 345, rgb(115, 115, 125));
      for (int i = 0; i < 6; i++) {
        auto dx = fmod_pos(i * 95 - scroll, SIZE + 95) - 45;
        d.rect(dx, 294, dx + 42, 300, rgb(255, 230, 80));
      }
      int32_t hc[] = {rgb(235, 95, 95), rgb(95, 165, 240), rgb(245, 210, 85)};
      for (int i = 0; i < 4; i++) {
        auto hx = fmod_pos(i * 155 - scroll, SIZE + 155) - 75;
        d.rect(hx, 155, hx + 82, 235, rgb(245, 240, 225), rgb(60, 60, 70), 2);
        d.poly({{hx - 8, 155}, {hx + 41, 112}, {hx + 90, 155}}, hc[i % 3]);
      }
      { std::vector<int32_t> _arr = {rgb(235, 50, 50), rgb(255, 140, 200), rgb(80, 140, 245)}; for (int idx = 0; idx < (int)_arr.size(); idx++) { auto col = _arr[idx]; 
        auto px = 260 - idx * 36; auto py = 290 + (flr(t * 7 + idx) % 2 == 0 ? -3 : 0);
        d.rect(px - 9, py - 24, px + 9, py - 12, rgb(255, 215, 175));
        d.rect(px - 10, py - 28, px + 12, py - 22, col);
        d.rect(px - 9, py - 12, px + 9, py + 4, col);
       } }
    
}

// 64. TIME-GATE
static void draw_game_064(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(6, 10, 28));
      for (int r = 190; r > 20; r -= 24) {
        auto a = t * (2.5 - r * 0.008) * 180 / 3.14159265f;
        d.arc(CENTER - r, CENTER - r, CENTER + r, CENTER + r, a, a + 250, rgb(60, 160 + (r % 80), 255), 4);
      }
      for (int i = 0; i < 16; i++) {
        auto p = 1 - (fmodf((t * 0.6 + i * 0.0625), (float)(1))); auto a = i * 1.3 + t * 3;
        auto px = CENTER + cosf(a) * (p * 195); auto py = CENTER + sinf(a) * (p * 195);
        d.ellipse(px - 3, py - 3, px + 3, py + 3, rgb(210, 245, 255));
      }
      d.ellipse(CENTER - 18, CENTER - 18, CENTER + 18, CENTER + 18, rgb(220, 250, 255));
    
}

// 65. MORPH-CAVE
static void draw_game_065(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(6, 4, 14));
      for (int bx = 40; bx < 440; bx += 28) {
        d.rect(bx, 110, bx + 26, 136, rgb(70, 55, 125), rgb(120, 95, 185), 1);
        d.rect(bx, 355, bx + 26, 381, rgb(70, 55, 125), rgb(120, 95, 185), 1);
      }
      auto mx = flr(CENTER + sinf(t * 2.3) * 130); auto my = 342;
      d.ellipse(mx - 12, my - 12, mx + 12, my + 12, rgb(235, 65, 45), rgb(255, 215, 60), 3);
      auto ex = flr(CENTER + cosf(t * 1.5) * 95); auto ey = flr(220 + sinf(t * 2.8) * 35);
      d.ellipse(ex - 26, ey - 20, ex + 26, ey + 14, rgb(75, 215, 145), rgb(180, 255, 210), 2);
      for (auto ox : {-10, 0, 10}) d.ellipse(ex + ox - 5, ey - 8, ex + ox + 5, ey + 2, rgb(245, 60, 75));
    
}

// 66. BLUE-BUSTER
static void draw_game_066(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(18, 28, 65));
      auto scroll = flr(t * 110);
      for (int bx = -fmod_pos(scroll, 40); bx < SIZE + 40; bx += 40) d.rect(bx, 340, bx + 38, 380, rgb(90, 125, 185), rgb(180, 215, 255), 2);
      auto rx = 165; auto ry = 340 - flr(fabsf(sinf(t * 2.8)) * 70);
      d.ellipse(rx - 13, ry - 36, rx + 13, ry - 14, rgb(45, 120, 245));
      d.rect(rx - 6, ry - 30, rx + 10, ry - 18, rgb(255, 215, 180));
      d.rect(rx - 10, ry - 14, rx + 10, ry, rgb(70, 190, 255));
      for (int k = 0; k < 3; k++) {
        auto lx = rx + 20 + flr(fmodf((t * 380 + k * 95), (float)(270)));
        d.ellipse(lx - 7, ry - 20, lx + 7, ry - 10, rgb(255, 240, 70));
      }
    
}

// 67. CASTLE-WHIP
static void draw_game_067(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(18, 12, 34));
      d.ellipse(285, 85, 365, 165, rgb(245, 235, 180));
      d.rect(0, 345, SIZE, SIZE, rgb(85, 70, 90));
      for (int bx = 0; bx < SIZE; bx += 32) d.rect(bx, 345, bx + 30, 368, NONE, rgb(45, 35, 50), 2);
      auto hx = 175;
      d.rect(hx - 10, 305, hx + 10, 345, rgb(185, 115, 55));
      d.ellipse(hx - 8, 289, hx + 8, 305, rgb(255, 210, 175));
      if (flr(t * 3.5) % 2 == 0) d.line(hx + 10, 315, hx + 115, 315, rgb(235, 210, 145), 4);
      auto bx = SIZE - flr(fmodf((t * 150), (float)((SIZE + 60)))); auto by = 290 + flr(sinf(t * 8) * 24); auto fl = flr(t * 12) % 2 == 0 ? 12 : -6;
      d.poly({{bx, by}, {bx - 16, by - fl}, {bx + 16, by - fl}}, rgb(195, 70, 215));
    
}

// 68. SPREAD-RUN
static void draw_game_068(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, 280, rgb(20, 75, 45));
      d.rect(0, 280, SIZE, SIZE, rgb(25, 65, 155));
      d.rect(0, 290, SIZE, 312, rgb(155, 95, 50), rgb(90, 50, 20), 2);
      auto sx = 155; auto sy = 290;
      d.rect(sx - 8, sy - 24, sx + 8, sy, rgb(55, 125, 245));
      d.ellipse(sx - 7, sy - 36, sx + 7, sy - 22, rgb(255, 210, 175));
      for (int k = -2; k <= 2; k++) {
        auto dist = fmodf((t * 320), (float)(260)); auto a = k * 0.22;
        auto bx = sx + 14 + cosf(a) * dist; auto by = sy - 18 + sinf(a) * dist;
        d.ellipse(bx - 6, by - 6, bx + 6, by + 6, rgb(255, 65, 55), rgb(255, 235, 120), 2);
      }
    
}

// 69. SPIN-LOOP
static void draw_game_069(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, 340, rgb(65, 155, 255));
      for (int gx = 0; gx < SIZE; gx += 32)
        for (int gy = 340; gy < SIZE; gy += 32)
          d.rect(gx, gy, gx + 32, gy + 32, ((gx / 32 + gy / 32) % 2 == 0) ? rgb(185, 105, 45) : rgb(135, 70, 25));
      d.rect(0, 330, SIZE, 348, rgb(55, 205, 65));
      d.ellipse(CENTER - 95, 145, CENTER + 95, 335, NONE, rgb(175, 100, 45), 18);
      for (auto ad : {210, 245, 270, 295, 330}) {
        auto a = ad * 3.14159265f / 180; auto rx = CENTER + cosf(a) * 82; auto ry = 240 + sinf(a) * 82;
        d.ellipse(rx - 7, ry - 7, rx + 7, ry + 7, NONE, rgb(255, 225, 40), 3);
      }
      auto ang = t * 5.2; auto sx = CENTER + cosf(ang) * 82; auto sy = 240 + sinf(ang) * 82;
      d.ellipse(sx - 15, sy - 15, sx + 15, sy + 15, rgb(35, 95, 245), rgb(180, 220, 255), 2);
    
}

// 70. WAVE-FIGHT
static void draw_game_070(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, 320, rgb(215, 125, 65));
      d.rect(0, 320, SIZE, SIZE, rgb(175, 145, 100));
      d.rect(70, 95, 220, 112, rgb(245, 220, 40), rgb(255,255,255), 2);
      d.rect(260, 95, 410, 112, rgb(245, 220, 40), rgb(255,255,255), 2);
      d.rect(115, 260, 145, 320, rgb(245, 245, 245));
      d.rect(120, 242, 140, 260, rgb(255, 210, 175));
      d.rect(120, 242, 140, 247, rgb(235, 40, 40));
      auto hx = 160 + flr(fmodf((t * 240), (float)(210)));
      d.ellipse(hx - 18, 268, hx + 18, 300, rgb(70, 195, 255), rgb(220, 250, 255), 3);
      auto jump = flr(fabsf(sinf(t * 2.5)) * 75);
      d.rect(335, 260 - jump, 365, 320 - jump, rgb(230, 50, 50));
      d.rect(340, 242 - jump, 360, 260 - jump, rgb(255, 210, 175));
    
}

// 71. KIKORI-AXE
static void draw_game_071(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, 345, rgb(45, 115, 210));
      d.rect(0, 345, SIZE, SIZE, rgb(45, 155, 55));
      int trees[] = {115, 240, 365}; auto cc = fmodf(t, 4.0f); auto falling = cc > 3.1;
      { int idx = 0; for (auto &tx : trees) { 
        if (idx == 1 && falling) {
          auto tilt = (cc - 3.1) * 110;
          d.line(tx, 345, tx + tilt, 175 + tilt * 0.4, rgb(135, 80, 35), 26);
          d.ellipse(tx + tilt - 48, 125 + tilt * 0.4, tx + tilt + 48, 205 + tilt * 0.4, rgb(35, 145, 45));
        } else {
          d.rect(tx - 15, 170, tx + 15, 345, rgb(135, 80, 35));
          d.ellipse(tx - 52, 110, tx + 52, 195, rgb(35, 145, 45));
          if (idx == 1) {
            auto cut = flr((cc / 3.1) * 14);
            d.poly({{tx - 15, 298}, {tx - 15 + cut, 306}, {tx - 15, 314}}, rgb(45, 115, 210));
          }
        }
       idx++; } }
      auto kx = 192; auto ky = 345; auto sw = flr(t * 6) % 2 == 0;
      d.ellipse(kx - 9, ky - 44, kx + 9, ky - 26, rgb(255, 215, 175));
      d.rect(kx - 10, ky - 46, kx + 10, ky - 40, rgb(245, 245, 245));
      d.rect(kx - 10, ky - 26, kx + 10, ky - 6, rgb(65, 95, 185));
      d.line(kx - 5, ky - 6, kx - 8, ky, rgb(40, 40, 50), 4);
      d.line(kx + 5, ky - 6, kx + 8, ky, rgb(40, 40, 50), 4);
      if (sw) {
        d.line(kx + 6, ky - 20, kx + 34, ky - 30, rgb(180, 120, 60), 4);
        d.rect(kx + 28, ky - 38, kx + 40, ky - 26, rgb(215, 225, 235));
      } else {
        d.line(kx + 6, ky - 20, kx - 12, ky - 48, rgb(180, 120, 60), 4);
        d.rect(kx - 20, ky - 56, kx - 8, ky - 44, rgb(215, 225, 235));
      }
      auto sy = 185 + flr(fmodf((t * 85), (float)(155))); auto sx = 345 + flr(sinf(t * 8) * 10);
      d.polyline({{sx - 10, sy}, {sx, sy + 6}, {sx + 10, sy}}, rgb(245, 225, 55), 4);
      auto bx = flr(fmodf((t * 115), (float)((SIZE + 60)))) - 30; auto by = 105 + flr(sinf(t * 5) * 12); auto fl = flr(t * 10) % 2 == 0 ? 8 : -6;
      d.polyline({{bx - 12, by - fl}, {bx, by}, {bx + 12, by - fl}}, rgb(245, 245, 255), 3);
    
}

// 72. CODE-PEGS
static void draw_game_072(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(32, 24, 20));
      d.rect(105, 70, 375, 415, rgb(95, 62, 42), rgb(165, 115, 75), 4);
      int32_t pegs[] = {rgb(235, 50, 55), rgb(50, 145, 245), rgb(250, 220, 45), rgb(55, 215, 90), rgb(245, 245, 250), rgb(225, 85, 225)};
      auto step = flr(t * 1.2) % 8 + 1;
      for (int row = 0; row < 7; row++) {
        auto y = 105 + row * 44;
        for (int col = 0; col < 4; col++) {
          auto x = 140 + col * 42;
          if (row < step) d.ellipse(x - 13, y - 13, x + 13, y + 13, pegs[(row * 3 + col * 2 + flr(t / 8)) % 6], rgb(25, 20, 15), 2);
          else d.ellipse(x - 7, y - 7, x + 7, y + 7, rgb(45, 28, 18));
        }
        for (int k = 0; k < 4; k++) {
          auto hx = 315 + (k % 2) * 18; auto hy = y - 8 + flr(k / 2) * 16;
          if (row < step) d.ellipse(hx - 5, hy - 5, hx + 5, hy + 5, (row + k) % 2 == 0 ? rgb(240, 45, 45) : rgb(245, 245, 245));
          else d.ellipse(hx - 3, hy - 3, hx + 3, hy + 3, rgb(45, 28, 18));
        }
      }
    
}

// 73. BOT-CHAT
static void draw_game_073(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0, 12, 4));
      auto gr = rgb(80, 255, 110); auto dim = rgb(35, 130, 50);
      auto lines = flr(t * 1.8) % 9 + 2;
      for (int i = 0; i < lines; i++) {
        auto y = 95 + i * 32; auto el = i % 2 == 0;
        d.rect(75, y, 85, y + 14, el ? gr : dim);
        auto w = 140 + (fmodf((i * 67), (float)(165)));
        if (i == lines - 1) w = flr(w * (fmodf((t * 1.8), (float)(1))));
        d.rect(98, y + 2, 98 + w, y + 12, el ? gr : rgb(140, 255, 160));
      }
      if (flr(t * 4) % 2 == 0) {
        auto cy = 95 + (lines - 1) * 32; auto cw = flr(180 * (fmodf((t * 1.8), (float)(1))));
        d.rect(98 + cw, cy, 110 + cw, cy + 16, gr);
      }
    
}

// 74. SABO-PARA
static void draw_game_074(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      auto hx = flr(fmodf((t * 130), (float)((SIZE + 100)))) - 50;
      d.rect(hx - 22, 98, hx + 22, 112, rgb(255, 85, 210));
      d.line(hx - 28, 92, hx + 28, 92, rgb(255,255,255), 2);
      for (int i = 0; i < 3; i++) {
        auto px = 110 + i * 130; auto py = flr(125 + (fmodf((t * 55 + i * 90), (float)(245))));
        d.pieslice(px - 16, py - 18, px + 16, py + 6, 180, 360, rgb(90, 235, 255));
        d.line(px - 12, py - 6, px, py + 8, rgb(220, 220, 220), 1);
        d.line(px + 12, py - 6, px, py + 8, rgb(220, 220, 220), 1);
        d.rect(px - 4, py + 8, px + 4, py + 20, rgb(255,255,255));
      }
      auto ang = (-90 + sinf(t * 2.2) * 65) * 3.14159265f / 180;
      d.rect(CENTER - 28, 385, CENTER + 28, 415, rgb(80, 240, 90));
      d.pieslice(CENTER - 22, 365, CENTER + 22, 405, 180, 360, rgb(255, 230, 60));
      d.line(CENTER, 385, CENTER + cosf(ang) * 42, 385 + sinf(ang) * 42, rgb(255,255,255), 5);
      auto dist = 45 + fmodf((t * 320), (float)(240));
      d.ellipse(CENTER + cosf(ang) * dist - 4, 385 + sinf(ang) * dist - 4, CENTER + cosf(ang) * dist + 4, 385 + sinf(ang) * dist + 4, rgb(255, 90, 90));
    
}

// 75. ROBO-WIRE
static void draw_game_075(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(10, 8, 22));
      d.rect(95, 95, 385, 385, NONE, rgb(120, 190, 255), 6);
      d.rect(140, 150, 200, 195, rgb(220, 80, 190), rgb(255,255,255), 2);
      d.rect(140, 280, 200, 325, rgb(80, 195, 245), rgb(255,255,255), 2);
      d.rect(275, 215, 335, 260, rgb(245, 195, 50), rgb(255,255,255), 2);
      auto s1 = flr(t * 4) % 2 == 0 ? rgb(255, 70, 70) : rgb(90, 40, 40);
      auto s2 = flr(t * 4 + 1) % 2 == 0 ? rgb(255, 70, 70) : rgb(90, 40, 40);
      d.line(95, 172, 140, 172, s1, 4);
      d.polyline({{200, 172}, {240, 172}, {240, 230}, {275, 230}}, s1, 4);
      d.line(95, 302, 140, 302, s2, 4);
      d.polyline({{200, 302}, {240, 302}, {240, 248}, {275, 248}}, s2, 4);
      d.line(335, 238, 385, 238, flr(t * 2) % 2 == 0 ? rgb(255, 240, 80) : rgb(80, 80, 40), 5);
      if (flr(t * 2) % 2 == 0) d.poly({{388, 226}, {425, 238}, {388, 250}}, rgb(255, 150, 40));
    
}

// 76. PIXEL-TOWN
static void draw_game_076(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, 270, rgb(108, 94, 181));
      d.rect(0, 270, SIZE, SIZE, rgb(154, 103, 89));
      d.rect(80, 155, 190, 270, rgb(184, 199, 111), rgb(40, 40, 40), 2);
      d.rect(290, 140, 400, 270, rgb(112, 164, 178), rgb(40, 40, 40), 2);
      auto a1x = flr(165 + sinf(t * 1.4) * 35); auto a2x = flr(315 + cosf(t * 1.2) * 35);
      for (auto [ax, col] : std::vector<std::pair<float,float>>{{a1x, rgb(220, 75, 75)}, {a2x, rgb(85, 195, 95)}}) {
        d.ellipse(ax - 12, 255, ax + 12, 279, rgb(235, 195, 155), rgb(0,0,0), 2);
        d.rect(ax - 11, 279, ax + 11, 318, col, rgb(0,0,0), 2);
        d.line(ax - 6, 318, ax - 8, 345, rgb(35, 35, 55), 5);
        d.line(ax + 6, 318, ax + 8, 345, rgb(35, 35, 55), 5);
      }
      auto bx = flr(t * 0.8) % 2 == 0 ? a1x : a2x;
      d.roundRect(bx - 48, 200, bx + 48, 240, 10, rgb(255,255,255), rgb(0,0,0), 2);
      d.rect(bx - 34, 214, bx + 28, 222, rgb(50, 50, 60));
    
}

// 77. ALIEN-PIT
static void draw_game_077(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(70, 145, 65));
      for (auto p : std::vector<std::array<float,4>>{{110,130,195,185},{285,130,370,185},{110,295,195,350},{285,295,370,350}}) d.ellipse(p[0], p[1], p[2], p[3], rgb(20, 20, 25));
      auto neck = flr(fabsf(sinf(t * 2.5)) * 24); auto ex = flr(CENTER + sinf(t * 1.1) * 75); auto ey = 250 - (flr(t * 0.8) % 2 == 0 ? neck : 0);
      d.rect(ex - 14, ey, ex + 14, ey + 28, rgb(155, 105, 55));
      d.rect(ex - 5, ey - 10 - neck, ex + 5, ey, rgb(155, 105, 55));
      d.rect(ex - 14, ey - 24 - neck, ex + 14, ey - 10 - neck, rgb(155, 105, 55));
      d.ellipse(ex - 9, ey - 20 - neck, ex - 3, ey - 14 - neck, rgb(120, 210, 255));
      d.ellipse(ex + 3, ey - 20 - neck, ex + 9, ey - 14 - neck, rgb(120, 210, 255));
    
}

// 78. ONE-ON-ONE
static void draw_game_078(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, 185, rgb(35, 45, 75));
      d.rect(0, 185, SIZE, SIZE, rgb(215, 165, 95));
      d.rect(330, 115, 390, 175, rgb(245, 245, 250), rgb(220, 40, 40), 3);
      d.line(312, 162, 345, 162, rgb(245, 95, 35), 5);
      auto p1x = flr(170 + sinf(t * 2) * 55);
      d.rect(p1x - 10, 260, p1x + 10, 315, rgb(225, 45, 55));
      d.ellipse(p1x - 9, 240, p1x + 9, 258, rgb(125, 75, 45));
      d.rect(265, 265, 285, 320, rgb(45, 165, 65));
      d.ellipse(266, 245, 284, 263, rgb(245, 210, 175));
      auto p = fmodf((t * 0.85), (float)(1)); auto bx = flr(p1x + (328 - p1x) * p); auto by = flr(260 - sinf(p * 3.14159265f) * 140 - p * 90);
      d.ellipse(bx - 10, by - 10, bx + 10, by + 10, rgb(240, 115, 30), rgb(40, 20, 0), 2);
    
}

// 79. PRINCE-JUMP
static void draw_game_079(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(45, 34, 28));
      d.rect(0, 330, 205, 365, rgb(155, 130, 105), rgb(70, 55, 45), 2);
      d.rect(285, 330, SIZE, 365, rgb(155, 130, 105), rgb(70, 55, 45), 2);
      auto fh = 16 + flr(sinf(t * 14) * 5);
      d.rect(140, 225, 148, 255, rgb(110, 70, 35));
      d.poly({{136, 225}, {152, 225}, {144, 225 - fh}}, rgb(255, 195, 45));
      for (int sx = 210; sx < 285; sx += 16) d.poly({{sx, 410}, {sx + 8, 375}, {sx + 16, 410}}, rgb(195, 205, 215));
      auto p = fmodf((t * 0.75), (float)(1)); auto px = flr(85 + p * 310);
      auto jump = (p >= 0.3 && p <= 0.7) ? flr(sinf(((p - 0.3) / 0.4) * 3.14159265f) * 75) : 0; auto py = 330 - jump;
      d.rect(px - 8, py - 34, px + 8, py - 12, rgb(245, 245, 250));
      d.ellipse(px - 7, py - 46, px + 7, py - 32, rgb(240, 200, 165));
      d.line(px - 4, py - 12, px - 10, py, rgb(185, 160, 120), 4);
      d.line(px + 4, py - 12, px + 10, py, rgb(185, 160, 120), 4);
    
}

// 80. TILE-WORLD
static void draw_game_080(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      auto tile = 28; auto ox = 68; auto oy = 72; auto sx = flr(t * 2);
      for (int r = 0; r < 10; r++) {
        for (int c = 0; c < 10; c++) {
          auto x0 = ox + c * tile; auto y0 = oy + r * tile; auto h = fmod_pos((c + sx) * 13 + r * 29, 11);
          auto col = h < 2 ? rgb(40, 90, 220) : h < 5 ? rgb(30, 130, 45) : h == 6 ? rgb(140, 140, 150) : rgb(65, 185, 70);
          d.rect(x0, y0, x0 + tile, y0 + tile, col);
        }
      }
      auto cx = ox + 154; auto cy = oy + 154;
      d.rect(cx - 8, cy - 10, cx + 8, cy + 10, rgb(255,255,255), rgb(220, 40, 40), 2);
      d.rect(68, 362, 412, 416, NONE, rgb(210, 210, 220), 2);
      for (int k = 0; k < 3; k++) d.rect(82, 372 + k * 14, 240 + (k % 2) * 80, 380 + k * 14, rgb(120, 240, 130));
    
}

// 81. CIRCUS-POP
static void draw_game_081(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      int32_t cols[] = {rgb(255, 235, 60), rgb(80, 240, 110), rgb(80, 195, 255)};
      for (int r = 0; r < 3; r++) {
        auto spd = r % 2 == 0 ? 55 : -65;
        for (int i = 0; i < 9; i++) {
          auto bx = flr(fmod_pos(i * 58 + t * spd, SIZE + 40)) - 20; auto by = 95 + r * 28;
          d.ellipse(bx - 10, by - 10, bx + 10, by + 10, cols[r]);
        }
      }
      auto sx = flr(CENTER + sinf(t * 1.4) * 90); auto tilt = flr(t * 2) % 2 == 0 ? 14 : -14;
      d.line(sx - 38, 385 + tilt, sx + 38, 385 - tilt, rgb(245, 245, 255), 5);
      d.poly({{sx, 385}, {sx - 12, 405}, {sx + 12, 405}}, rgb(235, 65, 65));
      auto py = flr(370 - fabsf(sinf(t * 2.6)) * 255); auto px = flr(CENTER + cosf(t * 1.3) * 110);
      d.ellipse(px - 8, py - 8, px + 8, py + 8, rgb(255,255,255));
      d.line(px - 12, py + 8, px + 12, py + 8, rgb(255, 120, 180), 4);
    
}

// 82. LCD-WATCH
static void draw_game_082(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(175, 185, 155));
      auto ink = rgb(30, 35, 28); auto ghost = rgb(158, 168, 140);
      d.rect(55, 75, 425, 405, NONE, ink, 4);
      auto step = flr(t * 4.5) % 8;
      { std::vector<int32_t> _arr = {85, 120, 155}; for (int idx = 0; idx < (int)_arr.size(); idx++) { auto r = _arr[idx]; 
        for (int k = 0; k < 8; k++) {
          auto a = (195 + k * 21) * 3.14159265f / 180; auto bx = CENTER + cosf(a) * r; auto by = 330 + sinf(a) * r;
          d.ellipse(bx - 8, by - 8, bx + 8, by + 8, fmodf((k + idx * 3), (float)(8)) == step ? ink : ghost);
        }
       } }
      d.ellipse(CENTER - 18, 255, CENTER + 18, 291, ink);
      d.rect(CENTER - 16, 291, CENTER + 16, 355, ink);
      auto ay = step % 2 == 0 ? 305 : 325;
      d.line(CENTER - 16, 305, CENTER - 80, ay, ink, 9);
      d.line(CENTER + 16, 305, CENTER + 80, ay, ink, 9);
    
}

// 83. POW-PIPE
static void draw_game_083(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      for (auto fy : {165, 255, 355}) {
        d.rect(45, fy, 200, fy + 12, rgb(80, 190, 245));
        d.rect(280, fy, 435, fy + 12, rgb(80, 190, 245));
      }
      d.rect(140, 210, 340, 222, rgb(80, 190, 245));
      d.rect(CENTER - 18, 290, CENTER + 18, 322, flr(t * 4) % 2 == 0 ? rgb(255, 240, 80) : rgb(70, 145, 255), rgb(255,255,255), 2);
      d.rect(45, 110, 95, 150, rgb(45, 195, 65));
      d.rect(385, 110, 435, 150, rgb(45, 195, 65));
      auto jump = flr(fabsf(sinf(t * 3.2)) * 55);
      d.rect(165, 325 - jump, 185, 355 - jump, rgb(235, 45, 45));
      d.rect(295, 325, 315, 355, rgb(55, 210, 70));
      auto kx = flr(CENTER + sinf(t * 1.8) * 75);
      d.ellipse(kx - 14, 192, kx + 14, 210, rgb(65, 225, 85));
    
}

// 84. PIXEL-BALL
static void draw_game_084(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(55, 175, 65));
      d.poly({{CENTER, 125}, {365, 240}, {CENTER, 355}, {115, 240}}, rgb(195, 140, 75));
      d.poly({{CENTER, 165}, {320, 240}, {CENTER, 315}, {160, 240}}, rgb(55, 175, 65));
      d.ellipse(CENTER - 14, 226, CENTER + 14, 254, rgb(195, 140, 75));
      for (auto [bx, by] : std::vector<std::pair<float,float>>{{CENTER, 125}, {365, 240}, {CENTER, 355}, {115, 240}}) d.rect(bx - 7, by - 7, bx + 7, by + 7, rgb(255,255,255));
      auto ph = fmodf((t * 0.7), (float)(1));
      float bx = 0, by = 0;
      if (ph < 0.45) { bx = CENTER; by = flr(240 + (ph / 0.45) * 115); }
      else { auto p = (ph - 0.45f) / 0.55f; bx = flr(CENTER + p * 120); by = flr(355 - p * 270); }
      d.ellipse(bx - 5, by - 5, bx + 5, by + 5, rgb(255,255,255));
      d.rect(CENTER - 8, 224, CENTER + 8, 244, rgb(245, 245, 255));
      d.rect(CENTER - 24, 342, CENTER - 8, 364, rgb(235, 55, 55));
    
}

// 85. RED-FLEET
static void draw_game_085(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, 300, rgb(16, 22, 58));
      d.rect(0, 300, SIZE, SIZE, rgb(70, 95, 155));
      auto scroll = flr(t * 95);
      for (int i = 0; i < 7; i++) {
        auto cx = fmod_pos(i * 95 - scroll, SIZE + 100) - 50;
        d.ellipse(cx - 48, 278, cx + 48, 326, rgb(145, 165, 210));
      }
      for (auto [bx, by, sc] : std::vector<std::tuple<float,float,float>>{{255, 185, 1.0}, {155, 145, 0.75}, {165, 235, 0.75}}) {
        auto yy = by + flr(sinf(t * 2.5 + bx) * 8); auto w = flr(36 * sc); auto h = flr(15 * sc);
        d.poly({{bx + w, yy}, {bx - w, yy - h}, {bx - flr(w / 2), yy}, {bx - w, yy + h}}, rgb(210, 45, 55), rgb(255, 210, 120), 2);
        d.rect(bx - 8, yy - h - 8, bx + 8, yy - h + 4, rgb(240, 240, 245));
      }
    
}

// 86. FRAGILE-CAVE
static void draw_game_086(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(12, 8, 20));
      d.rect(45, 165, 210, 185, rgb(70, 130, 225));
      d.rect(265, 235, 435, 255, rgb(70, 130, 225));
      d.rect(45, 345, 435, 365, rgb(70, 130, 225));
      d.line(235, 110, 235, 345, rgb(235, 205, 120), 4);
      auto ph = fmodf((t * 0.6), (float)(1));
      if (ph < 0.75) {
        auto px = flr(105 + (ph / 0.75) * 105); auto py = 165;
        d.rect(px - 8, py - 24, px + 8, py, rgb(245, 95, 75));
        d.ellipse(px - 9, py - 34, px + 9, py - 20, rgb(255, 230, 50));
      } else if (flr(t * 14) % 2 == 0) {
        d.rect(215, 225, 245, 238, rgb(255, 230, 50));
      }
      auto gx = flr(330 + sinf(t * 2.4) * 45); auto gy = flr(175 + cosf(t * 2) * 25);
      d.ellipse(gx - 14, gy - 14, gx + 14, gy + 14, rgb(130, 215, 255));
    
}

// 87. SAMURAI-MAP
static void draw_game_087(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(18, 45, 110));
      std::vector<std::array<float,4>> provs = {
        {105,305,145,345},{145,275,195,315},{195,255,245,295},{245,235,295,275},
        {295,210,345,250},{325,165,375,210},{345,115,395,165},{225,295,275,335}
      };
      auto conq = flr(t * 1.1) % (provs.size() + 1);
      { int idx = 0; for (auto &p : provs) { d.rect(p[0], p[1], p[2], p[3], idx < conq ? rgb(225, 55, 55) : rgb(75, 165, 75), rgb(235, 235, 220), 2); idx++; } }
      d.rect(85, 375, 395, 422, rgb(0,0,0), rgb(235, 215, 145), 2);
      for (int i = 0; i < 4; i++) d.rect(105 + i * 72, 390, 155 + i * 72, 406, rgb(235, 235, 220));
    
}

// 88. BUMP-KNIGHT
static void draw_game_088(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(55, 165, 65));
      d.rect(0, 185, SIZE, 225, rgb(45, 115, 235));
      d.rect(210, 185, 270, 225, rgb(175, 125, 65));
      for (auto [tx, ty] : std::vector<std::pair<float,float>>{{115, 125}, {345, 130}, {125, 310}, {355, 320}}) d.ellipse(tx - 24, ty - 24, tx + 24, ty + 24, rgb(25, 105, 35));
      auto jx = flr(CENTER + sinf(t * 2.5) * 85); auto jy = 285;
      d.rect(jx - 10, jy - 12, jx + 10, jy + 12, rgb(235, 55, 55), rgb(245, 245, 255), 2);
      auto sx = flr(CENTER - sinf(t * 2.5) * 65);
      d.ellipse(sx - 12, jy - 8, sx + 12, jy + 12, rgb(110, 245, 95));
      d.rect(295, 88, 395, 102, rgb(235, 50, 50), rgb(255,255,255), 2);
    
}

// 89. PUSH-BOX
static void draw_game_089(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(28, 26, 32));
      auto cell = 44; auto ox = 108; auto oy = 108;
      for (int r = 0; r < 6; r++) {
        for (int c = 0; c < 6; c++) {
          auto x0 = ox + c * cell; auto y0 = oy + r * cell;
          if (r == 0 || r == 5 || c == 0 || c == 5) d.rect(x0 + 2, y0 + 2, x0 + cell - 2, y0 + cell - 2, rgb(175, 85, 55), rgb(95, 40, 25), 2);
          else d.rect(x0, y0, x0 + cell, y0 + cell, rgb(70, 68, 78));
        }
      }
      auto gx = ox + 4 * cell + 22; auto gy = oy + 3 * cell + 22;
      d.ellipse(gx - 9, gy - 9, gx + 9, gy + 9, rgb(235, 75, 85));
      auto push = flr(fmodf((t * 1.2), (float)(3))) * cell; auto bx = ox + 2 * cell + push; auto by = oy + 3 * cell;
      d.rect(bx + 4, by + 4, bx + cell - 4, by + cell - 4, rgb(215, 165, 75), rgb(120, 80, 30), 3);
      d.line(bx + 6, by + 6, bx + cell - 6, by + cell - 6, rgb(140, 95, 35), 2);
      auto px = bx - cell + 22; auto py = by + 22;
      d.ellipse(px - 12, py - 12, px + 12, py + 12, rgb(70, 160, 245));
    
}

// 90. MYSTERY-ADV
static void draw_game_090(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      d.rect(70, 75, 410, 275, rgb(35, 45, 75), rgb(230, 230, 240), 3);
      d.rect(185, 105, 295, 195, rgb(15, 25, 55), rgb(210, 210, 220), 2);
      d.ellipse(255, 118, 278, 141, rgb(245, 235, 160));
      d.rect(140, 220, 340, 272, rgb(135, 85, 45), rgb(80, 45, 20), 2);
      auto mx = flr(240 + sinf(t * 2) * 95); auto my = flr(185 + cosf(t * 1.5) * 45);
      d.ellipse(mx - 14, my - 14, mx + 14, my + 14, NONE, rgb(255, 230, 80), 3);
      d.line(mx + 10, my + 10, mx + 24, my + 24, rgb(255, 230, 80), 4);
      d.rect(70, 292, 410, 405, rgb(0,0,0), rgb(230, 230, 240), 3);
      auto lines = flr(t * 2.5) % 4 + 1;
      for (int i = 0; i < lines; i++) d.rect(92, 310 + i * 22, 360 - (i % 2) * 55, 322 + i * 22, rgb(235, 235, 245));
    
}

// 91. TOP-GP
static void draw_game_091(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(35, 135, 55));
      auto scroll = flr(t * 320);
      d.rect(120, 0, 360, SIZE, rgb(48, 50, 58));
      d.line(124, 0, 124, SIZE, rgb(245, 245, 245), 4);
      d.line(356, 0, 356, SIZE, rgb(245, 245, 245), 4);
      for (int y = -40; y < SIZE + 40; y += 48) {
        auto ly = y + fmod_pos(scroll, 48);
        d.rect(CENTER - 3, ly, CENTER + 3, ly + 22, rgb(255, 225, 60));
      }
      auto wy = fmod_pos(flr(scroll / 2), SIZE + 120) - 60;
      d.ellipse(150, wy, 230, wy + 45, rgb(70, 175, 255));
      { std::vector<std::pair<float,float>> _arr = {{175, rgb(60, 140, 255)}, {305, rgb(255, 215, 50)}}; for (int idx = 0; idx < (int)_arr.size(); idx++) { auto [rx, col] = _arr[idx]; 
        auto ry = fmod_pos(flr(t * 180) + idx * 240, SIZE + 80) - 40;
        d.rect(rx - 14, ry - 22, rx + 14, ry + 22, col, rgb(20, 20, 20), 2);
       } }
      auto px = flr(CENTER + sinf(t * 2.4) * 75); auto py = 355;
      d.rect(px - 14, py - 24, px + 14, py + 24, rgb(235, 35, 45), rgb(255,255,255), 2);
      d.rect(px - 20, py - 14, px - 13, py - 2, rgb(15, 15, 15));
      d.rect(px + 13, py - 14, px + 20, py - 2, rgb(15, 15, 15));
    
}

// 92. WALL-CANNON
static void draw_game_092(PilDraw &d, float t) {

      d.rect(0, 0, 300, SIZE, rgb(55, 145, 65));
      d.rect(300, 0, SIZE, SIZE, rgb(30, 85, 195));
      d.rect(95, 130, 255, 350, NONE, rgb(185, 175, 155), 16);
      d.rect(145, 205, 205, 275, rgb(205, 190, 160), rgb(95, 85, 70), 3);
      for (auto cy : {165, 240, 315}) {
        d.ellipse(220, cy - 10, 240, cy + 10, rgb(40, 40, 45));
        d.line(230, cy, 252, cy, rgb(25, 25, 30), 6);
      }
      auto sy = flr(240 + sinf(t * 1.5) * 90);
      d.poly({{345, sy}, {405, sy}, {392, sy + 20}, {358, sy + 20}}, rgb(140, 80, 40));
      d.poly({{375, sy - 26}, {375, sy}, {398, sy - 8}}, rgb(245, 245, 245));
      auto p = fmodf((t * 1.1), (float)(1)); auto bx = flr(252 + p * 120); auto by = flr(240 + (sy - 240) * p - sinf(p * 3.14159265f) * 45);
      d.ellipse(bx - 5, by - 5, bx + 5, by + 5, rgb(255, 235, 90));
      if (p > 0.9) d.ellipse(355, sy - 15, 395, sy + 25, rgb(255, 140, 40));
    
}

// 93. ROLL-SLOPE
static void draw_game_093(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(12, 16, 32));
      for (int i = 0; i < 6; i++) {
        auto yOff = 95 + i * 44;
        for (int j = 0; j < 5; j++) {
          auto cx = 120 + j * 56 + (i % 2) * 28; auto cy = yOff;
          d.poly({{cx, cy - 18}, {cx + 28, cy}, {cx, cy + 18}, {cx - 28, cy}}, (i + j) % 2 == 0 ? rgb(85, 155, 205) : rgb(65, 125, 175), rgb(180, 225, 255), 1);
        }
      }
      auto p = fmodf((t * 0.55), (float)(1)); auto mx = flr(130 + p * 210 + sinf(t * 5) * 18); auto my = flr(115 + p * 235);
      d.ellipse(mx - 10, my + 8, mx + 12, my + 16, rgb(15, 25, 45));
      d.ellipse(mx - 14, my - 14, mx + 14, my + 14, rgb(55, 145, 255), rgb(220, 245, 255), 2);
      d.ellipse(mx - 7, my - 8, mx - 2, my - 3, rgb(255,255,255));
    
}

// 94. FANTASY-RUN
static void draw_game_094(PilDraw &d, float t) {

      auto h = 215;
      d.rect(0, 0, SIZE, h, rgb(225, 130, 175));
      d.rect(0, 0, SIZE, 120, rgb(120, 95, 205));
      auto ph = t * 12;
      for (int y = h; y < SIZE; y += 6) {
        auto p = (y - h) / (SIZE - h); auto ri = flr(ph + 6 / (p + 0.08));
        auto c1 = ri % 2 == 0 ? rgb(65, 210, 85) : rgb(35, 155, 55);
        auto c2 = ri % 2 == 0 ? rgb(35, 155, 55) : rgb(65, 210, 85);
        d.rect(0, y, SIZE, y + 6, c1);
        for (auto k : {-2, 0, 2}) {
          auto x0 = flr(CENTER + (k - 0.5) * (40 + p * 180)); auto x1 = flr(CENTER + (k + 0.5) * (40 + p * 180));
          d.rect(x0, y, x1, y + 6, c2);
        }
      }
      auto p = fmodf((t * 0.8), (float)(1)); auto oy = flr(h + powf(p, 1.7) * 145); auto ox = flr(CENTER + 35 + powf(p, 1.4) * 140); auto s = flr(8 + p * 42);
      d.rect(ox - flr(s / 2), oy - s * 2, ox + flr(s / 2), oy, rgb(235, 210, 170), rgb(120, 90, 60), 2);
      auto hx = flr(CENTER + sinf(t * 2.2) * 85); auto hy = flr(315 + cosf(t * 2.8) * 35);
      d.rect(hx - 12, hy - 22, hx + 12, hy + 16, rgb(235, 45, 55));
      d.ellipse(hx - 9, hy - 36, hx + 9, hy - 18, rgb(255, 215, 175));
      auto lp = fmodf((t * 3.5), (float)(1)); auto lx = flr(hx + (CENTER - hx) * lp); auto ly = flr(hy - 8 + (h - hy) * lp); auto lr = fmaxf(3, flr(14 * (1 - lp)));
      d.ellipse(lx - lr, ly - lr, lx + lr, ly + lr, rgb(255, 245, 120));
    
}

// 95. JET-LOCK
static void draw_game_095(PilDraw &d, float t) {

      auto roll = sinf(t * 1.4) * 0.42; auto dy = flr(tanf(roll) * 260);
      d.poly({{0, 0}, {SIZE, 0}, {SIZE, CENTER + dy}, {0, CENTER - dy}}, rgb(70, 155, 245));
      d.poly({{0, CENTER - dy}, {SIZE, CENTER + dy}, {SIZE, SIZE}, {0, SIZE}}, rgb(25, 75, 175));
      auto ex = flr(CENTER + cosf(t * 2) * 90); auto ey = flr(175 + sinf(t * 1.7) * 45);
      d.poly({{ex, ey - 10}, {ex - 18, ey + 8}, {ex + 18, ey + 8}}, rgb(195, 200, 210));
      d.rect(ex - 22, ey - 18, ex + 22, ey + 18, NONE, flr(t * 6) % 2 == 0 ? rgb(255, 50, 50) : rgb(80, 255, 120), 2);
      auto mp = fmodf((t * 1.6), (float)(1)); auto mx = flr(CENTER + (ex - CENTER) * mp); auto my = flr(340 + (ey - 340) * mp);
      d.line(CENTER, 340, mx, my, rgb(245, 245, 255), fmaxf(2, flr(8 * (1 - mp))));
      auto jx = flr(CENTER + sinf(t * 1.4) * 55); auto jy = 345;
      d.poly({{jx, jy - 26}, {jx - 56, jy + 12}, {jx - 14, jy + 18}, {jx + 14, jy + 18}, {jx + 56, jy + 12}}, rgb(210, 215, 225), rgb(70, 75, 85), 2);
      auto fc = flr(t * 16) % 2 == 0 ? rgb(255, 185, 45) : rgb(255, 95, 30);
      d.ellipse(jx - 16, jy + 12, jx - 4, jy + 26, fc);
      d.ellipse(jx + 4, jy + 12, jx + 16, jy + 26, fc);
    
}

// 96. BEAT-DOG
static void draw_game_096(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, 310, rgb(255, 220, 95));
      d.rect(0, 310, SIZE, SIZE, rgb(210, 140, 70));
      d.rect(60, 105, 420, 145, rgb(35, 35, 45), rgb(255,255,255), 3);
      int32_t bc[] = {rgb(255, 85, 115), rgb(90, 185, 255), rgb(85, 235, 125), rgb(245, 130, 225)};
      for (int i = 0; i < 5; i++) {
        auto ix = 95 + i * 68; auto r = flr(t * 3.5) % 5 == i ? 14 : 10;
        d.ellipse(ix - r, 125 - r, ix + r, 125 + r, bc[i % 4], rgb(255,255,255), 2);
      }
      auto b = flr(fabsf(sinf(t * 7)) * 18);
      d.rect(140, 255 - b, 180, 315 - b, rgb(70, 150, 245), rgb(20, 20, 20), 2);
      d.ellipse(142, 215 - b, 178, 255 - b, rgb(215, 165, 105), rgb(20, 20, 20), 2);
      d.pieslice(138, 195 - b, 182, 235 - b, 180, 360, rgb(255, 115, 40), rgb(20, 20, 20), 2);
      auto b2 = 18 - b;
      d.rect(295, 245 - b2, 340, 315 - b2, rgb(245, 245, 250), rgb(20, 20, 20), 2);
      d.ellipse(292, 195 - b2, 343, 245 - b2, rgb(240, 195, 115), rgb(20, 20, 20), 2);
      d.poly({{318, 165 - b2}, {308, 198 - b2}, {328, 198 - b2}}, rgb(65, 195, 75));
    
}

// 97. LINE-LINK
static void draw_game_097(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(178, 192, 152));
      auto ink = rgb(30, 38, 28); auto cols = 5; auto rows = 7; auto cw = 56; auto ch = 44; auto ox = CENTER - (cols * cw) / 2; auto oy = 88;
      d.rect(ox - 4, oy - 4, ox + cols * cw + 4, oy + rows * ch + 4, NONE, ink, 4);
      auto flash = (fmodf(t, 3.5f)) > 2.7; auto shift = flr(t / 3.5);
      for (int r = 0; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
          auto x0 = ox + c * cw; auto y0 = oy + r * ch;
          d.rect(x0, y0, x0 + cw, y0 + ch, NONE, rgb(145, 158, 122), 1);
          if (r == 3) {
            if (flash && flr(t * 14) % 2 == 0) continue;
            if (c % 2 == 0) d.line(x0, y0 + ch, x0 + cw, y0, ink, 5);
            else d.line(x0, y0, x0 + cw, y0 + ch, ink, 5);
          } else if (r >= 4) {
            if ((r + c + shift) % 2 == 0) d.line(x0, y0, x0 + cw, y0 + ch, ink, 4);
            else d.line(x0, y0 + ch, x0 + cw, y0, ink, 4);
          }
        }
      }
      auto cx0 = ox + (flr(t * 2) % cols) * cw;
      d.rect(cx0 + 2, oy + 2 * ch + 2, cx0 + cw - 2, oy + 4 * ch - 2, NONE, ink, 4);
    
}

// 98. COURT-RALLY
static void draw_game_098(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(45, 155, 65));
      d.poly({{125, 115}, {355, 115}, {415, 385}, {65, 385}}, rgb(55, 175, 75), rgb(255,255,255), 3);
      d.line(95, 240, 385, 240, rgb(245, 245, 250), 5);
      auto p = fmodf((t * 0.9), (float)(2)); auto prog = p < 1 ? p : 2 - p;
      auto bx = flr(CENTER + sinf(t * 1.6) * 75); auto by = flr(125 + prog * 240);
      d.rect(bx - 10, 100, bx + 10, 126, rgb(235, 55, 55));
      d.rect(bx - 12, 355, bx + 12, 388, rgb(55, 115, 245));
      auto arc = flr(sinf(prog * 3.14159265f) * 28);
      d.ellipse(bx - 5, by - 5 - arc, bx + 5, by + 5 - arc, rgb(255, 240, 60));
    
}

// 99. RED-TREASURE
static void draw_game_099(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      auto rb = rgb(255, 25, 25); auto rm = rgb(165, 10, 10); auto rd = rgb(75, 0, 0);
      for (int x = 60; x < 420; x += 72) d.rect(x, 125, x + 48, 275, rd, rm, 2);
      auto scroll = flr(t * 95);
      for (int gx = -fmod_pos(scroll, 36); gx < SIZE + 36; gx += 36) d.rect(gx, 335, gx + 34, 375, rm, rb, 2);
      d.rect(310, 295, 360, 335, rd, rb, 3);
      d.line(310, 312, 360, 312, rb, 2);
      auto wx = flr(145 + fabsf(sinf(t * 1.8)) * 95); auto wy = 335 - flr(fabsf(sinf(t * 3.6)) * 55);
      d.rect(wx - 16, wy - 36, wx + 16, wy, rb);
      d.rect(wx - 12, wy - 48, wx + 14, wy - 34, rm, rb, 2);
    
}

// 100. FACE-FISH
static void draw_game_100(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, 360, rgb(18, 68, 88));
      d.rect(0, 360, SIZE, SIZE, rgb(135, 115, 80));
      for (auto wx : {95, 130, 355, 390}) d.line(wx, 360, wx + flr(sinf(t * 2.2 + wx) * 14), 220, rgb(45, 145, 75), 8);
      for (int i = 0; i < 8; i++) {
        auto by = 355 - flr(fmodf((t * 70 + i * 48), (float)(280))); auto bx = 345 + flr(sinf(t * 4 + i) * 12);
        d.ellipse(bx - 5, by - 5, bx + 5, by + 5, NONE, rgb(175, 235, 255), 2);
      }
      auto fx = flr(CENTER + sinf(t * 1.1) * 45); auto fy = flr(245 + cosf(t * 1.7) * 22); auto tail = flr(sinf(t * 8) * 10);
      d.poly({{fx + 36, fy}, {fx + 76, fy - 24 + tail}, {fx + 76, fy + 24 + tail}}, rgb(125, 165, 155));
      d.ellipse(fx - 46, fy - 30, fx + 46, fy + 30, rgb(145, 185, 175), rgb(70, 105, 100), 2);
      d.ellipse(fx - 42, fy - 24, fx + 2, fy + 24, rgb(225, 195, 165));
      d.line(fx - 34, fy - 12, fx - 22, fy - 12, rgb(55, 45, 40), 2);
      d.line(fx - 16, fy - 12, fx - 4, fy - 12, rgb(55, 45, 40), 2);
      d.ellipse(fx - 31, fy - 8, fx - 25, fy - 2, rgb(25, 25, 30));
      d.ellipse(fx - 13, fy - 8, fx - 7, fy - 2, rgb(25, 25, 30));
      auto mh = flr(t * 5) % 2 == 0 ? 6 : 2;
      d.ellipse(fx - 26, fy + 8 - mh, fx - 12, fy + 8 + mh, rgb(155, 65, 65));
      if (flr(t * 0.7) % 2 == 0) {
        d.roundRect(fx - 95, fy - 82, fx + 25, fy - 42, 10, rgb(245, 245, 250), rgb(30, 40, 50), 2);
        d.rect(fx - 78, fy - 66, fx + 6, fy - 58, rgb(50, 60, 70));
      }
    
}


static constexpr int NUM_GAMES = 100;
static const GameEntry GAMES[NUM_GAMES] = {
  {"SPACE-DUEL", draw_game_001},
  {"FALL-BLOCK", draw_game_002},
  {"TINY-HOUSE", draw_game_003},
  {"SKY-ZAPPER", draw_game_004},
  {"BRO-JUMP", draw_game_005},
  {"GOLD-RUN", draw_game_006},
  {"PIN-MAKER", draw_game_007},
  {"DOT-BITE", draw_game_008},
  {"UFO-INV", draw_game_009},
  {"ROCK-VEC", draw_game_010},
  {"HERO-WALK", draw_game_011},
  {"HORI-HORI", draw_game_012},
  {"KAERU-GO", draw_game_013},
  {"STAR-SWARM", draw_game_014},
  {"F1-CURVE", draw_game_015},
  {"BIKE-JUMP", draw_game_016},
  {"ASCII-DUN", draw_game_017},
  {"TANK-3D", draw_game_018},
  {"CITY-DEF", draw_game_019},
  {"LIFE-CELL", draw_game_020},
  {"WIRE-MAZE", draw_game_021},
  {"TENNIS-72", draw_game_022},
  {"BLAST-GUY", draw_game_023},
  {"LASER-JET", draw_game_024},
  {"BAR-BOUNCE", draw_game_025},
  {"CLIMB-UP", draw_game_026},
  {"HOUSE-BOUNCE", draw_game_027},
  {"ICE-JUMP", draw_game_028},
  {"CUBE-HOP", draw_game_029},
  {"SNAKE-8BIT", draw_game_030},
  {"APE-BARREL", draw_game_031},
  {"BALLOON-FLY", draw_game_032},
  {"SWORD-ROOM", draw_game_033},
  {"SMOKE-FLAG", draw_game_034},
  {"ELEV-SPY", draw_game_035},
  {"MOON-BUGGY", draw_game_036},
  {"WEB-3D", draw_game_037},
  {"BURGER-DROP", draw_game_038},
  {"MUSH-BUG", draw_game_039},
  {"BELL-WING", draw_game_040},
  {"DOJO-KICK", draw_game_041},
  {"CHOP-RESCUE", draw_game_042},
  {"STAR-3D", draw_game_043},
  {"BEACH-CAR", draw_game_044},
  {"SLIME-POP", draw_game_045},
  {"ICE-PUSH", draw_game_046},
  {"LANCE-BIRD", draw_game_047},
  {"JUNGLE-VINE", draw_game_048},
  {"DEF-PLANET", draw_game_049},
  {"BRICK-OUT", draw_game_050},
  {"SPINACH-HEART", draw_game_051},
  {"TOWER-GOLD", draw_game_052},
  {"PAINT-CAR", draw_game_053},
  {"STAR-SHOT", draw_game_054},
  {"KUNG-TOWER", draw_game_055},
  {"SLASH-MAZE", draw_game_056},
  {"MOON-LAND", draw_game_057},
  {"LIGHT-CYCLE", draw_game_058},
  {"GEM-DROP", draw_game_059},
  {"DREAM-WING", draw_game_060},
  {"WORLD-TREE", draw_game_061},
  {"SKY-SHIP", draw_game_062},
  {"SUBURB-RPG", draw_game_063},
  {"TIME-GATE", draw_game_064},
  {"MORPH-CAVE", draw_game_065},
  {"BLUE-BUSTER", draw_game_066},
  {"CASTLE-WHIP", draw_game_067},
  {"SPREAD-RUN", draw_game_068},
  {"SPIN-LOOP", draw_game_069},
  {"WAVE-FIGHT", draw_game_070},
  {"KIKORI-AXE", draw_game_071},
  {"CODE-PEGS", draw_game_072},
  {"BOT-CHAT", draw_game_073},
  {"SABO-PARA", draw_game_074},
  {"ROBO-WIRE", draw_game_075},
  {"PIXEL-TOWN", draw_game_076},
  {"ALIEN-PIT", draw_game_077},
  {"ONE-ON-ONE", draw_game_078},
  {"PRINCE-JUMP", draw_game_079},
  {"TILE-WORLD", draw_game_080},
  {"CIRCUS-POP", draw_game_081},
  {"LCD-WATCH", draw_game_082},
  {"POW-PIPE", draw_game_083},
  {"PIXEL-BALL", draw_game_084},
  {"RED-FLEET", draw_game_085},
  {"FRAGILE-CAVE", draw_game_086},
  {"SAMURAI-MAP", draw_game_087},
  {"BUMP-KNIGHT", draw_game_088},
  {"PUSH-BOX", draw_game_089},
  {"MYSTERY-ADV", draw_game_090},
  {"TOP-GP", draw_game_091},
  {"WALL-CANNON", draw_game_092},
  {"ROLL-SLOPE", draw_game_093},
  {"FANTASY-RUN", draw_game_094},
  {"JET-LOCK", draw_game_095},
  {"BEAT-DOG", draw_game_096},
  {"LINE-LINK", draw_game_097},
  {"COURT-RALLY", draw_game_098},
  {"RED-TREASURE", draw_game_099},
  {"FACE-FISH", draw_game_100},
};
