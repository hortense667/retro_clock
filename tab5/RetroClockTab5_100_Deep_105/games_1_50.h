#pragma once
#include <tuple>
#include <array>
#include "pil_draw.h"

// 1. SPACE-DUEL
static void draw_game_001(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0, 8, 6));
      auto glow = rgb(170, 255, 220); auto dim = rgb(50, 140, 110);
      for (int i = 0; i < 24; i++) {
        if ((flr(t * 6) + i) % 5 != 0) d.point((i * 97 + 31) % SIZE, (i * 67 + 43) % SIZE, dim);
      }
      auto sr = 16 + flr(sinf(t * 8) * 3);
      for (int k = 0; k < 8; k++) {
        auto a = k * (3.14159265f / 4) + t * 0.7;
        d.line(CENTER - cosf(a) * sr, CENTER - sinf(a) * sr, CENTER + cosf(a) * sr, CENTER + sinf(a) * sr, glow, 2);
      }
      auto a1 = t * 0.85; auto x1 = CENTER + cosf(a1) * 145; auto y1 = CENTER + sinf(a1) * 145; auto ang1 = a1 + 3.14159265f / 2;
      d.poly({
        {x1 + cosf(ang1) * 18, y1 + sinf(ang1) * 18},
        {x1 + cosf(ang1 + 2.6) * 12, y1 + sinf(ang1 + 2.6) * 12},
        {x1 + cosf(ang1 - 2.6) * 12, y1 + sinf(ang1 - 2.6) * 12},
      }, NONE, glow, 2);
      auto a2 = t * 0.85 + 3.14159265f + 0.35; auto x2 = CENTER + cosf(a2) * 155; auto y2 = CENTER + sinf(a2) * 155; auto ang2 = a2 + 3.14159265f / 2;
      d.poly({
        {x2 + cosf(ang2) * 16, y2 + sinf(ang2) * 16},
        {x2 + cosf(ang2 + 2.2) * 16, y2 + sinf(ang2 + 2.2) * 16},
        {x2 + cosf(ang2 - 2.2) * 16, y2 + sinf(ang2 - 2.2) * 16},
      }, NONE, rgb(255, 255, 180), 2);
      for (int k = 0; k < 3; k++) {
        auto p = fmodf((t * 1.4 + k * 0.33), (float)(1));
        auto tx = x1 + (x2 - x1) * p; auto ty = y1 + (y2 - y1) * p;
        d.ellipse(tx - 3, ty - 3, tx + 3, ty + 3, glow);
      }
    
}

// 2. FALL-BLOCK
static void draw_game_002(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(12, 12, 26));
      int cell = 22, cols = 10, rows = 16, ox = CENTER - (cols * cell) / 2, oy = 62;
      d.rect(ox - 4, oy - 4, ox + cols * cell + 4, oy + rows * cell + 4, rgb(0,0,0), rgb(140, 150, 190), 4);
      int32_t cols7[7] = {rgb(0,240,240), rgb(240,240,0), rgb(180,50,240), rgb(60,230,80), rgb(240,50,60), rgb(50,100,250), rgb(245,150,40)};
      const int shapes[7][4][2] = {
        {{0,0},{1,0},{2,0},{3,0}}, {{0,0},{1,0},{0,1},{1,1}},
        {{1,0},{0,1},{1,1},{2,1}}, {{1,0},{2,0},{0,1},{1,1}},
        {{0,0},{1,0},{1,1},{2,1}}, {{0,0},{0,1},{1,1},{2,1}},
        {{2,0},{0,1},{1,1},{2,1}}
      };
      float cyc = fmodf(t, 12.0f); bool clearing = cyc > 10.2f; int filled = (int)fminf(6.0f, (float)(flr(cyc / 1.7f) + 2));
      for (int r = rows - filled; r < rows; r++) {
        for (int c = 0; c < cols; c++) {
          if (r < rows - 2 && (r * 7 + c * 3) % 5 == 0) continue;
          int32_t col = cols7[(r + c * 2) % 7];
          if (clearing && r >= rows - 2) col = (flr(t * 16) % 2 == 0) ? rgb(255,255,255) : rgb(40, 40, 40);
          int x0 = ox + c * cell + 1, y0 = oy + r * cell + 1;
          d.rect(x0, y0, x0 + cell - 2, y0 + cell - 2, col);
        }
      }
      int pi = flr(t / 1.6f) % 7;
      int dr = flr((fmodf(t, 1.6f) / 1.6f) * (rows - filled - 1));
      int tc = 2 + (pi * 3) % 5;
      for (int k = 0; k < 4; k++) {
        int x0 = ox + (tc + shapes[pi][k][0]) * cell + 1, y0 = oy + (dr + shapes[pi][k][1]) * cell + 1;
        d.rect(x0, y0, x0 + cell - 2, y0 + cell - 2, cols7[pi]);
      }
    
}

// 3. TINY-HOUSE
static void draw_game_003(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(25, 35, 65));
      d.poly({{80, 145}, {240, 65}, {400, 145}}, rgb(140, 65, 50));
      d.rect(95, 145, 385, 395, rgb(215, 195, 155), rgb(90, 55, 35), 5);
      for (auto fy : {225, 310}) d.rect(95, fy, 385, fy + 8, rgb(115, 70, 40));
      for (int s = 0; s < 7; s++) {
        d.rect(315 + s * 6, 305 - s * 11, 325 + s * 6, 310 - s * 11, rgb(130, 85, 50));
        d.rect(315 + s * 6, 220 - s * 11, 325 + s * 6, 225 - s * 11, rgb(130, 85, 50));
      }
      d.rect(115, 200, 185, 224, rgb(70, 130, 210));
      d.rect(115, 192, 132, 204, rgb(245, 245, 245));
      d.rect(225, 165, 265, 200, rgb(40, 60, 110), rgb(240, 240, 240), 2);
      d.rect(120, 282, 175, 309, rgb(120, 75, 45));
      d.rect(132, 262, 160, 282, rgb(200, 200, 190));
      d.rect(136, 266, 156, 278, flr(t * 3) % 2 == 0 ? rgb(80, 255, 120) : rgb(40, 180, 90));
      d.rect(225, 276, 280, 309, rgb(45, 35, 30));
      d.rect(230, 290, 275, 296, rgb(245, 245, 245));
      d.rect(120, 368, 185, 392, rgb(180, 60, 60));
      d.rect(245, 360, 285, 392, rgb(65, 55, 50));
      d.rect(250, 365, 276, 384, std::vector<int32_t>{rgb(120,210,255), rgb(255,180,120), rgb(140,255,160)}[flr(t * 4) % 3]);
      auto py = std::vector<int>{392, 309, 224}[flr(t / 4) % 3];
      auto px = flr(165 + sinf(t * 1.4) * 95);
      d.ellipse(px - 6, py - 34, px + 6, py - 22, rgb(255, 210, 175));
      d.rect(px - 6, py - 22, px + 6, py - 8, rgb(50, 110, 230));
      auto sdx = flr(t * 6) % 2 == 0 ? 4 : -4;
      d.line(px, py - 8, px + sdx, py, rgb(40, 40, 60), 3);
      d.line(px, py - 8, px - sdx, py, rgb(40, 40, 60), 3);
      auto dx = flr(205 + cosf(t * 2.2) * 80); auto dy = 386;
      d.rect(dx - 8, dy - 6, dx + 8, dy + 2, rgb(195, 120, 55));
      d.rect(dx + 6, dy - 10, dx + 13, dy - 3, rgb(195, 120, 55));
      d.line(dx - 6, dy + 2, dx - 6, dy + 6, rgb(150, 85, 35), 2);
      d.line(dx + 6, dy + 2, dx + 6, dy + 6, rgb(150, 85, 35), 2);
    
}

// 4. SKY-ZAPPER
static void draw_game_004(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(45, 125, 55));
      auto scroll = flr(t * 70);
      for (int y = -20; y < SIZE + 20; y += 16) {
        auto wy = y + fmod_pos(scroll, 16);
        auto wx = flr(240 + sinf((y - scroll) * 0.015) * 90);
        d.rect(wx - 45, wy, wx + 45, wy + 18, rgb(40, 105, 210));
      }
      for (int i = 0; i < 14; i++) {
        auto fy = fmod_pos(i * 55 + scroll, SIZE + 80) - 40;
        auto fx = (i * 97) % (SIZE - 60) + 30;
        d.ellipse(fx - 26, fy - 18, fx + 26, fy + 18, rgb(22, 85, 35));
      }
      for (int i = 0; i < 4; i++) {
        auto gy = fmod_pos(i * 150 + scroll, SIZE + 120) - 60;
        auto gx = 120 + fmodf((i * 73), (float)(240));
        d.rect(gx - 12, gy - 12, gx + 12, gy + 12, rgb(160, 165, 175), rgb(70, 70, 80), 2);
        d.ellipse(gx - 4, gy - 4, gx + 4, gy + 4, rgb(255, 60, 60));
      }
      auto by = fmod_pos(flr(t * 140), SIZE + 60) - 30;
      auto bx = flr(t / 3) % 2 == 0 ? 160 : 320;
      auto bh = fmaxf(2, flr(fabsf(sinf(t * 12)) * 14));
      d.rect(bx - 16, by - bh, bx + 16, by + bh, rgb(220, 230, 245));
      auto sx = flr(CENTER + sinf(t * 1.9) * 110); auto sy = 355;
      d.rect(sx - 12, sy - 115, sx + 12, sy - 91, NONE, rgb(255, 80, 80), 2);
      for (int k = 0; k < 3; k++) {
        auto zy = sy - 20 - flr(fmodf((t * 420 + k * 110), (float)(320)));
        d.rect(sx - 6, zy, sx - 3, zy + 14, rgb(255, 255, 180));
        d.rect(sx + 3, zy, sx + 6, zy + 14, rgb(255, 255, 180));
      }
      d.poly({{sx, sy - 18}, {sx - 18, sy + 14}, {sx, sy + 6}, {sx + 18, sy + 14}}, rgb(235, 240, 250));
      d.rect(sx - 3, sy - 6, sx + 3, sy + 6, rgb(230, 50, 50));
    
}

// 5. BRO-JUMP
static void draw_game_005(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(92, 148, 252));
      auto scroll = flr(t * 120);
      for (int i = 0; i < 4; i++) {
        auto cx = fmod_pos(i * 150 - flr(scroll / 2), SIZE + 120) - 60;
        auto cy = 90 + (i % 2) * 45;
        d.ellipse(cx - 28, cy - 14, cx + 28, cy + 14, rgb(255,255,255));
        d.ellipse(cx - 14, cy - 22, cx + 14, cy + 6, rgb(255,255,255));
      }
      auto gy = 355;
      d.rect(0, gy, SIZE, SIZE, rgb(200, 76, 12));
      for (int gx = -fmod_pos(scroll, 32); gx < SIZE + 32; gx += 32) {
        d.rect(gx, gy, gx + 30, gy + 28, NONE, rgb(90, 30, 0), 2);
        d.rect(gx - 16, gy + 28, gx + 14, gy + 56, NONE, rgb(90, 30, 0), 2);
      }
      for (int i = 0; i < 3; i++) {
        auto bx = fmod_pos(i * 220 - scroll, SIZE + 160) - 80;
        d.rect(bx, 235, bx + 28, 263, rgb(200, 76, 12), rgb(0,0,0), 2);
        auto qc = flr(t * 6) % 2 == 0 ? rgb(252, 188, 60) : rgb(228, 140, 20);
        d.rect(bx + 28, 235, bx + 56, 263, qc, rgb(0,0,0), 2);
        d.rect(bx + 56, 235, bx + 84, 263, rgb(200, 76, 12), rgb(0,0,0), 2);
        d.ellipse(bx + 36, 200, bx + 48, 218, rgb(255, 220, 40), rgb(180, 120, 0), 2);
      }
      auto px = fmod_pos(320 - scroll, SIZE + 140) - 70;
      d.rect(px, gy - 54, px + 48, gy, rgb(0, 168, 0), rgb(0, 60, 0), 2);
      d.rect(px - 4, gy - 68, px + 52, gy - 50, rgb(0, 200, 0), rgb(0, 60, 0), 2);
      auto mx = 155; auto jump = fabsf(sinf(t * 2.6)); auto my = gy - flr(fmaxf(0, jump - 0.35) * 145);
      d.rect(mx - 10, my - 36, mx + 12, my - 28, rgb(228, 30, 30));
      d.rect(mx - 8, my - 28, mx + 8, my - 18, rgb(255, 204, 150));
      d.rect(mx - 10, my - 18, mx + 10, my - 6, rgb(30, 80, 220));
      d.rect(mx - 10, my - 6, mx - 2, my, rgb(110, 60, 20));
      d.rect(mx + 2, my - 6, mx + 10, my, rgb(110, 60, 20));
      auto ex = fmod_pos(500 - flr(t * 155), SIZE + 80) - 40;
      d.ellipse(ex - 12, gy - 24, ex + 12, gy - 4, rgb(165, 75, 25));
      d.rect(ex - 8, gy - 8, ex + 8, gy, rgb(245, 210, 170));
    
}

// 6. GOLD-RUN
static void draw_game_006(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      for (auto ly : {150, 235, 320, 405}) {
        for (int bx = 40; bx < SIZE - 40; bx += 24) d.rect(bx, ly, bx + 22, ly + 14, rgb(200, 65, 35), rgb(240, 180, 140), 1);
      }
      for (auto [lx, y0, y1] : std::vector<std::tuple<float,float,float>>{{125,150,235},{320,150,235},{210,235,320},{355,235,320},{140,320,405}}) {
        d.line(lx, y0, lx, y1, rgb(230, 230, 240), 2);
        d.line(lx + 18, y0, lx + 18, y1, rgb(230, 230, 240), 2);
        for (int ry = y0 + 6; ry < y1; ry += 10) d.line(lx, ry, lx + 18, ry, rgb(230, 230, 240), 2);
      }
      d.line(150, 185, 315, 185, rgb(120, 220, 255), 2);
      auto gc = flr(t * 5) % 2 == 0 ? rgb(255, 225, 40) : rgb(240, 175, 20);
      for (auto [gx, gy] : std::vector<std::pair<float,float>>{{175,138},{280,223},{300,308},{220,393}}) {
        d.poly({{gx - 9, gy + 12}, {gx + 9, gy + 12}, {gx + 5, gy}, {gx - 5, gy}}, gc);
      }
      auto rx = flr(240 + sinf(t * 1.6) * 120); auto ry = 235;
      d.ellipse(rx - 5, ry - 26, rx + 5, ry - 16, rgb(255,255,255));
      d.line(rx, ry - 16, rx, ry - 4, rgb(255,255,255), 3);
      d.line(rx, ry - 4, rx - 6, ry, rgb(255,255,255), 2);
      d.line(rx, ry - 4, rx + 6, ry, rgb(255,255,255), 2);
      auto ex = flr(240 + sinf(t * 1.6 - 0.65) * 120);
      d.ellipse(ex - 5, ry - 26, ex + 5, ry - 16, rgb(255, 80, 160));
      d.line(ex, ry - 16, ex, ry - 4, rgb(255, 80, 160), 3);
      d.line(ex, ry - 4, ex - 6, ry, rgb(255, 80, 160), 2);
      d.line(ex, ry - 4, ex + 6, ry, rgb(255, 80, 160), 2);
    
}

// 7. PIN-MAKER
static void draw_game_007(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(18, 10, 34));
      d.line(95, 340, 175, 395, rgb(80, 220, 255), 5);
      d.line(385, 340, 305, 395, rgb(80, 220, 255), 5);
      d.arc(60, 50, 420, 380, 180, 360, rgb(255, 90, 180), 5);
      { std::vector<std::pair<float,float>> _arr = {{175, 175}, {305, 175}, {240, 250}}; for (int idx = 0; idx < (int)_arr.size(); idx++) { auto [bx, by] = _arr[idx]; 
        auto hit = flr(t * 5) % 3 == idx;
        auto r = hit ? 28 : 24;
        d.ellipse(bx - r, by - r, bx + r, by + r, hit ? rgb(255, 240, 80) : rgb(230, 50, 150), rgb(255,255,255), 3);
       } }
      auto lu = flr(t * 4) % 2 == 0 ? -18 : 14;
      auto ru = flr(t * 4 + 1) % 2 == 0 ? -18 : 14;
      d.line(175, 395, 225, 395 + lu, rgb(255, 200, 40), 9);
      d.line(305, 395, 255, 395 + ru, rgb(255, 200, 40), 9);
      auto bx = 100 + flr(fabsf((fmodf((t * 280), (float)(560))) - 280));
      auto by = 110 + flr(fabsf((fmodf((t * 340), (float)(540))) - 270));
      d.ellipse(bx - 9, by - 9, bx + 9, by + 9, rgb(235, 240, 255), rgb(120, 130, 150), 2);
    
}

// 8. DOT-BITE
static void draw_game_008(PilDraw &d, float t) {
  t=fmod_pos(t,8);
  float tau=6.28318530718f, a=t*tau/8-0.16f;
  int32_t bg=rgb(6,7,27),wall=rgb(56,73,196),mint=rgb(70,250,202);
  auto disk=[&](float x,float y,float r,int32_t col){
    d.ellipse(x-r,y-r,x+r,y+r,col);
  };
  d.rect(0,0,480,480,bg);
  for(int i=0;i<4;i++){
    for(int j=0;j<3;j++){
      float r=j==0?205:(j==1?129:68);
      float b=90*i+(j==1?45:0);
      if(b+84>360){
        d.arc(240-r,240-r,240+r,240+r,b+6,360,wall,5);
        d.arc(240-r,240-r,240+r,240+r,0,b+84-360,wall,5);
      }else d.arc(240-r,240-r,240+r,240+r,b+6,b+84,wall,5);
      for(int k=0;k<2;k++){
        float e=(b+6+k*78)*tau/360;
        disk(240+(r-2)*cosf(e),240+(r-2)*sinf(e),2,rgb(105,132,255));
      }
    }
    float q=i*tau/4, x=240+98*cosf(q), y=240+98*sinf(q);
    for(int s=-1;s<=1;s+=2)
      d.line(x,y,240+100*cosf(q+s*0.23f),240+100*sinf(q+s*0.23f),wall,5);
    d.line(x,y,240+69*cosf(q),240+69*sinf(q),wall,5);
  }
  for(int j=0;j<32;j++){
    float b=j*tau/32, age=fmod_pos(a+0.107f-b,tau);
    if(age>1.65f) disk(240+166*cosf(b),240+166*sinf(b),fminf(4,1+(age-1.65f)*17),rgb(255,230,172));
  }
  std::vector<Pt> pts;
  pts.reserve(18);
  for(int k=0;k<2;k++){
    float b=a-0.62f-0.37f*k+0.055f*sinf(t*tau/2+k), x=240+166*cosf(b), y=240+166*sinf(b);
    pts.clear();
    pts.push_back({x,y}); // Triangle fan from the center of this concave shape.
    for(int h=0;h<=16;h++){
      float e=h*tau/16+t*tau/2, r=h%2?19:12;
      pts.push_back({x+r*cosf(e),y+r*sinf(e)});
    }
    d.poly(pts,k?rgb(255,152,74):rgb(255,84,126));
    disk(x,y,6,bg);
  }
  float c=cosf(a), s=sinf(a), x=240+166*c, y=240+166*s;
  auto block=[&](float l,float u,float r,float v,int32_t col){
    pts.clear();
    for(int i=0;i<4;i++){
      float f=(i==1||i==2)?r:l, g=i<2?u:v;
      pts.push_back({x-s*f+c*g,y+c*f+s*g});
    }
    d.poly(pts,col);
  };
  float gap=flr(6*(1+cosf(32*(a+0.107f)))+0.5f);
  block(-18,-18,17,17,mint);
  if(gap>0) block(-4,-2,18,-2+gap,bg);
  block(6,-2,12,2,rgb(255,251,230));
  block(-7,-14,0,-7,bg);
  block(-26,-13,-18,-7,mint);
  block(-26,7,-18,13,mint);
}

// 9. UFO-INV
static void draw_game_009(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(4, 4, 16));
      auto ux = flr(fmodf((t * 90), (float)((SIZE + 140)))) - 70;
      d.ellipse(ux - 20, 62, ux + 20, 78, rgb(255, 40, 60));
      auto ox = sinf(t * 1.4) * 55; auto oy = flr((fmodf(t, 12.0f)) * 6);
      int32_t cols[] = {rgb(255, 80, 120), rgb(80, 255, 140), rgb(80, 200, 255), rgb(255, 220, 80)};
      for (int r = 0; r < 4; r++) {
        for (int c = 0; c < 7; c++) {
          auto x = flr(95 + c * 48 + ox); auto y = flr(100 + r * 34 + oy);
          d.rect(x - 10, y - 6, x + 10, y + 6, cols[r]);
          d.rect(x - 6, y - 10, x + 6, y - 6, cols[r]);
          auto leg = flr(t * 4) % 2 == 0 ? 4 : -2;
          d.rect(x - 10, y + 6, x - 6, y + 10 + flr(leg / 2), cols[r]);
          d.rect(x + 6, y + 6, x + 10, y + 10 + flr(leg / 2), cols[r]);
        }
      }
      for (auto tx : {125, 240, 355}) d.rect(tx - 22, 340, tx + 22, 358, rgb(70, 240, 90));
      auto sx = flr(CENTER + sinf(t * 2.1) * 120);
      d.rect(sx - 16, 390, sx + 16, 404, rgb(80, 255, 100));
      d.rect(sx - 4, 380, sx + 4, 390, rgb(80, 255, 100));
      auto ly = 380 - flr(fmodf((t * 340), (float)(320)));
      d.rect(sx - 2, ly, sx + 2, ly + 16, rgb(255, 255, 140));
    
}

// 10. ROCK-VEC
static void draw_game_010(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      int32_t white = rgb(235, 245, 255);
      const float rocks[5][6] = {
        {110, 130, 34, 40, 22, 0.8f}, {340, 120, 28, -32, 30, -1.1f},
        {140, 340, 40, 26, -24, 0.6f}, {360, 320, 24, -45, -18, 1.4f}, {260, 90, 20, 18, 38, -0.9f}
      };
      for (int ri = 0; ri < 5; ri++) {
        float bx = rocks[ri][0], by = rocks[ri][1], rad = rocks[ri][2], vx = rocks[ri][3], vy = rocks[ri][4], rs = rocks[ri][5];
        float cx = fmod_pos(bx + t * vx, SIZE), cy = fmod_pos(by + t * vy, SIZE);
        std::vector<Pt> pts;
        for (int k = 0; k < 8; k++) {
          float a = k * (2 * 3.14159265f / 8) + t * rs, rv = rad * (0.78f + 0.28f * ((k * 3) % 3) / 2.0f);
          pts.push_back({cx + cosf(a) * rv, cy + sinf(a) * rv});
        }
        d.poly(pts, NONE, white, 2);
      }
      float ang = t * 1.3f;
      d.poly({
        {CENTER + cosf(ang) * 20, CENTER + sinf(ang) * 20},
        {CENTER + cosf(ang + 2.4f) * 16, CENTER + sinf(ang + 2.4f) * 16},
        {CENTER + cosf(ang - 2.4f) * 16, CENTER + sinf(ang - 2.4f) * 16},
      }, NONE, white, 2);
      for (int k = 0; k < 2; k++) {
        float dist = 24 + fmodf(t * 280 + k * 140, 210.0f);
        float lx = CENTER + cosf(ang) * dist, ly = CENTER + sinf(ang) * dist;
        d.ellipse(lx - 2, ly - 2, lx + 2, ly + 2, white);
      }
    
}

// 11. HERO-WALK
static void draw_game_011(PilDraw &d, float t) {

      auto tile = 32; auto sx = flr(t * 48); auto sy = flr(t * 24);
      for (int gy = -1; gy <= SIZE / tile + 1; gy++) {
        for (int gx = -1; gx <= SIZE / tile + 1; gx++) {
          auto wx = gx + flr(sx / tile); auto wy = gy + flr(sy / tile);
          auto px = gx * tile - fmod_pos(sx, tile); auto py = gy * tile - fmod_pos(sy, tile);
          auto h = fmod_pos(wx * 37 + wy * 17, 19);
          if (h < 3) {
            d.rect(px, py, px + tile, py + tile, rgb(30, 80, 210));
            auto wv = flr(t * 3) % 2 == 0 ? 4 : 0;
            d.line(px + 4 + wv, py + 12, px + 14 + wv, py + 12, rgb(150, 210, 255), 2);
          } else if (h < 7) {
            d.rect(px, py, px + tile, py + tile, rgb(40, 155, 50));
            d.ellipse(px + 4, py + 4, px + 28, py + 24, rgb(15, 95, 25));
            d.rect(px + 13, py + 22, px + 19, py + 30, rgb(110, 65, 30));
          } else if (h == 10) {
            d.rect(px, py, px + tile, py + tile, rgb(55, 170, 60));
            d.poly({{px + 16, py + 4}, {px + 2, py + 28}, {px + 30, py + 28}}, rgb(155, 115, 70));
          } else {
            d.rect(px, py, px + tile, py + tile, rgb(65, 185, 65));
            d.point(px + 10, py + 10, rgb(35, 130, 35));
          }
        }
      }
      auto bob = flr(t * 6) % 2 == 0 ? -3 : 0;
      d.rect(CENTER - 10, CENTER - 16 + bob, CENTER + 10, CENTER - 4 + bob, rgb(40, 120, 255));
      d.rect(CENTER - 8, CENTER - 4 + bob, CENTER + 8, CENTER + 6 + bob, rgb(255, 210, 170));
      d.rect(CENTER - 10, CENTER + 6 + bob, CENTER + 10, CENTER + 18 + bob, rgb(50, 100, 220));
      d.rect(CENTER + 10, CENTER - 2 + bob, CENTER + 16, CENTER + 16 + bob, rgb(220, 60, 60));
      auto slx = flr(fmodf((t * 75), (float)((SIZE + 80)))) - 40; auto sly = 330 + flr(fabsf(sinf(t * 7)) * -18);
      d.ellipse(slx - 14, sly - 10, slx + 14, sly + 12, rgb(50, 160, 255));
      d.poly({{slx, sly - 20}, {slx - 9, sly - 6}, {slx + 9, sly - 6}}, rgb(50, 160, 255));
      d.ellipse(slx - 6, sly - 3, slx - 2, sly + 1, rgb(255,255,255));
      d.ellipse(slx + 2, sly - 3, slx + 6, sly + 1, rgb(255,255,255));
      d.rect(110, 375, 370, 428, rgb(0,0,0), rgb(255,255,255), 3);
      for (int k = 0; k < 3; k++) {
        d.rect(130 + k * 75, 392, 185 + k * 75, 400, rgb(255,255,255));
        d.rect(130 + k * 75, 408, 170 + k * 75, 416, rgb(180, 180, 180));
      }
    
}

// 12. HORI-HORI
static void draw_game_012(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, 110, rgb(60, 140, 255));
      for (auto [y0, y1, col] : std::vector<std::tuple<float,float,float>>{{110,195,rgb(230,165,65)},{195,280,rgb(205,115,45)},{280,365,rgb(170,75,35)},{365,SIZE,rgb(125,45,25)}}) {
        d.rect(0, y0, SIZE, y1, col);
      }
      d.rect(CENTER - 20, 110, CENTER + 20, 330, rgb(0,0,0));
      d.rect(110, 220, 370, 256, rgb(0,0,0));
      d.rect(140, 310, 340, 346, rgb(0,0,0));
      auto px = flr(CENTER + sinf(t * 1.8) * 100); auto py = 238;
      d.ellipse(px - 12, py - 12, px + 12, py + 12, rgb(255,255,255));
      d.rect(px - 10, py - 2, px + 10, py + 10, rgb(40, 120, 255));
      auto inf = flr(fabsf(sinf(t * 3.0)) * 10); auto ex = 290; auto ey = 328;
      d.ellipse(ex - 13 - inf, ey - 13 - inf, ex + 13 + inf, ey + 13 + inf, rgb(235, 50, 50));
      d.rect(ex - 8, ey - 5, ex + 8, ey, rgb(255, 240, 60));
      auto ry = 155 + flr(fmaxf(0, sinf(t * 1.5)) * 45);
      d.ellipse(150, ry, 184, ry + 30, rgb(150, 150, 160), rgb(80, 80, 90), 2);
    
}

// 13. KAERU-GO
static void draw_game_013(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, 235, rgb(15, 35, 130));
      d.rect(0, 235, SIZE, 265, rgb(110, 50, 160));
      d.rect(0, 265, SIZE, 415, rgb(25, 25, 30));
      d.rect(0, 415, SIZE, SIZE, rgb(110, 50, 160));
      for (auto [lane, spd] : std::vector<std::pair<float,float>>{{115, 70}, {155, -85}, {195, 60}}) {
        for (int i = 0; i < 3; i++) {
          auto lx = flr(fmod_pos(i * 190 + t * spd, SIZE + 120)) - 60;
          d.rect(lx, lane, lx + 82, lane + 26, rgb(165, 95, 45), rgb(100, 55, 20), 2);
        }
      }
      int32_t ccols[] = {rgb(240, 50, 60), rgb(250, 210, 40), rgb(60, 220, 240)};
      { std::vector<std::pair<float,float>> _arr = {{280, -110}, {325, 130}, {370, -90}}; for (int idx = 0; idx < (int)_arr.size(); idx++) { auto [lane, spd] = _arr[idx]; 
        for (int i = 0; i < 3; i++) {
          auto cx = flr(fmod_pos(i * 185 + t * spd, SIZE + 100)) - 50;
          d.rect(cx, lane, cx + 46, lane + 26, ccols[idx]);
          d.rect(cx + 8, lane + 4, cx + 38, lane + 22, rgb(220, 240, 255));
        }
       } }
      auto step = flr(t * 2.2) % 9; auto fy = 420 - step * 38; auto fx = CENTER + flr(sinf(step) * 35);
      d.ellipse(fx - 12, fy - 12, fx + 12, fy + 12, rgb(60, 235, 80));
      d.ellipse(fx - 9, fy - 14, fx - 3, fy - 8, rgb(255,255,255));
      d.ellipse(fx + 3, fy - 14, fx + 9, fy - 8, rgb(255,255,255));
    
}

// 14. STAR-SWARM
static void draw_game_014(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0, 0, 10));
      for (int i = 0; i < 28; i++) {
        auto sx = (i * 83) % SIZE; auto sy = flr(fmodf(i * 47 + t * (60 + (i % 3) * 40), (float)SIZE));
        auto c = std::vector<int32_t>{rgb(255,255,255), rgb(255, 120, 120), rgb(120, 180, 255)}[i % 3];
        d.rect(sx, sy, sx + 2, sy + 2, c);
      }
      auto sway = sinf(t * 2.0) * 32;
      for (auto [row, col] : std::vector<std::pair<float,float>>{{0, rgb(80, 230, 100)}, {1, rgb(240, 60, 80)}, {2, rgb(255, 210, 50)}}) { 
        for (int k = 0; k < 6; k++) {
          auto ex = flr(115 + k * 50 + sway); auto ey = 105 + row * 34;
          d.poly({{ex, ey - 10}, {ex - 13, ey + 8}, {ex + 13, ey + 8}}, col);
        }
       }
      auto ang = t * 2.8; auto dx = flr(CENTER + sinf(ang) * 135); auto dy = flr(210 + cosf(ang * 0.7) * 115);
      d.poly({{dx, dy + 14}, {dx - 16, dy - 10}, {dx + 16, dy - 10}}, rgb(255, 80, 180));
      auto fx = flr(CENTER + sinf(t * 2.4) * 115); auto fy = 390;
      d.poly({{fx, fy - 18}, {fx - 18, fy + 14}, {fx + 18, fy + 14}}, rgb(245, 245, 255));
      d.rect(fx - 4, fy - 6, fx + 4, fy + 8, rgb(240, 40, 40));
      for (int k = 0; k < 2; k++) {
        auto ly = fy - 20 - flr(fmodf((t * 420 + k * 180), (float)(340)));
        d.rect(fx - 2, ly, fx + 2, ly + 14, rgb(255, 255, 100));
      }
    
}

// 15. F1-CURVE
static void draw_game_015(PilDraw &d, float t) {

      auto h = 205;
      d.rect(0, 0, SIZE, h, rgb(90, 175, 255));
      d.poly({{0,h},{90,145},{185,h},{290,130},{395,h},{480,155},{480,h}}, rgb(70, 110, 165));
      d.rect(0, h, SIZE, SIZE, rgb(55, 165, 65));
      auto curve = sinf(t * 1.1) * 130; auto sp = t * 14.0;
      for (int y = h; y < SIZE; y += 4) {
        auto p = (y - h) / (SIZE - h);
        auto rw = flr(18 + powf(p, 1.45) * 210);
        auto cx = flr(CENTER + curve * powf(1 - p, 2));
        auto st = flr(sp + 8.0 / (p + 0.08)) % 2 == 0;
        auto cw = fmaxf(4, flr(rw * 0.12));
        d.rect(cx - rw - cw, y, cx + rw + cw, y + 4, st ? rgb(240, 45, 45) : rgb(245, 245, 245));
        d.rect(cx - rw, y, cx + rw, y + 4, st ? rgb(95, 95, 105) : rgb(80, 80, 90));
        if (st) d.rect(cx - 3, y, cx + 3, y + 4, rgb(255,255,255));
      }
      auto mx = CENTER + flr(sinf(t * 2.2) * 38); auto my = 375;
      d.rect(mx - 28, my - 10, mx + 28, my + 12, rgb(235, 35, 35));
      d.rect(mx - 36, my - 4, mx - 24, my + 16, rgb(20, 20, 20));
      d.rect(mx + 24, my - 4, mx + 36, my + 16, rgb(20, 20, 20));
      d.rect(mx - 12, my - 22, mx + 12, my - 6, rgb(245, 245, 245));
    
}

// 16. BIKE-JUMP
static void draw_game_016(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, 155, rgb(40, 90, 200));
      d.rect(0, 155, SIZE, 215, rgb(70, 70, 85));
      d.rect(0, 215, SIZE, SIZE, rgb(195, 120, 60));
      for (auto ly : {260, 305, 350, 395}) d.line(0, ly, SIZE, ly, rgb(140, 80, 35), 2);
      auto scroll = flr(t * 210); auto rx = SIZE - fmod_pos(scroll, SIZE + 140);
      d.poly({{rx, 350}, {rx + 70, 295}, {rx + 100, 350}}, rgb(230, 180, 90), rgb(90, 50, 20), 2);
      auto bx = 165; auto dist = fabsf(bx - (rx + 50));
      auto jh = dist < 75 ? fmaxf(0, flr((75 - dist) * 1.15)) : 0; auto by = 335 - jh;
      d.ellipse(bx - 22, by - 4, bx - 4, by + 14, rgb(20, 20, 20), rgb(220, 220, 220), 2);
      d.ellipse(bx + 6, by - 4, bx + 24, by + 14, rgb(20, 20, 20), rgb(220, 220, 220), 2);
      d.line(bx - 12, by + 4, bx + 14, by - 6, rgb(240, 40, 40), 7);
      d.ellipse(bx - 6, by - 26, bx + 8, by - 12, rgb(255,255,255));
    
}

// 17. ASCII-DUN
static void draw_game_017(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      for (auto [x0, y0, x1, y1] : std::vector<std::tuple<float,float,float,float>>{{95, 110, 235, 225}, {245, 255, 385, 365}}) {
        d.rect(x0, y0, x1, y1, NONE, rgb(180, 140, 80), 3);
        for (int gy = y0 + 16; gy < y1 - 8; gy += 18)
          for (int gx = x0 + 16; gx < x1 - 8; gx += 18) d.rect(gx, gy, gx + 2, gy + 2, rgb(90, 90, 90));
      }
      for (int k = 0; k < 8; k++) {
        d.rect(235 + k * 8, 170, 240 + k * 8, 176, rgb(120, 120, 120));
        d.rect(295, 176 + k * 10, 301, 182 + k * 10, rgb(120, 120, 120));
      }
      auto step = flr(t * 2.5) % 10; auto px = 125 + step * 10; auto py = 165;
      d.ellipse(px - 7, py - 7, px + 7, py + 7, NONE, rgb(255, 255, 80), 2);
      d.rect(px - 2, py - 2, px + 2, py + 2, rgb(255, 255, 80));
      auto mx = 320; auto my = 305 + (flr(t * 2) % 2 == 0 ? 8 : -8);
      d.polyline({{mx - 7, my + 7}, {mx - 7, my - 7}, {mx, my}, {mx + 7, my - 7}, {mx + 7, my + 7}}, rgb(255, 70, 70), 2);
      d.ellipse(150, 190, 162, 202, NONE, rgb(255, 210, 40), 2);
    
}

// 18. TANK-3D
static void draw_game_018(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0, 8, 0));
      int32_t green = rgb(70, 255, 95); int h = 225;
      d.line(0, h, SIZE, h, green, 2);
      int shift = flr(sinf(t * 0.7f) * 90);
      std::vector<Pt> peaks = {
        {-60.0f+shift, (float)h}, {40.0f+shift, 155}, {140.0f+shift, (float)h},
        {250.0f+shift, 140}, {360.0f+shift, (float)h}, {460.0f+shift, 165}, {560.0f+shift, (float)h}
      };
      d.polyline(peaks, green, 2);
      float sc = 0.55f + fabsf(sinf(t * 0.9f)) * 0.75f;
      int tx = CENTER + flr(sinf(t * 1.1f) * 70), ty = h + flr(45 * sc);
      int w = flr(42 * sc), ht = flr(22 * sc);
      d.rect(tx - w, ty - ht, tx + w, ty + ht, NONE, green, 2);
      d.rect(tx - flr(w / 2.0f), ty - ht - flr(ht / 2.0f), tx + flr(w / 2.0f), ty - ht, NONE, green, 2);
      d.line(tx, ty - ht - flr(ht / 4.0f), tx + flr(w * 0.8f), ty - ht - flr(ht / 2.0f), green, 2);
      d.line(CENTER - 35, CENTER, CENTER - 12, CENTER, rgb(255, 80, 60), 2);
      d.line(CENTER + 12, CENTER, CENTER + 35, CENTER, rgb(255, 80, 60), 2);
      d.line(CENTER, CENTER - 35, CENTER, CENTER - 12, rgb(255, 80, 60), 2);
      d.line(CENTER, CENTER + 12, CENTER, CENTER + 35, rgb(255, 80, 60), 2);
      d.ellipse(CENTER - 32, 90, CENTER + 32, 154, NONE, green, 2);
      float ang = t * 3.0f;
      d.line(CENTER, 122, CENTER + cosf(ang) * 30, 122 + sinf(ang) * 30, green, 2);
    
}

// 19. CITY-DEF
static void draw_game_019(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0, 0, 12));
      d.rect(0, 395, SIZE, SIZE, rgb(210, 170, 50));
      for (auto cx : {110, 175, 305, 370}) {
        d.rect(cx - 18, 375, cx + 18, 395, rgb(60, 180, 255));
        d.rect(cx - 10, 362, cx + 4, 375, rgb(60, 180, 255));
      }
      for (int i = 0; i < 4; i++) {
        auto prog = fmodf((t * 0.35 + i * 0.27), (float)(1));
        auto sx = 80 + i * 105; auto ex = 110 + (fmodf((i * 2 + 1), (float)(4))) * 85;
        auto cx = flr(sx + (ex - sx) * prog); auto cy = flr(50 + (370 - 50) * prog);
        d.line(sx, 50, cx, cy, rgb(255, 50, 60), 2);
        d.ellipse(cx - 3, cy - 3, cx + 3, cy + 3, rgb(255,255,255));
      }
      { std::vector<std::pair<float,float>> _arr = {{180, 210}, {300, 180}, {240, 260}}; for (int i = 0; i < (int)_arr.size(); i++) { auto [bx, by] = _arr[i]; 
        auto ph = fmodf((t * 0.9 + i * 0.33), (float)(1));
        if (ph < 0.6) {
          auto r = flr(sinf((ph / 0.6) * 3.14159265f) * 34);
          auto col = std::vector<int32_t>{rgb(255, 255, 100), rgb(255, 110, 40), rgb(255, 60, 200)}[flr(t * 12 + i) % 3];
          d.ellipse(bx - r, by - r, bx + r, by + r, col);
        }
       } }
    
}

// 20. LIFE-CELL
static void draw_game_020(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(4, 14, 18));
      auto cell = 16; auto cols = SIZE / cell; auto gen = flr(t * 5);
      for (int r = 0; r < cols; r++) {
        for (int c = 0; c < cols; c++) {
          auto v1 = fmod_pos(c - gen, 9) == 0 && fmod_pos(r - gen, 9) <= 2;
          auto v2 = fmod_pos(c + flr(gen / 2), 11) == 3 && (fmod_pos(r - flr(gen / 2), 11) == 2 || fmod_pos(r - flr(gen / 2), 11) == 3);
          auto v3 = fmod_pos(c * 3 + r * 5 + gen, 17) == 0;
          if (v1 || v2 || v3) {
            auto x0 = c * cell + 2; auto y0 = r * cell + 2;
            d.rect(x0, y0, x0 + cell - 4, y0 + cell - 4, (r + c) % 2 == 0 ? rgb(70, 255, 180) : rgb(40, 200, 255));
          }
        }
      }
    
}

// 21. WIRE-MAZE
static void draw_game_021(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0, 6, 0));
      auto wire = rgb(120, 255, 140); auto dim = rgb(40, 120, 50);
      auto step = flr(t / 1.2); auto frac = (fmodf(t, 1.2f)) / 1.2;
      int depths[] = {220, 155, 105, 68, 42}; auto zoom = 1 + (frac > 0.82 ? 0.08 : 0);
      for (auto [cx, cy] : std::vector<std::pair<float,float>>{{0, 0}, {SIZE, 0}, {0, SIZE}, {SIZE, SIZE}}) d.line(cx, cy, CENTER, CENTER, dim, 1);
      { int i = 0; for (auto &r : depths) { 
        auto rr = flr(r * zoom); auto x0 = CENTER - rr; auto y0 = CENTER - rr; auto x1 = CENTER + rr; auto y1 = CENTER + rr;
        d.rect(x0, y0, x1, y1, NONE, wire, i < 2 ? 2 : 1);
        auto seed = fmodf((step + i * 3), (float)(7));
        if ((seed == 1 || seed == 4) && i < 4) {
          auto nx = CENTER - flr(depths[i + 1] * zoom); auto dt = y0 + flr(rr * 0.25);
          d.line(x0 + 8, y1, x0 + 8, dt, wire, 2);
          d.line(x0 + 8, dt, nx - 6, y0 + flr(rr * 0.35), wire, 2);
          d.line(nx - 6, y0 + flr(rr * 0.35), nx - 6, CENTER + flr(depths[i + 1] * zoom), wire, 2);
        }
        if ((seed == 2 || seed == 5) && i < 4) {
          auto nx = CENTER + flr(depths[i + 1] * zoom); auto dt = y0 + flr(rr * 0.25);
          d.line(x1 - 8, y1, x1 - 8, dt, wire, 2);
          d.line(x1 - 8, dt, nx + 6, y0 + flr(rr * 0.35), wire, 2);
          d.line(nx + 6, y0 + flr(rr * 0.35), nx + 6, CENTER + flr(depths[i + 1] * zoom), wire, 2);
        }
       i++; } }
      if (step % 4 == 2) {
        d.rect(CENTER - 28, CENTER + 18, CENTER + 28, CENTER + 52, NONE, rgb(255, 230, 80), 2);
        d.line(CENTER - 28, CENTER + 30, CENTER + 28, CENTER + 30, rgb(255, 230, 80), 2);
        d.rect(CENTER - 5, CENTER + 26, CENTER + 5, CENTER + 36, rgb(255, 230, 80));
      }
      d.rect(105, 385, 375, 435, rgb(0, 14, 0), wire, 2);
      for (int i = 0; i < 6; i++) {
        auto bx = 122 + i * 42;
        d.rect(bx, 396, bx + 28, 406, wire);
        d.rect(bx, 414, bx + 20, 422, dim);
      }
    
}

// 22. TENNIS-72
static void draw_game_022(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      for (int y = 24; y < SIZE - 24; y += 24) d.rect(CENTER - 3, y, CENTER + 3, y + 12, rgb(210, 210, 210));
      auto bx = 95 + flr(fabsf((fmodf((t * 320), (float)(580))) - 290)); auto by = 95 + flr(fabsf((fmodf((t * 230), (float)(580))) - 290));
      d.rect(bx - 7, by - 7, bx + 7, by + 7, rgb(255,255,255));
      auto ly = fmaxf(110, fminf(370, by + flr(sinf(t * 2) * 18))); auto ry = fmaxf(110, fminf(370, by - flr(cosf(t * 2) * 18)));
      d.rect(72, ly - 38, 86, ly + 38, rgb(255,255,255));
      d.rect(394, ry - 38, 408, ry + 38, rgb(255,255,255));
    
}

// 23. BLAST-GUY
static void draw_game_023(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(45, 130, 55));
      auto cell = 40; auto ox = 60; auto oy = 60;
      for (int r = 0; r < 9; r++) {
        for (int c = 0; c < 9; c++) {
          auto x0 = ox + c * cell; auto y0 = oy + r * cell;
          if (r % 2 == 1 && c % 2 == 1) d.rect(x0 + 2, y0 + 2, x0 + cell - 2, y0 + cell - 2, rgb(155, 160, 170), rgb(70, 75, 85), 2);
          else if (fmodf((r * 3 + c * 5), (float)(4)) == 0 && !(r == 4 && c >= 3 && c <= 5)) d.rect(x0 + 3, y0 + 3, x0 + cell - 3, y0 + cell - 3, rgb(195, 115, 75), rgb(110, 55, 30), 2);
        }
      }
      auto cyc = fmodf(t, 3.0f); auto bx = ox + 180; auto by = oy + 180;
      if (cyc < 2.1) {
        auto pu = flr(t * 10) % 2 == 0 ? 2 : 0;
        d.ellipse(bx - 13 - pu, by - 13 - pu, bx + 13 + pu, by + 13 + pu, rgb(25, 25, 35));
        d.ellipse(bx - 5, by - 19, bx + 3, by - 11, rgb(255, 160, 40));
      } else {
        auto fc = flr(t * 20) % 2 == 0 ? rgb(255, 230, 70) : rgb(255, 90, 30);
        d.rect(bx - 16, by - 95, bx + 16, by + 95, fc);
        d.rect(bx - 95, by - 16, bx + 95, by + 16, fc);
      }
      auto px = flr(CENTER + sinf(t * 2.1) * 110); auto py = oy + 100;
      d.ellipse(px - 13, py - 15, px + 13, py + 7, rgb(255,255,255), rgb(40, 40, 40), 2);
      d.rect(px - 9, py - 8, px + 9, py, rgb(255, 195, 160));
      d.rect(px - 10, py + 7, px + 10, py + 17, rgb(40, 90, 230));
    
}

// 24. LASER-JET
static void draw_game_024(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0, 0, 14));
      auto scroll = flr(t * 110);
      for (int i = 0; i < 22; i++) {
        auto sx = fmod_pos(i * 91 - flr(scroll / 2), SIZE); auto sy = (i * 53) % SIZE;
        d.rect(sx, sy, sx + 2, sy + 2, rgb(210, 220, 255));
      }
      std::vector<Pt> pt = {{0, 0}}; std::vector<Pt> pb = {{0, SIZE}};
      for (int x = 0; x <= SIZE; x += 40) {
        auto wx = x + scroll;
        pt.push_back({(float)(x), (float)( 85 + flr(fabsf(sinf(wx * 0.012)) * 55))});
        pb.push_back({(float)(x), (float)( SIZE - 85 - flr(fabsf(cosf(wx * 0.011)) * 60))});
      }
      pt.push_back({(float)(SIZE), (float)( 0)}); pb.push_back({(float)(SIZE), (float)( SIZE)});
      d.poly(pt, rgb(145, 70, 35), rgb(220, 130, 65), 2);
      d.poly(pb, rgb(145, 70, 35), rgb(220, 130, 65), 2);
      auto sy = flr(CENTER + sinf(t * 2.2) * 65); auto sx = 155;
      for (auto idx : {1, 2}) {
        auto oy = flr(CENTER + sinf(t * 2.2 - idx * 0.35) * 65); auto ox = sx - idx * 36;
        d.ellipse(ox - 9, oy - 6, ox + 9, oy + 6, rgb(255, 130, 30), rgb(255, 240, 120), 2);
        d.line(ox + 12, oy, SIZE, oy, rgb(80, 220, 255), 2);
      }
      d.poly({{sx + 22, sy}, {sx - 16, sy - 11}, {sx - 10, sy}, {sx - 16, sy + 11}}, rgb(240, 245, 255));
      d.rect(sx - 4, sy - 3, sx + 8, sy + 3, rgb(50, 120, 255));
      d.line(sx + 24, sy, SIZE, sy, rgb(120, 240, 255), 3);
    
}

// 25. BAR-BOUNCE
static void draw_game_025(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(10, 22, 58));
      d.rect(70, 70, 410, 430, NONE, rgb(185, 195, 215), 8);
      int32_t cols[] = {rgb(240, 60, 60), rgb(255, 165, 40), rgb(255, 235, 60), rgb(70, 225, 110), rgb(70, 185, 255)};
      for (int r = 0; r < 5; r++) {
        for (int c = 0; c < 7; c++) {
          if ((r + c + flr(t * 1.5)) % 9 == 0) continue;
          auto x0 = 86 + c * 44; auto y0 = 105 + r * 22;
          d.rect(x0, y0, x0 + 40, y0 + 18, cols[r], rgb(20, 20, 40), 2);
        }
      }
      auto bx = 85 + flr(fabsf((fmodf((t * 250), (float)(620))) - 310)); auto by = 215 + flr(fabsf((fmodf((t * 290), (float)(340))) - 170));
      d.ellipse(bx - 7, by - 7, bx + 7, by + 7, rgb(255,255,255));
      auto px = fmaxf(115, fminf(365, bx));
      d.rect(px - 36, 388, px + 36, 402, rgb(200, 210, 225), rgb(255,255,255), 2);
      d.rect(px - 36, 388, px - 24, 402, rgb(235, 55, 55));
      d.rect(px + 24, 388, px + 36, 402, rgb(235, 55, 55));
    
}

// 26. CLIMB-UP
static void draw_game_026(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(15, 25, 55));
      auto scroll = flr(t * 65);
      d.rect(90, 0, 390, SIZE, rgb(150, 155, 165));
      for (int row = -1; row < 9; row++) {
        auto wy = fmod_pos(row * 64 + scroll, SIZE + 64) - 64;
        for (int col = 0; col < 4; col++) {
          auto wx = 112 + col * 68;
          d.rect(wx, wy, wx + 46, wy + 44, rgb(35, 65, 115), rgb(220, 220, 230), 2);
          if (fmod_pos(row + col, 5) == 0) d.rect(wx, wy, wx + 46, wy + 22, rgb(195, 195, 205));
        }
      }
      auto py = fmod_pos(flr(t * 210), SIZE + 40) - 20;
      d.poly({{315, py}, {335, py}, {330, py + 20}, {320, py + 20}}, rgb(210, 95, 45));
      auto cx = 205; auto cy = 285; auto alt = flr(t * 6) % 2 == 0 ? 10 : -10;
      d.ellipse(cx - 9, cy - 26, cx + 9, cy - 8, rgb(255, 215, 175));
      d.rect(cx - 10, cy - 8, cx + 10, cy + 16, rgb(235, 60, 60));
      d.line(cx - 10, cy - 4, cx - 22, cy - 18 + alt, rgb(255,255,255), 4);
      d.line(cx + 10, cy - 4, cx + 22, cy - 18 - alt, rgb(255,255,255), 4);
      d.line(cx - 6, cy + 16, cx - 14, cy + 34 - alt / 2, rgb(40, 90, 220), 4);
      d.line(cx + 6, cy + 16, cx + 14, cy + 34 + alt / 2, rgb(40, 90, 220), 4);
    
}

// 27. HOUSE-BOUNCE
static void draw_game_027(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(18, 14, 32));
      for (auto fy : {155, 245, 335}) {
        d.rect(55, fy, 195, fy + 10, rgb(215, 155, 65));
        d.rect(285, fy, 425, fy + 10, rgb(215, 155, 65));
        d.rect(105, fy - 24, 133, fy, rgb(70, 200, 255), rgb(255,255,255), 2);
        d.rect(345, fy - 24, 373, fy, rgb(255, 215, 50), rgb(255,255,255), 2);
      }
      auto tc = std::vector<int32_t>{rgb(60, 240, 90), rgb(80, 180, 255), rgb(255, 220, 50), rgb(255, 60, 60)}[flr(t * 2) % 4];
      d.line(198, 395, 282, 395, tc, 6);
      auto my = flr(380 - fabsf(sinf(t * 3.2)) * 225);
      d.ellipse(CENTER - 13, my - 13, CENTER + 13, my + 13, rgb(120, 160, 255));
      d.ellipse(CENTER - 16, my - 22, CENTER - 4, my - 10, rgb(120, 160, 255));
      d.ellipse(CENTER + 4, my - 22, CENTER + 16, my - 10, rgb(120, 160, 255));
      auto cx = flr(345 + sinf(t * 2.5) * 45);
      d.ellipse(cx - 12, 220, cx + 12, 244, rgb(255, 120, 175));
    
}

// 28. ICE-JUMP
static void draw_game_028(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(8, 12, 32));
      { std::vector<int32_t> _arr = {135, 215, 295, 375}; for (int row = 0; row < (int)_arr.size(); row++) { auto fy = _arr[row]; 
        for (int bx = 70; bx < 410; bx += 24) {
          if ((row == 1 || row == 2) && bx >= 215 && bx <= 255) continue;
          auto col = flr(bx / 24) % 2 == 0 ? rgb(140, 225, 255) : rgb(95, 190, 245);
          d.rect(bx, fy, bx + 22, fy + 16, col, rgb(220, 245, 255), 1);
        }
       } }
      auto px = flr(CENTER + sinf(t * 1.8) * 95); auto jump = flr(fabsf(sinf(t * 3.5)) * 68); auto py = 295 - jump;
      d.ellipse(px - 12, py - 28, px + 12, py - 4, rgb(60, 140, 255), rgb(255,255,255), 2);
      d.rect(px - 7, py - 20, px + 7, py - 10, rgb(255, 210, 175));
      d.line(px + 10, py - 14, px + 24, py - 24, rgb(195, 130, 60), 4);
      d.rect(px + 20, py - 32, px + 32, py - 18, rgb(210, 145, 70));
      auto sx = flr(240 + cosf(t * 2.0) * 110);
      d.ellipse(sx - 14, 355, sx + 14, 375, rgb(240, 245, 255));
    
}

// 29. CUBE-HOP
static void draw_game_029(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(10, 8, 22));
      auto si = flr(t * 2.2) % 10; auto tx = CENTER; auto ty = 105; auto dx = 34; auto dy = 42; std::vector<Pt> cubes;
      for (int row = 0; row < 5; row++) {
        for (int col = 0; col <= row; col++) {
          auto cx = tx + (col - row / 2) * (dx * 2); auto cy = ty + row * dy;
          auto lit = (row * 3 + col) <= si;
          d.poly({{cx, cy}, {cx + dx, cy + 16}, {cx, cy + 32}, {cx - dx, cy + 16}}, lit ? rgb(255, 225, 50) : rgb(75, 110, 230));
          d.poly({{cx - dx, cy + 16}, {cx, cy + 32}, {cx, cy + 56}, {cx - dx, cy + 40}}, rgb(40, 165, 165));
          d.poly({{cx + dx, cy + 16}, {cx, cy + 32}, {cx, cy + 56}, {cx + dx, cy + 40}}, rgb(25, 105, 115));
          cubes.push_back({(float)(cx), (float)( cy + 12)});
        }
      }
      auto [qx, qy] = cubes[si % cubes.size()]; auto hop = flr(fabsf(sinf(t * 2.2 * 3.14159265f)) * 22);
      d.ellipse(qx - 13, qy - 18 - hop, qx + 13, qy + 8 - hop, rgb(255, 130, 35));
      d.ellipse(qx + 6, qy - 8 - hop, qx + 18, qy + 2 - hop, rgb(255, 130, 35));
    
}

// 30. SNAKE-8BIT
static void draw_game_030(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(12, 24, 12));
      d.rect(64, 64, 416, 416, NONE, rgb(80, 220, 90), 4);
      for (int i = 0; i < 16; i++) {
        auto tt = t * 1.6 - i * 0.11;
        auto sx = flr((CENTER + sinf(tt) * 135) / 16) * 16; auto sy = flr((CENTER + sinf(tt * 2) * 95) / 16) * 16;
        d.rect(sx, sy, sx + 14, sy + 14, i == 0 ? rgb(180, 255, 120) : rgb(70, 215, 85));
      }
      auto [ax, ay] = std::vector<std::pair<float,float>>{{144, 144}, {320, 144}, {320, 320}, {144, 320}}[flr(t / 2.5) % 4];
      d.rect(ax, ay, ax + 14, ay + 14, rgb(255, 65, 65));
    
}

// 31. APE-BARREL
static void draw_game_031(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      for (auto f : std::vector<std::array<float,4>>{{80,150,400,170},{400,235,80,260},{80,325,400,350},{400,405,80,420}}) d.line(f[0], f[1], f[2], f[3], rgb(220, 45, 75), 10);
      for (auto [lx, y0, y1] : std::vector<std::tuple<float,float,float>>{{330,165,240},{140,255,330},{310,345,410}}) {
        d.line(lx, y0, lx, y1, rgb(90, 210, 255), 3);
        d.line(lx + 16, y0, lx + 16, y1, rgb(90, 210, 255), 3);
      }
      d.rect(100, 102, 150, 150, rgb(165, 85, 35));
      d.rect(112, 112, 138, 128, rgb(235, 185, 135));
      for (int i = 0; i < 3; i++) {
        auto p = fmodf((t * 0.45 + i * 0.33), (float)(1)); auto ev = flr(t + i) % 2 == 0;
        auto bx = ev ? flr(150 + p * 230) : flr(380 - p * 230);
        auto by = ev ? 152 + flr(p * 20) : 238 + flr(p * 22);
        d.ellipse(bx - 10, by - 10, bx + 10, by + 10, rgb(210, 130, 40), rgb(120, 60, 10), 2);
      }
      auto mx = flr(240 + sinf(t * 2) * 90); auto my = 335 - flr(fabsf(sinf(t * 4)) * 28);
      d.rect(mx - 8, my - 22, mx + 8, my, rgb(235, 40, 40));
      d.rect(mx - 8, my - 10, mx + 8, my, rgb(40, 90, 230));
    
}

// 32. BALLOON-FLY
static void draw_game_032(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(5, 8, 22));
      for (int i = 0; i < 18; i++) d.point((i * 73) % SIZE, fmodf((i * 41), (float)(340)), rgb(255, 255, 220));
      d.rect(0, 390, SIZE, SIZE, rgb(25, 80, 210));
      d.rect(130, 260, 250, 276, rgb(175, 115, 55), rgb(90, 200, 90), 2);
      d.rect(280, 190, 380, 206, rgb(175, 115, 55), rgb(90, 200, 90), 2);
      auto px = flr(CENTER + sinf(t * 1.4) * 120); auto py = flr(200 + sinf(t * 3.1) * 55);
      d.ellipse(px - 18, py - 34, px - 2, py - 14, rgb(255, 55, 65));
      d.ellipse(px + 2, py - 34, px + 18, py - 14, rgb(255, 55, 65));
      d.line(px - 10, py - 14, px, py, rgb(220, 220, 220), 1);
      d.line(px + 10, py - 14, px, py, rgb(220, 220, 220), 1);
      d.rect(px - 8, py, px + 8, py + 16, rgb(70, 150, 255));
      auto ex = flr(CENTER + cosf(t * 1.2) * 110); auto ey = flr(150 + cosf(t * 2.5) * 45);
      d.ellipse(ex - 10, ey - 28, ex + 10, ey - 8, rgb(80, 235, 90));
      d.rect(ex - 8, ey - 4, ex + 8, ey + 12, rgb(235, 120, 200));
    
}

// 33. SWORD-ROOM
static void draw_game_033(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(25, 55, 80));
      d.rect(60, 80, 420, 400, rgb(35, 95, 110), rgb(90, 175, 195), 14);
      for (auto [bx, by] : std::vector<std::pair<float,float>>{{135,155},{320,155},{135,305},{320,305}}) d.rect(bx, by, bx + 28, by + 28, rgb(75, 145, 165), rgb(20, 45, 60), 2);
      d.rect(CENTER - 24, 68, CENTER + 24, 96, rgb(15, 20, 25));
      auto lx = flr(CENTER + cosf(t * 1.6) * 75); auto ly = flr(CENTER + sinf(t * 1.6) * 55);
      d.rect(lx - 11, ly - 11, lx + 11, ly + 11, rgb(45, 195, 60));
      d.rect(lx - 7, ly - 9, lx + 7, ly - 1, rgb(255, 210, 160));
      if (flr(t * 4) % 2 == 0) d.line(lx + 11, ly, lx + 34, ly, rgb(230, 240, 255), 4);
      auto ex = flr(CENTER - cosf(t * 2.1) * 80); auto ey = flr(CENTER - sinf(t * 2.1) * 60);
      d.ellipse(ex - 11, ey - 11, ex + 11, ey + 11, rgb(235, 60, 50));
      auto rc = flr(t * 8) % 2 == 0 ? rgb(60, 220, 255) : rgb(255, 230, 60);
      d.poly({{240, 160}, {248, 172}, {240, 184}, {232, 172}}, rc);
    
}

// 34. SMOKE-FLAG
static void draw_game_034(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(195, 160, 95));
      for (auto b : std::vector<std::array<float,4>>{{70,90,170,160},{290,90,400,160},{70,280,170,360},{290,280,400,360},{195,195,285,265}}) {
        d.rect(b[0], b[1], b[2], b[3], rgb(35, 130, 50), rgb(20, 80, 30), 3);
      }
      for (auto [fx, fy] : std::vector<std::pair<float,float>>{{180,110},{350,225},{125,225},{240,345}}) {
        d.line(fx, fy, fx, fy + 22, rgb(255,255,255), 2);
        d.poly({{fx, fy}, {fx + 16, fy + 6}, {fx, fy + 12}}, rgb(255, 230, 30));
      }
      auto ang = t * 1.5; auto cx = flr(CENTER + cosf(ang) * 140); auto cy = flr(CENTER + sinf(ang) * 140);
      for (int k = 1; k <= 3; k++) {
        auto sx = flr(CENTER + cosf(ang - k * 0.22) * 140); auto sy = flr(CENTER + sinf(ang - k * 0.22) * 140);
        d.ellipse(sx - 10, sy - 10, sx + 10, sy + 10, rgb(240, 240, 245));
      }
      d.rect(cx - 12, cy - 10, cx + 12, cy + 10, rgb(40, 120, 255));
      auto rx = flr(CENTER + cosf(ang - 1.1) * 140); auto ry = flr(CENTER + sinf(ang - 1.1) * 140);
      d.rect(rx - 12, ry - 10, rx + 12, ry + 10, rgb(240, 45, 45));
    
}

// 35. ELEV-SPY
static void draw_game_035(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(28, 34, 48));
      for (auto fy : {140, 220, 300, 380}) {
        d.rect(50, fy, 430, fy + 8, rgb(160, 165, 175));
        d.rect(95, fy - 42, 125, fy, rgb(210, 45, 45), rgb(255, 200, 120), 2);
        d.rect(355, fy - 42, 385, fy, rgb(55, 110, 210), rgb(200, 220, 255), 2);
      }
      d.rect(210, 60, 270, 420, rgb(15, 18, 26), rgb(110, 115, 125), 2);
      auto ey = flr(240 + sinf(t * 1.4) * 110);
      d.line(240, 60, 240, ey - 38, rgb(200, 200, 210), 2);
      d.rect(216, ey - 38, 264, ey + 6, rgb(220, 190, 90), rgb(255,255,255), 2);
      d.ellipse(234, ey - 32, 246, ey - 20, rgb(255, 215, 180));
      d.rect(234, ey - 20, 246, ey + 2, rgb(25, 25, 35));
    
}

// 36. MOON-BUGGY
static void draw_game_036(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(8, 6, 24));
      auto scroll = flr(t * 130); std::vector<Pt> pts = {{0, 280}};
      for (int x = 0; x <= SIZE; x += 60) pts.push_back({(float)(x), (float)( 195 + flr(sinf((x + scroll / 3) * 0.02) * 35))});
      pts.push_back({(float)(SIZE), (float)( 280)});
      d.poly(pts, rgb(45, 80, 180));
      d.rect(0, 280, SIZE, SIZE, rgb(215, 130, 75));
      auto cx = SIZE - fmod_pos(scroll, SIZE + 100);
      d.rect(cx, 280, cx + 42, 315, rgb(8, 6, 24));
      auto bx = 160; auto dist = fabsf(bx - (cx + 21)); auto jump = dist < 60 ? fmaxf(0, flr((60 - dist) * 0.9)) : 0; auto by = 266 - jump;
      d.rect(bx - 24, by - 14, bx + 24, by + 2, rgb(255, 110, 190));
      for (auto wx : {-16, 0, 16}) d.ellipse(bx + wx - 7, by, bx + wx + 7, by + 14, rgb(240, 240, 250), rgb(40, 40, 40), 2);
      auto ly = by - 20 - flr(fmodf((t * 320), (float)(180)));
      d.line(bx, ly, bx, ly + 16, rgb(255, 255, 100), 3);
      auto sx = bx + 30 + flr(fmodf((t * 360), (float)(240)));
      d.line(sx, by - 6, sx + 18, by - 6, rgb(120, 255, 255), 3);
    
}

// 37. WEB-3D
static void draw_game_037(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      auto n = 12; auto rot = t * 0.35; std::vector<Pt> op; std::vector<Pt> ip;
      for (int i = 0; i < n; i++) {
        auto a = i * (2 * 3.14159265f / n) + rot;
        op.push_back({(float)(CENTER + cosf(a) * 195), (float)( CENTER + sinf(a) * 195)});
        ip.push_back({(float)(CENTER + cosf(a) * 42), (float)( CENTER + sinf(a) * 42)});
      }
      for (int i = 0; i < n; i++) d.line(ip[i][0], ip[i][1], op[i][0], op[i][1], rgb(40, 90, 255), 2);
      d.poly(op, NONE, rgb(60, 140, 255), 2);
      d.poly(ip, NONE, rgb(40, 80, 220), 2);
      auto lane = flr(t * 3) % n; auto p1 = op[lane]; auto p2 = op[(lane + 1) % n];
      auto mx = (p1[0] + p2[0]) / 2; auto my = (p1[1] + p2[1]) / 2;
      d.poly({p1, p2, {CENTER + (mx - CENTER) * 0.85, CENTER + (my - CENTER) * 0.85}}, NONE, rgb(255, 235, 40), 3);
      auto prog = fmodf((t * 0.8), (float)(1)); auto el = (lane + 3) % n;
      auto ex = ip[el][0] + (op[el][0] - ip[el][0]) * prog; auto ey = ip[el][1] + (op[el][1] - ip[el][1]) * prog;
      d.ellipse(ex - 9, ey - 9, ex + 9, ey + 9, NONE, rgb(255, 50, 90), 2);
    
}

// 38. BURGER-DROP
static void draw_game_038(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(12, 10, 20));
      for (auto fy : {140, 215, 290, 365}) d.rect(65, fy, 415, fy + 8, rgb(60, 140, 240));
      for (auto lx : {110, 240, 360}) {
        d.line(lx, 140, lx, 365, rgb(210, 215, 230), 3);
        d.line(lx + 14, 140, lx + 14, 365, rgb(210, 215, 230), 3);
      }
      auto drop = flr((fmodf(t, 3.0f)) * 35);
      { std::vector<std::pair<float,float>> _arr = {{126, rgb(235, 175, 85)}, {201, rgb(70, 210, 80)}, {276, rgb(150, 75, 40)}, {351, rgb(235, 175, 85)}}; for (int idx = 0; idx < (int)_arr.size(); idx++) { auto [ly, col] = _arr[idx]; 
        auto yy = ly + (idx == 0 ? drop : 0);
        d.rect(145, yy, 225, yy + 14, col, rgb(255,255,255), 1);
        d.rect(265, ly, 345, ly + 14, col, rgb(255,255,255), 1);
       } }
      auto cx = flr(185 + sinf(t * 2.5) * 45);
      d.rect(cx - 8, 112, cx + 8, 140, rgb(255,255,255));
      auto sx = flr(305 + cosf(t * 2.2) * 45);
      d.rect(sx - 6, 264, sx + 6, 290, rgb(230, 80, 70));
    
}

// 39. MUSH-BUG
static void draw_game_039(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      for (int i = 0; i < 26; i++) {
        auto mx = 60 + (fmodf((i * 67), (float)(360))); auto my = 85 + (fmodf((i * 53), (float)(260)));
        d.ellipse(mx - 8, my - 8, mx + 8, my + 2, rgb(255, 110, 50));
        d.rect(mx - 4, my, mx + 4, my + 8, rgb(110, 240, 120));
      }
      for (int seg = 0; seg < 10; seg++) {
        auto tt = t * 2.4 - seg * 0.16;
        auto cx = flr(CENTER + sinf(tt * 2.2) * 140); auto cy = flr(80 + fmod_pos(tt * 28, 280));
        d.ellipse(cx - 10, cy - 10, cx + 10, cy + 10, seg == 0 ? rgb(255, 230, 60) : rgb(70, 245, 95), rgb(255, 50, 80), 2);
      }
      auto px = flr(CENTER + sinf(t * 2.8) * 110);
      d.poly({{px, 380}, {px - 12, 402}, {px + 12, 402}}, rgb(235, 235, 255));
      auto ly = 375 - flr(fmodf((t * 420), (float)(300)));
      d.line(px, ly, px, ly + 14, rgb(255, 80, 160), 3);
    
}

// 40. BELL-WING
static void draw_game_040(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(75, 160, 250));
      auto scroll = flr(t * 75);
      for (int i = 0; i < 8; i++) {
        auto cy = fmod_pos(i * 80 + scroll, SIZE + 80) - 40; auto cx = 70 + fmodf((i * 107), (float)(340));
        d.ellipse(cx - 38, cy - 18, cx + 38, cy + 18, rgb(245, 250, 255));
      }
      auto bc = std::vector<int32_t>{rgb(255, 225, 40), rgb(70, 160, 255), rgb(245, 245, 255), rgb(80, 235, 95)}[flr(t * 2) % 4];
      auto by = 120 + flr(sinf(t * 3.5) * 30);
      d.ellipse(290, by - 14, 322, by + 14, bc, rgb(60, 50, 20), 2);
      auto sx = flr(CENTER + sinf(t * 2) * 95); auto sy = 345;
      d.ellipse(sx - 18, sy - 18, sx + 18, sy + 18, rgb(65, 130, 245), rgb(255,255,255), 2);
      d.ellipse(sx - 28, sy - 6, sx - 16, sy + 8, rgb(255, 230, 60));
      d.ellipse(sx + 16, sy - 6, sx + 28, sy + 8, rgb(255, 230, 60));
      d.ellipse(sx - 7, sy - 10, sx + 7, sy + 4, rgb(255, 190, 220));
    
}

// 41. DOJO-KICK
static void draw_game_041(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, 275, rgb(225, 110, 55));
      d.rect(0, 275, SIZE, SIZE, rgb(155, 115, 75));
      d.poly({{180, 275}, {240, 175}, {300, 275}}, rgb(55, 35, 50));
      auto kick = flr(t * 3) % 2 == 0;
      d.ellipse(150, 235, 170, 255, rgb(255, 220, 185));
      d.rect(146, 255, 174, 305, rgb(245, 245, 245));
      d.line(160, 305, 150, 345, rgb(245, 245, 245), 7);
      if (kick) d.line(170, 290, 228, 265, rgb(245, 245, 245), 7); else d.line(166, 305, 182, 345, rgb(245, 245, 245), 7);
      d.ellipse(290, 235, 310, 255, rgb(255, 210, 175));
      d.rect(286, 255, 314, 305, rgb(35, 35, 45));
      d.line(300, 305, 312, 345, rgb(35, 35, 45), 7);
      if (!kick) d.line(290, 290, 232, 265, rgb(35, 35, 45), 7); else d.line(294, 305, 278, 345, rgb(35, 35, 45), 7);
    
}

// 42. CHOP-RESCUE
static void draw_game_042(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, 335, rgb(15, 25, 65));
      d.rect(0, 335, SIZE, SIZE, rgb(155, 125, 70));
      d.rect(65, 290, 130, 335, rgb(185, 185, 195), rgb(90, 90, 100), 2);
      auto hx = flr(CENTER + sinf(t * 1.4) * 110); auto hy = flr(205 + sinf(t * 2.5) * 55);
      auto rot = flr(t * 20) % 2 == 0 ? 34 : 14;
      d.line(hx - rot, hy - 16, hx + rot, hy - 16, rgb(235, 240, 255), 3);
      d.ellipse(hx - 20, hy - 10, hx + 20, hy + 10, rgb(70, 220, 110));
      d.line(hx - 20, hy, hx - 42, hy - 4, rgb(70, 220, 110), 4);
      for (int i = 0; i < 4; i++) {
        auto px = 190 + i * 45 + flr(sinf(t * 4 + i) * 12);
        d.line(px, 322, px, 335, rgb(255,255,255), 3);
        d.point(px, 319, rgb(255, 220, 180));
      }
    
}

// 43. STAR-3D
static void draw_game_043(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      for (auto [cx, cy] : std::vector<std::pair<float,float>>{{40, 40}, {440, 40}, {40, 440}, {440, 440}}) d.line(cx, cy, CENTER, CENTER, rgb(255, 225, 60), 2);
      for (int i = 0; i < 4; i++) {
        auto p = powf(fmodf((t * 0.9 + i * 0.25), (float)(1)), 2); auto r = flr(20 + p * 205);
        d.rect(CENTER - r, CENTER - r, CENTER + r, CENTER + r, NONE, rgb(255, 180, 40), 2);
      }
      auto tx = flr(CENTER + sinf(t * 2.2) * 85); auto ty = flr(CENTER + cosf(t * 1.7) * 55);
      d.line(tx - 20, ty - 18, tx - 20, ty + 18, rgb(80, 255, 120), 2);
      d.line(tx + 20, ty - 18, tx + 20, ty + 18, rgb(80, 255, 120), 2);
      d.line(tx - 20, ty, tx + 20, ty, rgb(80, 255, 120), 2);
      d.ellipse(tx - 7, ty - 7, tx + 7, ty + 7, NONE, rgb(80, 255, 120), 2);
      if (flr(t * 6) % 2 == 0) {
        for (auto [sx, sy] : std::vector<std::pair<float,float>>{{40, 380}, {440, 380}}) d.line(sx, sy, tx, ty, rgb(255, 60, 60), 2);
      }
    
}

// 44. BEACH-CAR
static void draw_game_044(PilDraw &d, float t) {

      auto h = 215;
      d.rect(0, 0, SIZE, h, rgb(95, 200, 255));
      d.rect(0, h, SIZE, SIZE, rgb(235, 210, 145));
      auto curve = sinf(t * 0.9) * 140;
      for (int y = h; y < SIZE; y += 4) {
        auto p = (y - h) / (SIZE - h); auto rw = flr(20 + powf(p, 1.4) * 215);
        auto cx = flr(CENTER + curve * powf(1 - p, 2));
        auto st = flr(t * 14 + 8 / (p + 0.08)) % 2 == 0;
        d.rect(cx - rw - 8, y, cx + rw + 8, y + 4, st ? rgb(255,255,255) : rgb(235, 60, 60));
        d.rect(cx - rw, y, cx + rw, y + 4, st ? rgb(110, 110, 120) : rgb(95, 95, 105));
      }
      auto p = fmodf((t * 0.9), (float)(1)); auto py = flr(h + powf(p, 1.6) * 180); auto px = flr(CENTER + 35 + powf(p, 1.4) * 180); auto s = flr(10 + p * 38);
      d.line(px, py, px, py - s * 2, rgb(135, 85, 45), fmaxf(2, flr(s / 5)));
      d.ellipse(px - s, py - s * 2 - flr(s / 2), px + s, py - s * 2 + flr(s / 2), rgb(40, 175, 65));
      auto mx = CENTER + flr(sinf(t * 1.8) * 30);
      d.rect(mx - 34, 365, mx + 34, 392, rgb(235, 30, 40));
      d.rect(mx - 22, 352, mx + 22, 368, rgb(190, 235, 255));
    
}

// 45. SLIME-POP
static void draw_game_045(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(22, 16, 48));
      auto ox = 138; auto oy = 72; auto cell = 34;
      d.rect(ox - 4, oy - 4, ox + 6 * cell + 4, oy + 10 * cell + 4, rgb(10, 10, 24), rgb(170, 180, 220), 4);
      int32_t pc[] = {rgb(245, 55, 65), rgb(60, 220, 90), rgb(65, 145, 255), rgb(255, 225, 45)};
      auto flash = (fmodf(t, 4.0f)) > 3.2;
      for (int r = 6; r < 10; r++) {
        for (int c = 0; c < 6; c++) {
          auto col = pc[(r + c * 2) % 4];
          if (flash && r == 9 && c < 4) col = rgb(255,255,255);
          auto x = ox + c * cell + 17; auto y = oy + r * cell + 17;
          d.ellipse(x - 14, y - 14, x + 14, y + 14, col);
          d.ellipse(x - 6, y - 6, x - 2, y - 2, rgb(255,255,255));
          d.ellipse(x + 2, y - 6, x + 6, y - 2, rgb(255,255,255));
        }
      }
      auto dy = oy + flr(((fmodf(t, 1.5f)) / 1.5) * 180); auto dx = ox + (2 + flr(t / 1.5) % 3) * cell + 17;
      d.ellipse(dx - 14, dy - 14, dx + 14, dy + 14, pc[flr(t) % 4]);
      d.ellipse(dx - 14, dy + 18, dx + 14, dy + 46, pc[(flr(t) + 1) % 4]);
    
}

// 46. ICE-PUSH
static void draw_game_046(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0, 0, 12));
      auto ox = 72; auto oy = 72; auto cell = 42;
      for (int r = 0; r < 8; r++) {
        for (int c = 0; c < 8; c++) {
          if (fmodf((r + c * 3), (float)(4)) == 0) {
            auto x0 = ox + c * cell; auto y0 = oy + r * cell;
            auto dia = r == 3 && (c == 2 || c == 4 || c == 6);
            d.rect(x0 + 2, y0 + 2, x0 + cell - 2, y0 + cell - 2, dia ? rgb(255, 235, 80) : rgb(90, 195, 255), rgb(220, 245, 255), 2);
          }
        }
      }
      auto px = flr(CENTER + sinf(t * 2) * 115); auto py = 240;
      d.ellipse(px - 14, py - 14, px + 14, py + 14, rgb(240, 50, 50));
      d.ellipse(px - 8, py - 4, px + 8, py + 12, rgb(255,255,255));
      d.poly({{px + 10, py - 4}, {px + 20, py}, {px + 10, py + 4}}, rgb(255, 210, 40));
    
}

// 47. LANCE-BIRD
static void draw_game_047(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      d.rect(0, 395, SIZE, SIZE, rgb(235, 75, 20));
      for (auto [x0, y0, x1] : std::vector<std::tuple<float,float,float>>{{65, 200, 195}, {275, 175, 415}, {145, 305, 335}}) d.rect(x0, y0, x1, y0 + 12, rgb(185, 130, 65), rgb(245, 210, 120), 2);
      { std::vector<int32_t> _arr = {rgb(255, 225, 60), rgb(240, 65, 85)}; for (int idx = 0; idx < (int)_arr.size(); idx++) { auto col = _arr[idx]; 
        auto ang = t * (1.8 + idx * 0.4) + idx * 2.5;
        auto jx = flr(CENTER + sinf(ang) * 135); auto jy = flr(215 + cosf(ang * 1.5) * 75);
        d.ellipse(jx - 14, jy - 8, jx + 14, jy + 10, col);
        d.line(jx + 10, jy - 6, jx + 32, jy - 6, rgb(240, 245, 255), 3);
       } }
    
}

// 48. JUNGLE-VINE
static void draw_game_048(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, 145, rgb(45, 120, 45));
      d.rect(0, 145, SIZE, 305, rgb(95, 175, 75));
      d.rect(0, 305, SIZE, 365, rgb(215, 185, 70));
      d.rect(0, 365, SIZE, SIZE, rgb(90, 55, 25));
      for (auto tx : {85, 240, 395}) d.rect(tx - 12, 130, tx + 12, 305, rgb(115, 65, 30));
      d.ellipse(155, 315, 325, 355, rgb(35, 90, 185));
      for (auto wx : {190, 240, 290}) d.rect(wx - 12, 325, wx + 12, 337, rgb(40, 145, 50));
      auto ang = sinf(t * 2.4) * 0.85; auto vx = flr(CENTER + sinf(ang) * 155); auto vy = flr(120 + cosf(ang) * 155);
      d.line(CENTER, 120, vx, vy, rgb(175, 225, 110), 4);
      d.rect(vx - 7, vy - 12, vx + 7, vy + 14, rgb(60, 180, 60));
      d.ellipse(vx - 6, vy - 24, vx + 6, vy - 12, rgb(240, 190, 145));
    
}

// 49. DEF-PLANET
static void draw_game_049(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      d.rect(115, 92, 365, 132, NONE, rgb(90, 140, 255), 2);
      d.rect(225, 92, 255, 132, NONE, rgb(255,255,255), 1);
      auto scroll = flr(t * 220); std::vector<Pt> pts;
      for (int x = 0; x <= SIZE; x += 30) pts.push_back({(float)(x), (float)( 355 - flr(fabsf(sinf((x + scroll) * 0.02)) * 55))});
      d.polyline(pts, rgb(215, 140, 50), 2);
      auto sy = flr(240 + sinf(t * 3) * 55);
      d.poly({{145, sy}, {115, sy - 9}, {115, sy + 9}}, rgb(235, 240, 255));
      auto lc = std::vector<int32_t>{rgb(255, 70, 70), rgb(255, 240, 70), rgb(70, 255, 240), rgb(240, 70, 255)}[flr(t * 16) % 4];
      d.line(150, sy, 420, sy, lc, 3);
    
}

// 50. BRICK-OUT
static void draw_game_050(PilDraw &d, float t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      { std::vector<std::pair<float,float>> _arr = {{115, rgb(235, 50, 50)}, {135, rgb(245, 145, 35)}, {155, rgb(245, 230, 45)},
       {175, rgb(60, 215, 85)}, {195, rgb(60, 145, 245)}}; for (int idx = 0; idx < (int)_arr.size(); idx++) { auto [ry, col] = _arr[idx]; 
        for (int c = 0; c < 10; c++) {
          if ((idx + c + flr(t * 2)) % 11 == 0) continue;
          auto x0 = 60 + c * 36;
          d.rect(x0, ry, x0 + 32, ry + 14, col);
        }
       } }
      auto bx = 75 + flr(fabsf((fmodf((t * 270), (float)(660))) - 330)); auto by = 215 + flr(fabsf((fmodf((t * 310), (float)(350))) - 175));
      d.rect(bx - 5, by - 5, bx + 5, by + 5, rgb(255,255,255));
      auto px = fmaxf(95, fminf(385, bx));
      d.rect(px - 34, 392, px + 34, 404, rgb(60, 145, 245));
    
}

