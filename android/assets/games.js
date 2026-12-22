'use strict';
const SIZE=480,CENTER=240,RADIUS=238,NONE=null;
const {floor:flr,sin:sinf,cos:cosf,abs:fabsf,tan:tanf,pow:powf,min:fminf,max:fmaxf}=Math;
const fmodf=(a,b)=>a%b,fmod_pos=(a,b)=>(a%b+b)%b,rgb=(r,g,b)=>'rgb('+Math.round(r)+','+Math.round(g)+','+Math.round(b)+')';

// 1. SPACE-DUEL
function game001(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0, 8, 6));
      let glow = rgb(170, 255, 220); let dim = rgb(50, 140, 110);
      for (let i = 0; i < 24; i++) {
        if ((flr(t * 6) + i) % 5 != 0) d.point((i * 97 + 31) % SIZE, (i * 67 + 43) % SIZE, dim);
      }
      let sr = 16 + flr(sinf(t * 8) * 3);
      for (let k = 0; k < 8; k++) {
        let a = k * (3.14159265 / 4) + t * 0.7;
        d.line(CENTER - cosf(a) * sr, CENTER - sinf(a) * sr, CENTER + cosf(a) * sr, CENTER + sinf(a) * sr, glow, 2);
      }
      let a1 = t * 0.85; let x1 = CENTER + cosf(a1) * 145; let y1 = CENTER + sinf(a1) * 145; let ang1 = a1 + 3.14159265 / 2;
      d.poly([
        [x1 + cosf(ang1) * 18, y1 + sinf(ang1) * 18],
        [x1 + cosf(ang1 + 2.6) * 12, y1 + sinf(ang1 + 2.6) * 12],
        [x1 + cosf(ang1 - 2.6) * 12, y1 + sinf(ang1 - 2.6) * 12],
      ], NONE, glow, 2);
      let a2 = t * 0.85 + 3.14159265 + 0.35; let x2 = CENTER + cosf(a2) * 155; let y2 = CENTER + sinf(a2) * 155; let ang2 = a2 + 3.14159265 / 2;
      d.poly([
        [x2 + cosf(ang2) * 16, y2 + sinf(ang2) * 16],
        [x2 + cosf(ang2 + 2.2) * 16, y2 + sinf(ang2 + 2.2) * 16],
        [x2 + cosf(ang2 - 2.2) * 16, y2 + sinf(ang2 - 2.2) * 16],
      ], NONE, rgb(255, 255, 180), 2);
      for (let k = 0; k < 3; k++) {
        let p = fmodf((t * 1.4 + k * 0.33), (1));
        let tx = x1 + (x2 - x1) * p; let ty = y1 + (y2 - y1) * p;
        d.ellipse(tx - 3, ty - 3, tx + 3, ty + 3, glow);
      }

}

// 2. FALL-BLOCK
function game002(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(12, 12, 26));
      let cell = 22, cols = 10, rows = 16, ox = CENTER - (cols * cell) / 2, oy = 62;
      d.rect(ox - 4, oy - 4, ox + cols * cell + 4, oy + rows * cell + 4, rgb(0,0,0), rgb(140, 150, 190), 4);
      let cols7 = [rgb(0,240,240), rgb(240,240,0), rgb(180,50,240), rgb(60,230,80), rgb(240,50,60), rgb(50,100,250), rgb(245,150,40)];
      let shapes = [
        [[0,0],[1,0],[2,0],[3,0]], [[0,0],[1,0],[0,1],[1,1]],
        [[1,0],[0,1],[1,1],[2,1]], [[1,0],[2,0],[0,1],[1,1]],
        [[0,0],[1,0],[1,1],[2,1]], [[0,0],[0,1],[1,1],[2,1]],
        [[2,0],[0,1],[1,1],[2,1]]
      ];
      let cyc = fmodf(t, 12.0); let clearing = cyc > 10.2; let filled = fminf(6.0, (flr(cyc / 1.7) + 2));
      for (let r = rows - filled; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          if (r < rows - 2 && (r * 7 + c * 3) % 5 == 0) continue;
          let col = cols7[(r + c * 2) % 7];
          if (clearing && r >= rows - 2) col = (flr(t * 16) % 2 == 0) ? rgb(255,255,255) : rgb(40, 40, 40);
          let x0 = ox + c * cell + 1, y0 = oy + r * cell + 1;
          d.rect(x0, y0, x0 + cell - 2, y0 + cell - 2, col);
        }
      }
      let pi = flr(t / 1.6) % 7;
      let dr = flr((fmodf(t, 1.6) / 1.6) * (rows - filled - 1));
      let tc = 2 + (pi * 3) % 5;
      for (let k = 0; k < 4; k++) {
        let x0 = ox + (tc + shapes[pi][k][0]) * cell + 1, y0 = oy + (dr + shapes[pi][k][1]) * cell + 1;
        d.rect(x0, y0, x0 + cell - 2, y0 + cell - 2, cols7[pi]);
      }

}

// 3. TINY-HOUSE
function game003(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(25, 35, 65));
      d.poly([[80, 145], [240, 65], [400, 145]], rgb(140, 65, 50));
      d.rect(95, 145, 385, 395, rgb(215, 195, 155), rgb(90, 55, 35), 5);
      for(let fy of [225, 310]) d.rect(95, fy, 385, fy + 8, rgb(115, 70, 40));
      for (let s = 0; s < 7; s++) {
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
      d.rect(250, 365, 276, 384, [rgb(120,210,255), rgb(255,180,120), rgb(140,255,160)][flr(t * 4) % 3]);
      let py = [392, 309, 224][flr(t / 4) % 3];
      let px = flr(165 + sinf(t * 1.4) * 95);
      d.ellipse(px - 6, py - 34, px + 6, py - 22, rgb(255, 210, 175));
      d.rect(px - 6, py - 22, px + 6, py - 8, rgb(50, 110, 230));
      let sdx = flr(t * 6) % 2 == 0 ? 4 : -4;
      d.line(px, py - 8, px + sdx, py, rgb(40, 40, 60), 3);
      d.line(px, py - 8, px - sdx, py, rgb(40, 40, 60), 3);
      let dx = flr(205 + cosf(t * 2.2) * 80); let dy = 386;
      d.rect(dx - 8, dy - 6, dx + 8, dy + 2, rgb(195, 120, 55));
      d.rect(dx + 6, dy - 10, dx + 13, dy - 3, rgb(195, 120, 55));
      d.line(dx - 6, dy + 2, dx - 6, dy + 6, rgb(150, 85, 35), 2);
      d.line(dx + 6, dy + 2, dx + 6, dy + 6, rgb(150, 85, 35), 2);

}

// 4. SKY-ZAPPER
function game004(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(45, 125, 55));
      let scroll = flr(t * 70);
      for (let y = -20; y < SIZE + 20; y += 16) {
        let wy = y + fmod_pos(scroll, 16);
        let wx = flr(240 + sinf((y - scroll) * 0.015) * 90);
        d.rect(wx - 45, wy, wx + 45, wy + 18, rgb(40, 105, 210));
      }
      for (let i = 0; i < 14; i++) {
        let fy = fmod_pos(i * 55 + scroll, SIZE + 80) - 40;
        let fx = (i * 97) % (SIZE - 60) + 30;
        d.ellipse(fx - 26, fy - 18, fx + 26, fy + 18, rgb(22, 85, 35));
      }
      for (let i = 0; i < 4; i++) {
        let gy = fmod_pos(i * 150 + scroll, SIZE + 120) - 60;
        let gx = 120 + fmodf((i * 73), (240));
        d.rect(gx - 12, gy - 12, gx + 12, gy + 12, rgb(160, 165, 175), rgb(70, 70, 80), 2);
        d.ellipse(gx - 4, gy - 4, gx + 4, gy + 4, rgb(255, 60, 60));
      }
      let by = fmod_pos(flr(t * 140), SIZE + 60) - 30;
      let bx = flr(t / 3) % 2 == 0 ? 160 : 320;
      let bh = fmaxf(2, flr(fabsf(sinf(t * 12)) * 14));
      d.rect(bx - 16, by - bh, bx + 16, by + bh, rgb(220, 230, 245));
      let sx = flr(CENTER + sinf(t * 1.9) * 110); let sy = 355;
      d.rect(sx - 12, sy - 115, sx + 12, sy - 91, NONE, rgb(255, 80, 80), 2);
      for (let k = 0; k < 3; k++) {
        let zy = sy - 20 - flr(fmodf((t * 420 + k * 110), (320)));
        d.rect(sx - 6, zy, sx - 3, zy + 14, rgb(255, 255, 180));
        d.rect(sx + 3, zy, sx + 6, zy + 14, rgb(255, 255, 180));
      }
      d.poly([[sx, sy - 18], [sx - 18, sy + 14], [sx, sy + 6], [sx + 18, sy + 14]], rgb(235, 240, 250));
      d.rect(sx - 3, sy - 6, sx + 3, sy + 6, rgb(230, 50, 50));

}

// 5. BRO-JUMP
function game005(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(92, 148, 252));
      let scroll = flr(t * 120);
      for (let i = 0; i < 4; i++) {
        let cx = fmod_pos(i * 150 - flr(scroll / 2), SIZE + 120) - 60;
        let cy = 90 + (i % 2) * 45;
        d.ellipse(cx - 28, cy - 14, cx + 28, cy + 14, rgb(255,255,255));
        d.ellipse(cx - 14, cy - 22, cx + 14, cy + 6, rgb(255,255,255));
      }
      let gy = 355;
      d.rect(0, gy, SIZE, SIZE, rgb(200, 76, 12));
      for (let gx = -fmod_pos(scroll, 32); gx < SIZE + 32; gx += 32) {
        d.rect(gx, gy, gx + 30, gy + 28, NONE, rgb(90, 30, 0), 2);
        d.rect(gx - 16, gy + 28, gx + 14, gy + 56, NONE, rgb(90, 30, 0), 2);
      }
      for (let i = 0; i < 3; i++) {
        let bx = fmod_pos(i * 220 - scroll, SIZE + 160) - 80;
        d.rect(bx, 235, bx + 28, 263, rgb(200, 76, 12), rgb(0,0,0), 2);
        let qc = flr(t * 6) % 2 == 0 ? rgb(252, 188, 60) : rgb(228, 140, 20);
        d.rect(bx + 28, 235, bx + 56, 263, qc, rgb(0,0,0), 2);
        d.rect(bx + 56, 235, bx + 84, 263, rgb(200, 76, 12), rgb(0,0,0), 2);
        d.ellipse(bx + 36, 200, bx + 48, 218, rgb(255, 220, 40), rgb(180, 120, 0), 2);
      }
      let px = fmod_pos(320 - scroll, SIZE + 140) - 70;
      d.rect(px, gy - 54, px + 48, gy, rgb(0, 168, 0), rgb(0, 60, 0), 2);
      d.rect(px - 4, gy - 68, px + 52, gy - 50, rgb(0, 200, 0), rgb(0, 60, 0), 2);
      let mx = 155; let jump = fabsf(sinf(t * 2.6)); let my = gy - flr(fmaxf(0, jump - 0.35) * 145);
      d.rect(mx - 10, my - 36, mx + 12, my - 28, rgb(228, 30, 30));
      d.rect(mx - 8, my - 28, mx + 8, my - 18, rgb(255, 204, 150));
      d.rect(mx - 10, my - 18, mx + 10, my - 6, rgb(30, 80, 220));
      d.rect(mx - 10, my - 6, mx - 2, my, rgb(110, 60, 20));
      d.rect(mx + 2, my - 6, mx + 10, my, rgb(110, 60, 20));
      let ex = fmod_pos(500 - flr(t * 155), SIZE + 80) - 40;
      d.ellipse(ex - 12, gy - 24, ex + 12, gy - 4, rgb(165, 75, 25));
      d.rect(ex - 8, gy - 8, ex + 8, gy, rgb(245, 210, 170));

}

// 6. GOLD-RUN
function game006(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      for(let ly of [150, 235, 320, 405]) {
        for (let bx = 40; bx < SIZE - 40; bx += 24) d.rect(bx, ly, bx + 22, ly + 14, rgb(200, 65, 35), rgb(240, 180, 140), 1);
      }
      for(let [lx, y0, y1] of [[125,150,235],[320,150,235],[210,235,320],[355,235,320],[140,320,405]]) {
        d.line(lx, y0, lx, y1, rgb(230, 230, 240), 2);
        d.line(lx + 18, y0, lx + 18, y1, rgb(230, 230, 240), 2);
        for (let ry = y0 + 6; ry < y1; ry += 10) d.line(lx, ry, lx + 18, ry, rgb(230, 230, 240), 2);
      }
      d.line(150, 185, 315, 185, rgb(120, 220, 255), 2);
      let gc = flr(t * 5) % 2 == 0 ? rgb(255, 225, 40) : rgb(240, 175, 20);
      for(let [gx, gy] of [[175,138],[280,223],[300,308],[220,393]]) {
        d.poly([[gx - 9, gy + 12], [gx + 9, gy + 12], [gx + 5, gy], [gx - 5, gy]], gc);
      }
      let rx = flr(240 + sinf(t * 1.6) * 120); let ry = 235;
      d.ellipse(rx - 5, ry - 26, rx + 5, ry - 16, rgb(255,255,255));
      d.line(rx, ry - 16, rx, ry - 4, rgb(255,255,255), 3);
      d.line(rx, ry - 4, rx - 6, ry, rgb(255,255,255), 2);
      d.line(rx, ry - 4, rx + 6, ry, rgb(255,255,255), 2);
      let ex = flr(240 + sinf(t * 1.6 - 0.65) * 120);
      d.ellipse(ex - 5, ry - 26, ex + 5, ry - 16, rgb(255, 80, 160));
      d.line(ex, ry - 16, ex, ry - 4, rgb(255, 80, 160), 3);
      d.line(ex, ry - 4, ex - 6, ry, rgb(255, 80, 160), 2);
      d.line(ex, ry - 4, ex + 6, ry, rgb(255, 80, 160), 2);

}

// 7. PIN-MAKER
function game007(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(18, 10, 34));
      d.line(95, 340, 175, 395, rgb(80, 220, 255), 5);
      d.line(385, 340, 305, 395, rgb(80, 220, 255), 5);
      d.arc(60, 50, 420, 380, 180, 360, rgb(255, 90, 180), 5);
      { let  _arr = [[175, 175], [305, 175], [240, 250]]; for (let idx = 0; idx < _arr.length; idx++) { let [bx, by] = _arr[idx]; 
        let hit = flr(t * 5) % 3 == idx;
        let r = hit ? 28 : 24;
        d.ellipse(bx - r, by - r, bx + r, by + r, hit ? rgb(255, 240, 80) : rgb(230, 50, 150), rgb(255,255,255), 3);
       } }
      let lu = flr(t * 4) % 2 == 0 ? -18 : 14;
      let ru = flr(t * 4 + 1) % 2 == 0 ? -18 : 14;
      d.line(175, 395, 225, 395 + lu, rgb(255, 200, 40), 9);
      d.line(305, 395, 255, 395 + ru, rgb(255, 200, 40), 9);
      let bx = 100 + flr(fabsf((fmodf((t * 280), (560))) - 280));
      let by = 110 + flr(fabsf((fmodf((t * 340), (540))) - 270));
      d.ellipse(bx - 9, by - 9, bx + 9, by + 9, rgb(235, 240, 255), rgb(120, 130, 150), 2);

}

// 8. DOT-BITE
function game008(d,t) {
  t=fmod_pos(t,8);
  let tau=6.28318530718, a=t*tau/8-0.16;
  let bg=rgb(6,7,27),wall=rgb(56,73,196),mint=rgb(70,250,202);
  function disk(x,y,r,col){
    d.ellipse(x-r,y-r,x+r,y+r,col);
  };
  d.rect(0,0,480,480,bg);
  for(let i=0;i<4;i++){
    for(let j=0;j<3;j++){
      let r=j==0?205:(j==1?129:68);
      let b=90*i+(j==1?45:0);
      if(b+84>360){
        d.arc(242-r,242-r,238+r,238+r,b+6,360,wall,5);
        d.arc(242-r,242-r,238+r,238+r,0,b+84-360,wall,5);
      }else d.arc(242-r,242-r,238+r,238+r,b+6,b+84,wall,5);
      for(let k=0;k<2;k++){
        let e=(b+6+k*78)*tau/360;
        disk(240+(r-2)*cosf(e),240+(r-2)*sinf(e),2,rgb(105,132,255));
      }
    }
    let q=i*tau/4, x=240+98*cosf(q), y=240+98*sinf(q);
    for(let s=-1;s<=1;s+=2)
      d.line(x,y,240+100*cosf(q+s*0.23),240+100*sinf(q+s*0.23),wall,5);
    d.line(x,y,240+69*cosf(q),240+69*sinf(q),wall,5);
  }
  for(let j=0;j<32;j++){
    let b=j*tau/32, age=fmod_pos(a+0.107-b,tau);
    if(age>1.65) disk(240+166*cosf(b),240+166*sinf(b),fminf(4,1+(age-1.65)*17),rgb(255,230,172));
  }
  let pts=[];
  
  for(let k=0;k<2;k++){
    let b=a-0.62-0.37*k+0.055*sinf(t*tau/2+k), x=240+166*cosf(b), y=240+166*sinf(b);
    pts.length=0;
    for(let h=0;h<16;h++){
      let e=h*tau/16+t*tau/2, r=h%2?19:12;
      pts.push([x+r*cosf(e),y+r*sinf(e)]);
    }
    d.poly(pts,k?rgb(255,152,74):rgb(255,84,126));
    disk(x,y,6,bg);
  }
  let c=cosf(a), s=sinf(a), x=240+166*c, y=240+166*s;
  function block(l,u,r,v,col){
    pts.length=0;
    for(let i=0;i<4;i++){
      let f=(i==1||i==2)?r:l, g=i<2?u:v;
      pts.push([x-s*f+c*g,y+c*f+s*g]);
    }
    d.poly(pts,col);
  };
  let gap=flr(6*(1+cosf(32*(a+0.107)))+0.5);
  block(-18,-18,17,17,mint);
  if(gap>0) block(-4,-2,18,-2+gap,bg);
  block(6,-2,12,2,rgb(255,251,230));
  block(-7,-14,0,-7,bg);
  block(-26,-13,-18,-7,mint);
  block(-26,7,-18,13,mint);
}

// 9. UFO-INV
function game009(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(4, 4, 16));
      let ux = flr(fmodf((t * 90), ((SIZE + 140)))) - 70;
      d.ellipse(ux - 20, 62, ux + 20, 78, rgb(255, 40, 60));
      let ox = sinf(t * 1.4) * 55; let oy = flr((fmodf(t, 12.0)) * 6);
      let cols = [rgb(255, 80, 120), rgb(80, 255, 140), rgb(80, 200, 255), rgb(255, 220, 80)];
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 7; c++) {
          let x = flr(95 + c * 48 + ox); let y = flr(100 + r * 34 + oy);
          d.rect(x - 10, y - 6, x + 10, y + 6, cols[r]);
          d.rect(x - 6, y - 10, x + 6, y - 6, cols[r]);
          let leg = flr(t * 4) % 2 == 0 ? 4 : -2;
          d.rect(x - 10, y + 6, x - 6, y + 10 + flr(leg / 2), cols[r]);
          d.rect(x + 6, y + 6, x + 10, y + 10 + flr(leg / 2), cols[r]);
        }
      }
      for(let tx of [125, 240, 355]) d.rect(tx - 22, 340, tx + 22, 358, rgb(70, 240, 90));
      let sx = flr(CENTER + sinf(t * 2.1) * 120);
      d.rect(sx - 16, 390, sx + 16, 404, rgb(80, 255, 100));
      d.rect(sx - 4, 380, sx + 4, 390, rgb(80, 255, 100));
      let ly = 380 - flr(fmodf((t * 340), (320)));
      d.rect(sx - 2, ly, sx + 2, ly + 16, rgb(255, 255, 140));

}

// 10. ROCK-VEC
function game010(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      let white = rgb(235, 245, 255);
      let rocks = [
        [110, 130, 34, 40, 22, 0.8], [340, 120, 28, -32, 30, -1.1],
        [140, 340, 40, 26, -24, 0.6], [360, 320, 24, -45, -18, 1.4], [260, 90, 20, 18, 38, -0.9]
      ];
      for (let ri = 0; ri < 5; ri++) {
        let bx = rocks[ri][0], by = rocks[ri][1], rad = rocks[ri][2], vx = rocks[ri][3], vy = rocks[ri][4], rs = rocks[ri][5];
        let cx = fmod_pos(bx + t * vx, SIZE), cy = fmod_pos(by + t * vy, SIZE);
        let pts=[];
        for (let k = 0; k < 8; k++) {
          let a = k * (2 * 3.14159265 / 8) + t * rs, rv = rad * (0.78 + 0.28 * ((k * 3) % 3) / 2.0);
          pts.push([cx + cosf(a) * rv, cy + sinf(a) * rv]);
        }
        d.poly(pts, NONE, white, 2);
      }
      let ang = t * 1.3;
      d.poly([
        [CENTER + cosf(ang) * 20, CENTER + sinf(ang) * 20],
        [CENTER + cosf(ang + 2.4) * 16, CENTER + sinf(ang + 2.4) * 16],
        [CENTER + cosf(ang - 2.4) * 16, CENTER + sinf(ang - 2.4) * 16],
      ], NONE, white, 2);
      for (let k = 0; k < 2; k++) {
        let dist = 24 + fmodf(t * 280 + k * 140, 210.0);
        let lx = CENTER + cosf(ang) * dist, ly = CENTER + sinf(ang) * dist;
        d.ellipse(lx - 2, ly - 2, lx + 2, ly + 2, white);
      }

}

// 11. HERO-WALK
function game011(d,t) {

      let tile = 32; let sx = flr(t * 48); let sy = flr(t * 24);
      for (let gy = -1; gy <= SIZE / tile + 1; gy++) {
        for (let gx = -1; gx <= SIZE / tile + 1; gx++) {
          let wx = gx + flr(sx / tile); let wy = gy + flr(sy / tile);
          let px = gx * tile - fmod_pos(sx, tile); let py = gy * tile - fmod_pos(sy, tile);
          let h = fmod_pos(wx * 37 + wy * 17, 19);
          if (h < 3) {
            d.rect(px, py, px + tile, py + tile, rgb(30, 80, 210));
            let wv = flr(t * 3) % 2 == 0 ? 4 : 0;
            d.line(px + 4 + wv, py + 12, px + 14 + wv, py + 12, rgb(150, 210, 255), 2);
          } else if (h < 7) {
            d.rect(px, py, px + tile, py + tile, rgb(40, 155, 50));
            d.ellipse(px + 4, py + 4, px + 28, py + 24, rgb(15, 95, 25));
            d.rect(px + 13, py + 22, px + 19, py + 30, rgb(110, 65, 30));
          } else if (h == 10) {
            d.rect(px, py, px + tile, py + tile, rgb(55, 170, 60));
            d.poly([[px + 16, py + 4], [px + 2, py + 28], [px + 30, py + 28]], rgb(155, 115, 70));
          } else {
            d.rect(px, py, px + tile, py + tile, rgb(65, 185, 65));
            d.point(px + 10, py + 10, rgb(35, 130, 35));
          }
        }
      }
      let bob = flr(t * 6) % 2 == 0 ? -3 : 0;
      d.rect(CENTER - 10, CENTER - 16 + bob, CENTER + 10, CENTER - 4 + bob, rgb(40, 120, 255));
      d.rect(CENTER - 8, CENTER - 4 + bob, CENTER + 8, CENTER + 6 + bob, rgb(255, 210, 170));
      d.rect(CENTER - 10, CENTER + 6 + bob, CENTER + 10, CENTER + 18 + bob, rgb(50, 100, 220));
      d.rect(CENTER + 10, CENTER - 2 + bob, CENTER + 16, CENTER + 16 + bob, rgb(220, 60, 60));
      let slx = flr(fmodf((t * 75), ((SIZE + 80)))) - 40; let sly = 330 + flr(fabsf(sinf(t * 7)) * -18);
      d.ellipse(slx - 14, sly - 10, slx + 14, sly + 12, rgb(50, 160, 255));
      d.poly([[slx, sly - 20], [slx - 9, sly - 6], [slx + 9, sly - 6]], rgb(50, 160, 255));
      d.ellipse(slx - 6, sly - 3, slx - 2, sly + 1, rgb(255,255,255));
      d.ellipse(slx + 2, sly - 3, slx + 6, sly + 1, rgb(255,255,255));
      d.rect(110, 375, 370, 428, rgb(0,0,0), rgb(255,255,255), 3);
      for (let k = 0; k < 3; k++) {
        d.rect(130 + k * 75, 392, 185 + k * 75, 400, rgb(255,255,255));
        d.rect(130 + k * 75, 408, 170 + k * 75, 416, rgb(180, 180, 180));
      }

}

// 12. HORI-HORI
function game012(d,t) {

      d.rect(0, 0, SIZE, 110, rgb(60, 140, 255));
      for(let [y0, y1, col] of [[110,195,rgb(230,165,65)],[195,280,rgb(205,115,45)],[280,365,rgb(170,75,35)],[365,SIZE,rgb(125,45,25)]]) {
        d.rect(0, y0, SIZE, y1, col);
      }
      d.rect(CENTER - 20, 110, CENTER + 20, 330, rgb(0,0,0));
      d.rect(110, 220, 370, 256, rgb(0,0,0));
      d.rect(140, 310, 340, 346, rgb(0,0,0));
      let px = flr(CENTER + sinf(t * 1.8) * 100); let py = 238;
      d.ellipse(px - 12, py - 12, px + 12, py + 12, rgb(255,255,255));
      d.rect(px - 10, py - 2, px + 10, py + 10, rgb(40, 120, 255));
      let inf = flr(fabsf(sinf(t * 3.0)) * 10); let ex = 290; let ey = 328;
      d.ellipse(ex - 13 - inf, ey - 13 - inf, ex + 13 + inf, ey + 13 + inf, rgb(235, 50, 50));
      d.rect(ex - 8, ey - 5, ex + 8, ey, rgb(255, 240, 60));
      let ry = 155 + flr(fmaxf(0, sinf(t * 1.5)) * 45);
      d.ellipse(150, ry, 184, ry + 30, rgb(150, 150, 160), rgb(80, 80, 90), 2);

}

// 13. KAERU-GO
function game013(d,t) {

      d.rect(0, 0, SIZE, 235, rgb(15, 35, 130));
      d.rect(0, 235, SIZE, 265, rgb(110, 50, 160));
      d.rect(0, 265, SIZE, 415, rgb(25, 25, 30));
      d.rect(0, 415, SIZE, SIZE, rgb(110, 50, 160));
      for(let [lane, spd] of [[115, 70], [155, -85], [195, 60]]) {
        for (let i = 0; i < 3; i++) {
          let lx = flr(fmod_pos(i * 190 + t * spd, SIZE + 120)) - 60;
          d.rect(lx, lane, lx + 82, lane + 26, rgb(165, 95, 45), rgb(100, 55, 20), 2);
        }
      }
      let ccols = [rgb(240, 50, 60), rgb(250, 210, 40), rgb(60, 220, 240)];
      { let  _arr = [[280, -110], [325, 130], [370, -90]]; for (let idx = 0; idx < _arr.length; idx++) { let [lane, spd] = _arr[idx]; 
        for (let i = 0; i < 3; i++) {
          let cx = flr(fmod_pos(i * 185 + t * spd, SIZE + 100)) - 50;
          d.rect(cx, lane, cx + 46, lane + 26, ccols[idx]);
          d.rect(cx + 8, lane + 4, cx + 38, lane + 22, rgb(220, 240, 255));
        }
       } }
      let step = flr(t * 2.2) % 9; let fy = 420 - step * 38; let fx = CENTER + flr(sinf(step) * 35);
      d.ellipse(fx - 12, fy - 12, fx + 12, fy + 12, rgb(60, 235, 80));
      d.ellipse(fx - 9, fy - 14, fx - 3, fy - 8, rgb(255,255,255));
      d.ellipse(fx + 3, fy - 14, fx + 9, fy - 8, rgb(255,255,255));

}

// 14. STAR-SWARM
function game014(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0, 0, 10));
      for (let i = 0; i < 28; i++) {
        let sx = (i * 83) % SIZE; let sy = flr(fmodf(i * 47 + t * (60 + (i % 3) * 40), SIZE));
        let c = [rgb(255,255,255), rgb(255, 120, 120), rgb(120, 180, 255)][i % 3];
        d.rect(sx, sy, sx + 2, sy + 2, c);
      }
      let sway = sinf(t * 2.0) * 32;
      for(let [row, col] of [[0, rgb(80, 230, 100)], [1, rgb(240, 60, 80)], [2, rgb(255, 210, 50)]]) { 
        for (let k = 0; k < 6; k++) {
          let ex = flr(115 + k * 50 + sway); let ey = 105 + row * 34;
          d.poly([[ex, ey - 10], [ex - 13, ey + 8], [ex + 13, ey + 8]], col);
        }
       }
      let ang = t * 2.8; let dx = flr(CENTER + sinf(ang) * 135); let dy = flr(210 + cosf(ang * 0.7) * 115);
      d.poly([[dx, dy + 14], [dx - 16, dy - 10], [dx + 16, dy - 10]], rgb(255, 80, 180));
      let fx = flr(CENTER + sinf(t * 2.4) * 115); let fy = 390;
      d.poly([[fx, fy - 18], [fx - 18, fy + 14], [fx + 18, fy + 14]], rgb(245, 245, 255));
      d.rect(fx - 4, fy - 6, fx + 4, fy + 8, rgb(240, 40, 40));
      for (let k = 0; k < 2; k++) {
        let ly = fy - 20 - flr(fmodf((t * 420 + k * 180), (340)));
        d.rect(fx - 2, ly, fx + 2, ly + 14, rgb(255, 255, 100));
      }

}

// 15. F1-CURVE
function game015(d,t) {

      let h = 205;
      d.rect(0, 0, SIZE, h, rgb(90, 175, 255));
      d.poly([[0,h],[90,145],[185,h],[290,130],[395,h],[480,155],[480,h]], rgb(70, 110, 165));
      d.rect(0, h, SIZE, SIZE, rgb(55, 165, 65));
      let curve = sinf(t * 1.1) * 130; let sp = t * 14.0;
      for (let y = h; y < SIZE; y += 4) {
        let p = (y - h) / (SIZE - h);
        let rw = flr(18 + powf(p, 1.45) * 210);
        let cx = flr(CENTER + curve * powf(1 - p, 2));
        let st = flr(sp + 8.0 / (p + 0.08)) % 2 == 0;
        let cw = fmaxf(4, flr(rw * 0.12));
        d.rect(cx - rw - cw, y, cx + rw + cw, y + 4, st ? rgb(240, 45, 45) : rgb(245, 245, 245));
        d.rect(cx - rw, y, cx + rw, y + 4, st ? rgb(95, 95, 105) : rgb(80, 80, 90));
        if (st) d.rect(cx - 3, y, cx + 3, y + 4, rgb(255,255,255));
      }
      let mx = CENTER + flr(sinf(t * 2.2) * 38); let my = 375;
      d.rect(mx - 28, my - 10, mx + 28, my + 12, rgb(235, 35, 35));
      d.rect(mx - 36, my - 4, mx - 24, my + 16, rgb(20, 20, 20));
      d.rect(mx + 24, my - 4, mx + 36, my + 16, rgb(20, 20, 20));
      d.rect(mx - 12, my - 22, mx + 12, my - 6, rgb(245, 245, 245));

}

// 16. BIKE-JUMP
function game016(d,t) {

      d.rect(0, 0, SIZE, 155, rgb(40, 90, 200));
      d.rect(0, 155, SIZE, 215, rgb(70, 70, 85));
      d.rect(0, 215, SIZE, SIZE, rgb(195, 120, 60));
      for(let ly of [260, 305, 350, 395]) d.line(0, ly, SIZE, ly, rgb(140, 80, 35), 2);
      let scroll = flr(t * 210); let rx = SIZE - fmod_pos(scroll, SIZE + 140);
      d.poly([[rx, 350], [rx + 70, 295], [rx + 100, 350]], rgb(230, 180, 90), rgb(90, 50, 20), 2);
      let bx = 165; let dist = fabsf(bx - (rx + 50));
      let jh = dist < 75 ? fmaxf(0, flr((75 - dist) * 1.15)) : 0; let by = 335 - jh;
      d.ellipse(bx - 22, by - 4, bx - 4, by + 14, rgb(20, 20, 20), rgb(220, 220, 220), 2);
      d.ellipse(bx + 6, by - 4, bx + 24, by + 14, rgb(20, 20, 20), rgb(220, 220, 220), 2);
      d.line(bx - 12, by + 4, bx + 14, by - 6, rgb(240, 40, 40), 7);
      d.ellipse(bx - 6, by - 26, bx + 8, by - 12, rgb(255,255,255));

}

// 17. ASCII-DUN
function game017(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      for(let [x0, y0, x1, y1] of [[95, 110, 235, 225], [245, 255, 385, 365]]) {
        d.rect(x0, y0, x1, y1, NONE, rgb(180, 140, 80), 3);
        for (let gy = y0 + 16; gy < y1 - 8; gy += 18)
          for (let gx = x0 + 16; gx < x1 - 8; gx += 18) d.rect(gx, gy, gx + 2, gy + 2, rgb(90, 90, 90));
      }
      for (let k = 0; k < 8; k++) {
        d.rect(235 + k * 8, 170, 240 + k * 8, 176, rgb(120, 120, 120));
        d.rect(295, 176 + k * 10, 301, 182 + k * 10, rgb(120, 120, 120));
      }
      let step = flr(t * 2.5) % 10; let px = 125 + step * 10; let py = 165;
      d.ellipse(px - 7, py - 7, px + 7, py + 7, NONE, rgb(255, 255, 80), 2);
      d.rect(px - 2, py - 2, px + 2, py + 2, rgb(255, 255, 80));
      let mx = 320; let my = 305 + (flr(t * 2) % 2 == 0 ? 8 : -8);
      d.polyline([[mx - 7, my + 7], [mx - 7, my - 7], [mx, my], [mx + 7, my - 7], [mx + 7, my + 7]], rgb(255, 70, 70), 2);
      d.ellipse(150, 190, 162, 202, NONE, rgb(255, 210, 40), 2);

}

// 18. TANK-3D
function game018(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0, 8, 0));
      let green = rgb(70, 255, 95); let h = 225;
      d.line(0, h, SIZE, h, green, 2);
      let shift = flr(sinf(t * 0.7) * 90);
      let  peaks = [
        [-60.0+shift, h], [40.0+shift, 155], [140.0+shift, h],
        [250.0+shift, 140], [360.0+shift, h], [460.0+shift, 165], [560.0+shift, h]
      ];
      d.polyline(peaks, green, 2);
      let sc = 0.55 + fabsf(sinf(t * 0.9)) * 0.75;
      let tx = CENTER + flr(sinf(t * 1.1) * 70), ty = h + flr(45 * sc);
      let w = flr(42 * sc), ht = flr(22 * sc);
      d.rect(tx - w, ty - ht, tx + w, ty + ht, NONE, green, 2);
      d.rect(tx - flr(w / 2.0), ty - ht - flr(ht / 2.0), tx + flr(w / 2.0), ty - ht, NONE, green, 2);
      d.line(tx, ty - ht - flr(ht / 4.0), tx + flr(w * 0.8), ty - ht - flr(ht / 2.0), green, 2);
      d.line(CENTER - 35, CENTER, CENTER - 12, CENTER, rgb(255, 80, 60), 2);
      d.line(CENTER + 12, CENTER, CENTER + 35, CENTER, rgb(255, 80, 60), 2);
      d.line(CENTER, CENTER - 35, CENTER, CENTER - 12, rgb(255, 80, 60), 2);
      d.line(CENTER, CENTER + 12, CENTER, CENTER + 35, rgb(255, 80, 60), 2);
      d.ellipse(CENTER - 32, 90, CENTER + 32, 154, NONE, green, 2);
      let ang = t * 3.0;
      d.line(CENTER, 122, CENTER + cosf(ang) * 30, 122 + sinf(ang) * 30, green, 2);

}

// 19. CITY-DEF
function game019(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0, 0, 12));
      d.rect(0, 395, SIZE, SIZE, rgb(210, 170, 50));
      for(let cx of [110, 175, 305, 370]) {
        d.rect(cx - 18, 375, cx + 18, 395, rgb(60, 180, 255));
        d.rect(cx - 10, 362, cx + 4, 375, rgb(60, 180, 255));
      }
      for (let i = 0; i < 4; i++) {
        let prog = fmodf((t * 0.35 + i * 0.27), (1));
        let sx = 80 + i * 105; let ex = 110 + (fmodf((i * 2 + 1), (4))) * 85;
        let cx = flr(sx + (ex - sx) * prog); let cy = flr(50 + (370 - 50) * prog);
        d.line(sx, 50, cx, cy, rgb(255, 50, 60), 2);
        d.ellipse(cx - 3, cy - 3, cx + 3, cy + 3, rgb(255,255,255));
      }
      { let  _arr = [[180, 210], [300, 180], [240, 260]]; for (let i = 0; i < _arr.length; i++) { let [bx, by] = _arr[i]; 
        let ph = fmodf((t * 0.9 + i * 0.33), (1));
        if (ph < 0.6) {
          let r = flr(sinf((ph / 0.6) * 3.14159265) * 34);
          let col = [rgb(255, 255, 100), rgb(255, 110, 40), rgb(255, 60, 200)][flr(t * 12 + i) % 3];
          d.ellipse(bx - r, by - r, bx + r, by + r, col);
        }
       } }

}

// 20. LIFE-CELL
function game020(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(4, 14, 18));
      let cell = 16; let cols = SIZE / cell; let gen = flr(t * 5);
      for (let r = 0; r < cols; r++) {
        for (let c = 0; c < cols; c++) {
          let v1 = fmod_pos(c - gen, 9) == 0 && fmod_pos(r - gen, 9) <= 2;
          let v2 = fmod_pos(c + flr(gen / 2), 11) == 3 && (fmod_pos(r - flr(gen / 2), 11) == 2 || fmod_pos(r - flr(gen / 2), 11) == 3);
          let v3 = fmod_pos(c * 3 + r * 5 + gen, 17) == 0;
          if (v1 || v2 || v3) {
            let x0 = c * cell + 2; let y0 = r * cell + 2;
            d.rect(x0, y0, x0 + cell - 4, y0 + cell - 4, (r + c) % 2 == 0 ? rgb(70, 255, 180) : rgb(40, 200, 255));
          }
        }
      }

}

// 21. WIRE-MAZE
function game021(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0, 6, 0));
      let wire = rgb(120, 255, 140); let dim = rgb(40, 120, 50);
      let step = flr(t / 1.2); let frac = (fmodf(t, 1.2)) / 1.2;
      let depths = [220, 155, 105, 68, 42]; let zoom = 1 + (frac > 0.82 ? 0.08 : 0);
      for(let [cx, cy] of [[0, 0], [SIZE, 0], [0, SIZE], [SIZE, SIZE]]) d.line(cx, cy, CENTER, CENTER, dim, 1);
      { let i = 0; for(let r of depths) { 
        let rr = flr(r * zoom); let x0 = CENTER - rr; let y0 = CENTER - rr; let x1 = CENTER + rr; let y1 = CENTER + rr;
        d.rect(x0, y0, x1, y1, NONE, wire, i < 2 ? 2 : 1);
        let seed = fmodf((step + i * 3), (7));
        if ((seed == 1 || seed == 4) && i < 4) {
          let nx = CENTER - flr(depths[i + 1] * zoom); let dt = y0 + flr(rr * 0.25);
          d.line(x0 + 8, y1, x0 + 8, dt, wire, 2);
          d.line(x0 + 8, dt, nx - 6, y0 + flr(rr * 0.35), wire, 2);
          d.line(nx - 6, y0 + flr(rr * 0.35), nx - 6, CENTER + flr(depths[i + 1] * zoom), wire, 2);
        }
        if ((seed == 2 || seed == 5) && i < 4) {
          let nx = CENTER + flr(depths[i + 1] * zoom); let dt = y0 + flr(rr * 0.25);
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
      for (let i = 0; i < 6; i++) {
        let bx = 122 + i * 42;
        d.rect(bx, 396, bx + 28, 406, wire);
        d.rect(bx, 414, bx + 20, 422, dim);
      }

}

// 22. TENNIS-72
function game022(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      for (let y = 24; y < SIZE - 24; y += 24) d.rect(CENTER - 3, y, CENTER + 3, y + 12, rgb(210, 210, 210));
      let bx = 95 + flr(fabsf((fmodf((t * 320), (580))) - 290)); let by = 95 + flr(fabsf((fmodf((t * 230), (580))) - 290));
      d.rect(bx - 7, by - 7, bx + 7, by + 7, rgb(255,255,255));
      let ly = fmaxf(110, fminf(370, by + flr(sinf(t * 2) * 18))); let ry = fmaxf(110, fminf(370, by - flr(cosf(t * 2) * 18)));
      d.rect(72, ly - 38, 86, ly + 38, rgb(255,255,255));
      d.rect(394, ry - 38, 408, ry + 38, rgb(255,255,255));

}

// 23. BLAST-GUY
function game023(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(45, 130, 55));
      let cell = 40; let ox = 60; let oy = 60;
      for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
          let x0 = ox + c * cell; let y0 = oy + r * cell;
          if (r % 2 == 1 && c % 2 == 1) d.rect(x0 + 2, y0 + 2, x0 + cell - 2, y0 + cell - 2, rgb(155, 160, 170), rgb(70, 75, 85), 2);
          else if (fmodf((r * 3 + c * 5), (4)) == 0 && !(r == 4 && c >= 3 && c <= 5)) d.rect(x0 + 3, y0 + 3, x0 + cell - 3, y0 + cell - 3, rgb(195, 115, 75), rgb(110, 55, 30), 2);
        }
      }
      let cyc = fmodf(t, 3.0); let bx = ox + 180; let by = oy + 180;
      if (cyc < 2.1) {
        let pu = flr(t * 10) % 2 == 0 ? 2 : 0;
        d.ellipse(bx - 13 - pu, by - 13 - pu, bx + 13 + pu, by + 13 + pu, rgb(25, 25, 35));
        d.ellipse(bx - 5, by - 19, bx + 3, by - 11, rgb(255, 160, 40));
      } else {
        let fc = flr(t * 20) % 2 == 0 ? rgb(255, 230, 70) : rgb(255, 90, 30);
        d.rect(bx - 16, by - 95, bx + 16, by + 95, fc);
        d.rect(bx - 95, by - 16, bx + 95, by + 16, fc);
      }
      let px = flr(CENTER + sinf(t * 2.1) * 110); let py = oy + 100;
      d.ellipse(px - 13, py - 15, px + 13, py + 7, rgb(255,255,255), rgb(40, 40, 40), 2);
      d.rect(px - 9, py - 8, px + 9, py, rgb(255, 195, 160));
      d.rect(px - 10, py + 7, px + 10, py + 17, rgb(40, 90, 230));

}

// 24. LASER-JET
function game024(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0, 0, 14));
      let scroll = flr(t * 110);
      for (let i = 0; i < 22; i++) {
        let sx = fmod_pos(i * 91 - flr(scroll / 2), SIZE); let sy = (i * 53) % SIZE;
        d.rect(sx, sy, sx + 2, sy + 2, rgb(210, 220, 255));
      }
      let  pt = [[0, 0]]; let  pb = [[0, SIZE]];
      for (let x = 0; x <= SIZE; x += 40) {
        let wx = x + scroll;
        pt.push([(x), ( 85 + flr(fabsf(sinf(wx * 0.012)) * 55))]);
        pb.push([(x), ( SIZE - 85 - flr(fabsf(cosf(wx * 0.011)) * 60))]);
      }
      pt.push([(SIZE), ( 0)]); pb.push([(SIZE), ( SIZE)]);
      d.poly(pt, rgb(145, 70, 35), rgb(220, 130, 65), 2);
      d.poly(pb, rgb(145, 70, 35), rgb(220, 130, 65), 2);
      let sy = flr(CENTER + sinf(t * 2.2) * 65); let sx = 155;
      for(let idx of [1, 2]) {
        let oy = flr(CENTER + sinf(t * 2.2 - idx * 0.35) * 65); let ox = sx - idx * 36;
        d.ellipse(ox - 9, oy - 6, ox + 9, oy + 6, rgb(255, 130, 30), rgb(255, 240, 120), 2);
        d.line(ox + 12, oy, SIZE, oy, rgb(80, 220, 255), 2);
      }
      d.poly([[sx + 22, sy], [sx - 16, sy - 11], [sx - 10, sy], [sx - 16, sy + 11]], rgb(240, 245, 255));
      d.rect(sx - 4, sy - 3, sx + 8, sy + 3, rgb(50, 120, 255));
      d.line(sx + 24, sy, SIZE, sy, rgb(120, 240, 255), 3);

}

// 25. BAR-BOUNCE
function game025(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(10, 22, 58));
      d.rect(70, 70, 410, 430, NONE, rgb(185, 195, 215), 8);
      let cols = [rgb(240, 60, 60), rgb(255, 165, 40), rgb(255, 235, 60), rgb(70, 225, 110), rgb(70, 185, 255)];
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 7; c++) {
          if ((r + c + flr(t * 1.5)) % 9 == 0) continue;
          let x0 = 86 + c * 44; let y0 = 105 + r * 22;
          d.rect(x0, y0, x0 + 40, y0 + 18, cols[r], rgb(20, 20, 40), 2);
        }
      }
      let bx = 85 + flr(fabsf((fmodf((t * 250), (620))) - 310)); let by = 215 + flr(fabsf((fmodf((t * 290), (340))) - 170));
      d.ellipse(bx - 7, by - 7, bx + 7, by + 7, rgb(255,255,255));
      let px = fmaxf(115, fminf(365, bx));
      d.rect(px - 36, 388, px + 36, 402, rgb(200, 210, 225), rgb(255,255,255), 2);
      d.rect(px - 36, 388, px - 24, 402, rgb(235, 55, 55));
      d.rect(px + 24, 388, px + 36, 402, rgb(235, 55, 55));

}

// 26. CLIMB-UP
function game026(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(15, 25, 55));
      let scroll = flr(t * 65);
      d.rect(90, 0, 390, SIZE, rgb(150, 155, 165));
      for (let row = -1; row < 9; row++) {
        let wy = fmod_pos(row * 64 + scroll, SIZE + 64) - 64;
        for (let col = 0; col < 4; col++) {
          let wx = 112 + col * 68;
          d.rect(wx, wy, wx + 46, wy + 44, rgb(35, 65, 115), rgb(220, 220, 230), 2);
          if (fmod_pos(row + col, 5) == 0) d.rect(wx, wy, wx + 46, wy + 22, rgb(195, 195, 205));
        }
      }
      let py = fmod_pos(flr(t * 210), SIZE + 40) - 20;
      d.poly([[315, py], [335, py], [330, py + 20], [320, py + 20]], rgb(210, 95, 45));
      let cx = 205; let cy = 285; let alt = flr(t * 6) % 2 == 0 ? 10 : -10;
      d.ellipse(cx - 9, cy - 26, cx + 9, cy - 8, rgb(255, 215, 175));
      d.rect(cx - 10, cy - 8, cx + 10, cy + 16, rgb(235, 60, 60));
      d.line(cx - 10, cy - 4, cx - 22, cy - 18 + alt, rgb(255,255,255), 4);
      d.line(cx + 10, cy - 4, cx + 22, cy - 18 - alt, rgb(255,255,255), 4);
      d.line(cx - 6, cy + 16, cx - 14, cy + 34 - alt / 2, rgb(40, 90, 220), 4);
      d.line(cx + 6, cy + 16, cx + 14, cy + 34 + alt / 2, rgb(40, 90, 220), 4);

}

// 27. HOUSE-BOUNCE
function game027(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(18, 14, 32));
      for(let fy of [155, 245, 335]) {
        d.rect(55, fy, 195, fy + 10, rgb(215, 155, 65));
        d.rect(285, fy, 425, fy + 10, rgb(215, 155, 65));
        d.rect(105, fy - 24, 133, fy, rgb(70, 200, 255), rgb(255,255,255), 2);
        d.rect(345, fy - 24, 373, fy, rgb(255, 215, 50), rgb(255,255,255), 2);
      }
      let tc = [rgb(60, 240, 90), rgb(80, 180, 255), rgb(255, 220, 50), rgb(255, 60, 60)][flr(t * 2) % 4];
      d.line(198, 395, 282, 395, tc, 6);
      let my = flr(380 - fabsf(sinf(t * 3.2)) * 225);
      d.ellipse(CENTER - 13, my - 13, CENTER + 13, my + 13, rgb(120, 160, 255));
      d.ellipse(CENTER - 16, my - 22, CENTER - 4, my - 10, rgb(120, 160, 255));
      d.ellipse(CENTER + 4, my - 22, CENTER + 16, my - 10, rgb(120, 160, 255));
      let cx = flr(345 + sinf(t * 2.5) * 45);
      d.ellipse(cx - 12, 220, cx + 12, 244, rgb(255, 120, 175));

}

// 28. ICE-JUMP
function game028(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(8, 12, 32));
      { let  _arr = [135, 215, 295, 375]; for (let row = 0; row < _arr.length; row++) { let fy = _arr[row]; 
        for (let bx = 70; bx < 410; bx += 24) {
          if ((row == 1 || row == 2) && bx >= 215 && bx <= 255) continue;
          let col = flr(bx / 24) % 2 == 0 ? rgb(140, 225, 255) : rgb(95, 190, 245);
          d.rect(bx, fy, bx + 22, fy + 16, col, rgb(220, 245, 255), 1);
        }
       } }
      let px = flr(CENTER + sinf(t * 1.8) * 95); let jump = flr(fabsf(sinf(t * 3.5)) * 68); let py = 295 - jump;
      d.ellipse(px - 12, py - 28, px + 12, py - 4, rgb(60, 140, 255), rgb(255,255,255), 2);
      d.rect(px - 7, py - 20, px + 7, py - 10, rgb(255, 210, 175));
      d.line(px + 10, py - 14, px + 24, py - 24, rgb(195, 130, 60), 4);
      d.rect(px + 20, py - 32, px + 32, py - 18, rgb(210, 145, 70));
      let sx = flr(240 + cosf(t * 2.0) * 110);
      d.ellipse(sx - 14, 355, sx + 14, 375, rgb(240, 245, 255));

}

// 29. CUBE-HOP
function game029(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(10, 8, 22));
      let si = flr(t * 2.2) % 10; let tx = CENTER; let ty = 105; let dx = 34; let dy = 42; let cubes=[];
      for (let row = 0; row < 5; row++) {
        for (let col = 0; col <= row; col++) {
          let cx = tx + (col - row / 2) * (dx * 2); let cy = ty + row * dy;
          let lit = (row * 3 + col) <= si;
          d.poly([[cx, cy], [cx + dx, cy + 16], [cx, cy + 32], [cx - dx, cy + 16]], lit ? rgb(255, 225, 50) : rgb(75, 110, 230));
          d.poly([[cx - dx, cy + 16], [cx, cy + 32], [cx, cy + 56], [cx - dx, cy + 40]], rgb(40, 165, 165));
          d.poly([[cx + dx, cy + 16], [cx, cy + 32], [cx, cy + 56], [cx + dx, cy + 40]], rgb(25, 105, 115));
          cubes.push([(cx), ( cy + 12)]);
        }
      }
      let [qx, qy] = cubes[si % cubes.length]; let hop = flr(fabsf(sinf(t * 2.2 * 3.14159265)) * 22);
      d.ellipse(qx - 13, qy - 18 - hop, qx + 13, qy + 8 - hop, rgb(255, 130, 35));
      d.ellipse(qx + 6, qy - 8 - hop, qx + 18, qy + 2 - hop, rgb(255, 130, 35));

}

// 30. SNAKE-8BIT
function game030(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(12, 24, 12));
      d.rect(64, 64, 416, 416, NONE, rgb(80, 220, 90), 4);
      for (let i = 0; i < 16; i++) {
        let tt = t * 1.6 - i * 0.11;
        let sx = flr((CENTER + sinf(tt) * 135) / 16) * 16; let sy = flr((CENTER + sinf(tt * 2) * 95) / 16) * 16;
        d.rect(sx, sy, sx + 14, sy + 14, i == 0 ? rgb(180, 255, 120) : rgb(70, 215, 85));
      }
      let [ax, ay] = [[144, 144], [320, 144], [320, 320], [144, 320]][flr(t / 2.5) % 4];
      d.rect(ax, ay, ax + 14, ay + 14, rgb(255, 65, 65));

}

// 31. APE-BARREL
function game031(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      for(let f of [[80,150,400,170],[400,235,80,260],[80,325,400,350],[400,405,80,420]]) d.line(f[0], f[1], f[2], f[3], rgb(220, 45, 75), 10);
      for(let [lx, y0, y1] of [[330,165,240],[140,255,330],[310,345,410]]) {
        d.line(lx, y0, lx, y1, rgb(90, 210, 255), 3);
        d.line(lx + 16, y0, lx + 16, y1, rgb(90, 210, 255), 3);
      }
      d.rect(100, 102, 150, 150, rgb(165, 85, 35));
      d.rect(112, 112, 138, 128, rgb(235, 185, 135));
      for (let i = 0; i < 3; i++) {
        let p = fmodf((t * 0.45 + i * 0.33), (1)); let ev = flr(t + i) % 2 == 0;
        let bx = ev ? flr(150 + p * 230) : flr(380 - p * 230);
        let by = ev ? 152 + flr(p * 20) : 238 + flr(p * 22);
        d.ellipse(bx - 10, by - 10, bx + 10, by + 10, rgb(210, 130, 40), rgb(120, 60, 10), 2);
      }
      let mx = flr(240 + sinf(t * 2) * 90); let my = 335 - flr(fabsf(sinf(t * 4)) * 28);
      d.rect(mx - 8, my - 22, mx + 8, my, rgb(235, 40, 40));
      d.rect(mx - 8, my - 10, mx + 8, my, rgb(40, 90, 230));

}

// 32. BALLOON-FLY
function game032(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(5, 8, 22));
      for (let i = 0; i < 18; i++) d.point((i * 73) % SIZE, fmodf((i * 41), (340)), rgb(255, 255, 220));
      d.rect(0, 390, SIZE, SIZE, rgb(25, 80, 210));
      d.rect(130, 260, 250, 276, rgb(175, 115, 55), rgb(90, 200, 90), 2);
      d.rect(280, 190, 380, 206, rgb(175, 115, 55), rgb(90, 200, 90), 2);
      let px = flr(CENTER + sinf(t * 1.4) * 120); let py = flr(200 + sinf(t * 3.1) * 55);
      d.ellipse(px - 18, py - 34, px - 2, py - 14, rgb(255, 55, 65));
      d.ellipse(px + 2, py - 34, px + 18, py - 14, rgb(255, 55, 65));
      d.line(px - 10, py - 14, px, py, rgb(220, 220, 220), 1);
      d.line(px + 10, py - 14, px, py, rgb(220, 220, 220), 1);
      d.rect(px - 8, py, px + 8, py + 16, rgb(70, 150, 255));
      let ex = flr(CENTER + cosf(t * 1.2) * 110); let ey = flr(150 + cosf(t * 2.5) * 45);
      d.ellipse(ex - 10, ey - 28, ex + 10, ey - 8, rgb(80, 235, 90));
      d.rect(ex - 8, ey - 4, ex + 8, ey + 12, rgb(235, 120, 200));

}

// 33. SWORD-ROOM
function game033(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(25, 55, 80));
      d.rect(60, 80, 420, 400, rgb(35, 95, 110), rgb(90, 175, 195), 14);
      for(let [bx, by] of [[135,155],[320,155],[135,305],[320,305]]) d.rect(bx, by, bx + 28, by + 28, rgb(75, 145, 165), rgb(20, 45, 60), 2);
      d.rect(CENTER - 24, 68, CENTER + 24, 96, rgb(15, 20, 25));
      let lx = flr(CENTER + cosf(t * 1.6) * 75); let ly = flr(CENTER + sinf(t * 1.6) * 55);
      d.rect(lx - 11, ly - 11, lx + 11, ly + 11, rgb(45, 195, 60));
      d.rect(lx - 7, ly - 9, lx + 7, ly - 1, rgb(255, 210, 160));
      if (flr(t * 4) % 2 == 0) d.line(lx + 11, ly, lx + 34, ly, rgb(230, 240, 255), 4);
      let ex = flr(CENTER - cosf(t * 2.1) * 80); let ey = flr(CENTER - sinf(t * 2.1) * 60);
      d.ellipse(ex - 11, ey - 11, ex + 11, ey + 11, rgb(235, 60, 50));
      let rc = flr(t * 8) % 2 == 0 ? rgb(60, 220, 255) : rgb(255, 230, 60);
      d.poly([[240, 160], [248, 172], [240, 184], [232, 172]], rc);

}

// 34. SMOKE-FLAG
function game034(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(195, 160, 95));
      for(let b of [[70,90,170,160],[290,90,400,160],[70,280,170,360],[290,280,400,360],[195,195,285,265]]) {
        d.rect(b[0], b[1], b[2], b[3], rgb(35, 130, 50), rgb(20, 80, 30), 3);
      }
      for(let [fx, fy] of [[180,110],[350,225],[125,225],[240,345]]) {
        d.line(fx, fy, fx, fy + 22, rgb(255,255,255), 2);
        d.poly([[fx, fy], [fx + 16, fy + 6], [fx, fy + 12]], rgb(255, 230, 30));
      }
      let ang = t * 1.5; let cx = flr(CENTER + cosf(ang) * 140); let cy = flr(CENTER + sinf(ang) * 140);
      for (let k = 1; k <= 3; k++) {
        let sx = flr(CENTER + cosf(ang - k * 0.22) * 140); let sy = flr(CENTER + sinf(ang - k * 0.22) * 140);
        d.ellipse(sx - 10, sy - 10, sx + 10, sy + 10, rgb(240, 240, 245));
      }
      d.rect(cx - 12, cy - 10, cx + 12, cy + 10, rgb(40, 120, 255));
      let rx = flr(CENTER + cosf(ang - 1.1) * 140); let ry = flr(CENTER + sinf(ang - 1.1) * 140);
      d.rect(rx - 12, ry - 10, rx + 12, ry + 10, rgb(240, 45, 45));

}

// 35. ELEV-SPY
function game035(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(28, 34, 48));
      for(let fy of [140, 220, 300, 380]) {
        d.rect(50, fy, 430, fy + 8, rgb(160, 165, 175));
        d.rect(95, fy - 42, 125, fy, rgb(210, 45, 45), rgb(255, 200, 120), 2);
        d.rect(355, fy - 42, 385, fy, rgb(55, 110, 210), rgb(200, 220, 255), 2);
      }
      d.rect(210, 60, 270, 420, rgb(15, 18, 26), rgb(110, 115, 125), 2);
      let ey = flr(240 + sinf(t * 1.4) * 110);
      d.line(240, 60, 240, ey - 38, rgb(200, 200, 210), 2);
      d.rect(216, ey - 38, 264, ey + 6, rgb(220, 190, 90), rgb(255,255,255), 2);
      d.ellipse(234, ey - 32, 246, ey - 20, rgb(255, 215, 180));
      d.rect(234, ey - 20, 246, ey + 2, rgb(25, 25, 35));

}

// 36. MOON-BUGGY
function game036(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(8, 6, 24));
      let scroll = flr(t * 130); let  pts = [[0, 280]];
      for (let x = 0; x <= SIZE; x += 60) pts.push([(x), ( 195 + flr(sinf((x + scroll / 3) * 0.02) * 35))]);
      pts.push([(SIZE), ( 280)]);
      d.poly(pts, rgb(45, 80, 180));
      d.rect(0, 280, SIZE, SIZE, rgb(215, 130, 75));
      let cx = SIZE - fmod_pos(scroll, SIZE + 100);
      d.rect(cx, 280, cx + 42, 315, rgb(8, 6, 24));
      let bx = 160; let dist = fabsf(bx - (cx + 21)); let jump = dist < 60 ? fmaxf(0, flr((60 - dist) * 0.9)) : 0; let by = 266 - jump;
      d.rect(bx - 24, by - 14, bx + 24, by + 2, rgb(255, 110, 190));
      for(let wx of [-16, 0, 16]) d.ellipse(bx + wx - 7, by, bx + wx + 7, by + 14, rgb(240, 240, 250), rgb(40, 40, 40), 2);
      let ly = by - 20 - flr(fmodf((t * 320), (180)));
      d.line(bx, ly, bx, ly + 16, rgb(255, 255, 100), 3);
      let sx = bx + 30 + flr(fmodf((t * 360), (240)));
      d.line(sx, by - 6, sx + 18, by - 6, rgb(120, 255, 255), 3);

}

// 37. WEB-3D
function game037(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      let n = 12; let rot = t * 0.35; let op=[]; let ip=[];
      for (let i = 0; i < n; i++) {
        let a = i * (2 * 3.14159265 / n) + rot;
        op.push([(CENTER + cosf(a) * 195), ( CENTER + sinf(a) * 195)]);
        ip.push([(CENTER + cosf(a) * 42), ( CENTER + sinf(a) * 42)]);
      }
      for (let i = 0; i < n; i++) d.line(ip[i][0], ip[i][1], op[i][0], op[i][1], rgb(40, 90, 255), 2);
      d.poly(op, NONE, rgb(60, 140, 255), 2);
      d.poly(ip, NONE, rgb(40, 80, 220), 2);
      let lane = flr(t * 3) % n; let p1 = op[lane]; let p2 = op[(lane + 1) % n];
      let mx = (p1[0] + p2[0]) / 2; let my = (p1[1] + p2[1]) / 2;
      d.poly([p1, p2, [CENTER + (mx - CENTER) * 0.85, CENTER + (my - CENTER) * 0.85]], NONE, rgb(255, 235, 40), 3);
      let prog = fmodf((t * 0.8), (1)); let el = (lane + 3) % n;
      let ex = ip[el][0] + (op[el][0] - ip[el][0]) * prog; let ey = ip[el][1] + (op[el][1] - ip[el][1]) * prog;
      d.ellipse(ex - 9, ey - 9, ex + 9, ey + 9, NONE, rgb(255, 50, 90), 2);

}

// 38. BURGER-DROP
function game038(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(12, 10, 20));
      for(let fy of [140, 215, 290, 365]) d.rect(65, fy, 415, fy + 8, rgb(60, 140, 240));
      for(let lx of [110, 240, 360]) {
        d.line(lx, 140, lx, 365, rgb(210, 215, 230), 3);
        d.line(lx + 14, 140, lx + 14, 365, rgb(210, 215, 230), 3);
      }
      let drop = flr((fmodf(t, 3.0)) * 35);
      { let  _arr = [[126, rgb(235, 175, 85)], [201, rgb(70, 210, 80)], [276, rgb(150, 75, 40)], [351, rgb(235, 175, 85)]]; for (let idx = 0; idx < _arr.length; idx++) { let [ly, col] = _arr[idx]; 
        let yy = ly + (idx == 0 ? drop : 0);
        d.rect(145, yy, 225, yy + 14, col, rgb(255,255,255), 1);
        d.rect(265, ly, 345, ly + 14, col, rgb(255,255,255), 1);
       } }
      let cx = flr(185 + sinf(t * 2.5) * 45);
      d.rect(cx - 8, 112, cx + 8, 140, rgb(255,255,255));
      let sx = flr(305 + cosf(t * 2.2) * 45);
      d.rect(sx - 6, 264, sx + 6, 290, rgb(230, 80, 70));

}

// 39. MUSH-BUG
function game039(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      for (let i = 0; i < 26; i++) {
        let mx = 60 + (fmodf((i * 67), (360))); let my = 85 + (fmodf((i * 53), (260)));
        d.ellipse(mx - 8, my - 8, mx + 8, my + 2, rgb(255, 110, 50));
        d.rect(mx - 4, my, mx + 4, my + 8, rgb(110, 240, 120));
      }
      for (let seg = 0; seg < 10; seg++) {
        let tt = t * 2.4 - seg * 0.16;
        let cx = flr(CENTER + sinf(tt * 2.2) * 140); let cy = flr(80 + fmod_pos(tt * 28, 280));
        d.ellipse(cx - 10, cy - 10, cx + 10, cy + 10, seg == 0 ? rgb(255, 230, 60) : rgb(70, 245, 95), rgb(255, 50, 80), 2);
      }
      let px = flr(CENTER + sinf(t * 2.8) * 110);
      d.poly([[px, 380], [px - 12, 402], [px + 12, 402]], rgb(235, 235, 255));
      let ly = 375 - flr(fmodf((t * 420), (300)));
      d.line(px, ly, px, ly + 14, rgb(255, 80, 160), 3);

}

// 40. BELL-WING
function game040(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(75, 160, 250));
      let scroll = flr(t * 75);
      for (let i = 0; i < 8; i++) {
        let cy = fmod_pos(i * 80 + scroll, SIZE + 80) - 40; let cx = 70 + fmodf((i * 107), (340));
        d.ellipse(cx - 38, cy - 18, cx + 38, cy + 18, rgb(245, 250, 255));
      }
      let bc = [rgb(255, 225, 40), rgb(70, 160, 255), rgb(245, 245, 255), rgb(80, 235, 95)][flr(t * 2) % 4];
      let by = 120 + flr(sinf(t * 3.5) * 30);
      d.ellipse(290, by - 14, 322, by + 14, bc, rgb(60, 50, 20), 2);
      let sx = flr(CENTER + sinf(t * 2) * 95); let sy = 345;
      d.ellipse(sx - 18, sy - 18, sx + 18, sy + 18, rgb(65, 130, 245), rgb(255,255,255), 2);
      d.ellipse(sx - 28, sy - 6, sx - 16, sy + 8, rgb(255, 230, 60));
      d.ellipse(sx + 16, sy - 6, sx + 28, sy + 8, rgb(255, 230, 60));
      d.ellipse(sx - 7, sy - 10, sx + 7, sy + 4, rgb(255, 190, 220));

}

// 41. DOJO-KICK
function game041(d,t) {

      d.rect(0, 0, SIZE, 275, rgb(225, 110, 55));
      d.rect(0, 275, SIZE, SIZE, rgb(155, 115, 75));
      d.poly([[180, 275], [240, 175], [300, 275]], rgb(55, 35, 50));
      let kick = flr(t * 3) % 2 == 0;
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
function game042(d,t) {

      d.rect(0, 0, SIZE, 335, rgb(15, 25, 65));
      d.rect(0, 335, SIZE, SIZE, rgb(155, 125, 70));
      d.rect(65, 290, 130, 335, rgb(185, 185, 195), rgb(90, 90, 100), 2);
      let hx = flr(CENTER + sinf(t * 1.4) * 110); let hy = flr(205 + sinf(t * 2.5) * 55);
      let rot = flr(t * 20) % 2 == 0 ? 34 : 14;
      d.line(hx - rot, hy - 16, hx + rot, hy - 16, rgb(235, 240, 255), 3);
      d.ellipse(hx - 20, hy - 10, hx + 20, hy + 10, rgb(70, 220, 110));
      d.line(hx - 20, hy, hx - 42, hy - 4, rgb(70, 220, 110), 4);
      for (let i = 0; i < 4; i++) {
        let px = 190 + i * 45 + flr(sinf(t * 4 + i) * 12);
        d.line(px, 322, px, 335, rgb(255,255,255), 3);
        d.point(px, 319, rgb(255, 220, 180));
      }

}

// 43. STAR-3D
function game043(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      for(let [cx, cy] of [[40, 40], [440, 40], [40, 440], [440, 440]]) d.line(cx, cy, CENTER, CENTER, rgb(255, 225, 60), 2);
      for (let i = 0; i < 4; i++) {
        let p = powf(fmodf((t * 0.9 + i * 0.25), (1)), 2); let r = flr(20 + p * 205);
        d.rect(CENTER - r, CENTER - r, CENTER + r, CENTER + r, NONE, rgb(255, 180, 40), 2);
      }
      let tx = flr(CENTER + sinf(t * 2.2) * 85); let ty = flr(CENTER + cosf(t * 1.7) * 55);
      d.line(tx - 20, ty - 18, tx - 20, ty + 18, rgb(80, 255, 120), 2);
      d.line(tx + 20, ty - 18, tx + 20, ty + 18, rgb(80, 255, 120), 2);
      d.line(tx - 20, ty, tx + 20, ty, rgb(80, 255, 120), 2);
      d.ellipse(tx - 7, ty - 7, tx + 7, ty + 7, NONE, rgb(80, 255, 120), 2);
      if (flr(t * 6) % 2 == 0) {
        for(let [sx, sy] of [[40, 380], [440, 380]]) d.line(sx, sy, tx, ty, rgb(255, 60, 60), 2);
      }

}

// 44. BEACH-CAR
function game044(d,t) {

      let h = 215;
      d.rect(0, 0, SIZE, h, rgb(95, 200, 255));
      d.rect(0, h, SIZE, SIZE, rgb(235, 210, 145));
      let curve = sinf(t * 0.9) * 140;
      for (let y = h; y < SIZE; y += 4) {
        let p = (y - h) / (SIZE - h); let rw = flr(20 + powf(p, 1.4) * 215);
        let cx = flr(CENTER + curve * powf(1 - p, 2));
        let st = flr(t * 14 + 8 / (p + 0.08)) % 2 == 0;
        d.rect(cx - rw - 8, y, cx + rw + 8, y + 4, st ? rgb(255,255,255) : rgb(235, 60, 60));
        d.rect(cx - rw, y, cx + rw, y + 4, st ? rgb(110, 110, 120) : rgb(95, 95, 105));
      }
      let p = fmodf((t * 0.9), (1)); let py = flr(h + powf(p, 1.6) * 180); let px = flr(CENTER + 35 + powf(p, 1.4) * 180); let s = flr(10 + p * 38);
      d.line(px, py, px, py - s * 2, rgb(135, 85, 45), fmaxf(2, flr(s / 5)));
      d.ellipse(px - s, py - s * 2 - flr(s / 2), px + s, py - s * 2 + flr(s / 2), rgb(40, 175, 65));
      let mx = CENTER + flr(sinf(t * 1.8) * 30);
      d.rect(mx - 34, 365, mx + 34, 392, rgb(235, 30, 40));
      d.rect(mx - 22, 352, mx + 22, 368, rgb(190, 235, 255));

}

// 45. SLIME-POP
function game045(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(22, 16, 48));
      let ox = 138; let oy = 72; let cell = 34;
      d.rect(ox - 4, oy - 4, ox + 6 * cell + 4, oy + 10 * cell + 4, rgb(10, 10, 24), rgb(170, 180, 220), 4);
      let pc = [rgb(245, 55, 65), rgb(60, 220, 90), rgb(65, 145, 255), rgb(255, 225, 45)];
      let flash = (fmodf(t, 4.0)) > 3.2;
      for (let r = 6; r < 10; r++) {
        for (let c = 0; c < 6; c++) {
          let col = pc[(r + c * 2) % 4];
          if (flash && r == 9 && c < 4) col = rgb(255,255,255);
          let x = ox + c * cell + 17; let y = oy + r * cell + 17;
          d.ellipse(x - 14, y - 14, x + 14, y + 14, col);
          d.ellipse(x - 6, y - 6, x - 2, y - 2, rgb(255,255,255));
          d.ellipse(x + 2, y - 6, x + 6, y - 2, rgb(255,255,255));
        }
      }
      let dy = oy + flr(((fmodf(t, 1.5)) / 1.5) * 180); let dx = ox + (2 + flr(t / 1.5) % 3) * cell + 17;
      d.ellipse(dx - 14, dy - 14, dx + 14, dy + 14, pc[flr(t) % 4]);
      d.ellipse(dx - 14, dy + 18, dx + 14, dy + 46, pc[(flr(t) + 1) % 4]);

}

// 46. ICE-PUSH
function game046(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0, 0, 12));
      let ox = 72; let oy = 72; let cell = 42;
      for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
          if (fmodf((r + c * 3), (4)) == 0) {
            let x0 = ox + c * cell; let y0 = oy + r * cell;
            let dia = r == 3 && (c == 2 || c == 4 || c == 6);
            d.rect(x0 + 2, y0 + 2, x0 + cell - 2, y0 + cell - 2, dia ? rgb(255, 235, 80) : rgb(90, 195, 255), rgb(220, 245, 255), 2);
          }
        }
      }
      let px = flr(CENTER + sinf(t * 2) * 115); let py = 240;
      d.ellipse(px - 14, py - 14, px + 14, py + 14, rgb(240, 50, 50));
      d.ellipse(px - 8, py - 4, px + 8, py + 12, rgb(255,255,255));
      d.poly([[px + 10, py - 4], [px + 20, py], [px + 10, py + 4]], rgb(255, 210, 40));

}

// 47. LANCE-BIRD
function game047(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      d.rect(0, 395, SIZE, SIZE, rgb(235, 75, 20));
      for(let [x0, y0, x1] of [[65, 200, 195], [275, 175, 415], [145, 305, 335]]) d.rect(x0, y0, x1, y0 + 12, rgb(185, 130, 65), rgb(245, 210, 120), 2);
      { let  _arr = [rgb(255, 225, 60), rgb(240, 65, 85)]; for (let idx = 0; idx < _arr.length; idx++) { let col = _arr[idx]; 
        let ang = t * (1.8 + idx * 0.4) + idx * 2.5;
        let jx = flr(CENTER + sinf(ang) * 135); let jy = flr(215 + cosf(ang * 1.5) * 75);
        d.ellipse(jx - 14, jy - 8, jx + 14, jy + 10, col);
        d.line(jx + 10, jy - 6, jx + 32, jy - 6, rgb(240, 245, 255), 3);
       } }

}

// 48. JUNGLE-VINE
function game048(d,t) {

      d.rect(0, 0, SIZE, 145, rgb(45, 120, 45));
      d.rect(0, 145, SIZE, 305, rgb(95, 175, 75));
      d.rect(0, 305, SIZE, 365, rgb(215, 185, 70));
      d.rect(0, 365, SIZE, SIZE, rgb(90, 55, 25));
      for(let tx of [85, 240, 395]) d.rect(tx - 12, 130, tx + 12, 305, rgb(115, 65, 30));
      d.ellipse(155, 315, 325, 355, rgb(35, 90, 185));
      for(let wx of [190, 240, 290]) d.rect(wx - 12, 325, wx + 12, 337, rgb(40, 145, 50));
      let ang = sinf(t * 2.4) * 0.85; let vx = flr(CENTER + sinf(ang) * 155); let vy = flr(120 + cosf(ang) * 155);
      d.line(CENTER, 120, vx, vy, rgb(175, 225, 110), 4);
      d.rect(vx - 7, vy - 12, vx + 7, vy + 14, rgb(60, 180, 60));
      d.ellipse(vx - 6, vy - 24, vx + 6, vy - 12, rgb(240, 190, 145));

}

// 49. DEF-PLANET
function game049(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      d.rect(115, 92, 365, 132, NONE, rgb(90, 140, 255), 2);
      d.rect(225, 92, 255, 132, NONE, rgb(255,255,255), 1);
      let scroll = flr(t * 220); let pts=[];
      for (let x = 0; x <= SIZE; x += 30) pts.push([(x), ( 355 - flr(fabsf(sinf((x + scroll) * 0.02)) * 55))]);
      d.polyline(pts, rgb(215, 140, 50), 2);
      let sy = flr(240 + sinf(t * 3) * 55);
      d.poly([[145, sy], [115, sy - 9], [115, sy + 9]], rgb(235, 240, 255));
      let lc = [rgb(255, 70, 70), rgb(255, 240, 70), rgb(70, 255, 240), rgb(240, 70, 255)][flr(t * 16) % 4];
      d.line(150, sy, 420, sy, lc, 3);

}

// 50. BRICK-OUT
function game050(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      { let  _arr = [[115, rgb(235, 50, 50)], [135, rgb(245, 145, 35)], [155, rgb(245, 230, 45)],
       [175, rgb(60, 215, 85)], [195, rgb(60, 145, 245)]]; for (let idx = 0; idx < _arr.length; idx++) { let [ry, col] = _arr[idx]; 
        for (let c = 0; c < 10; c++) {
          if ((idx + c + flr(t * 2)) % 11 == 0) continue;
          let x0 = 60 + c * 36;
          d.rect(x0, ry, x0 + 32, ry + 14, col);
        }
       } }
      let bx = 75 + flr(fabsf((fmodf((t * 270), (660))) - 330)); let by = 215 + flr(fabsf((fmodf((t * 310), (350))) - 175));
      d.rect(bx - 5, by - 5, bx + 5, by + 5, rgb(255,255,255));
      let px = fmaxf(95, fminf(385, bx));
      d.rect(px - 34, 392, px + 34, 404, rgb(60, 145, 245));

}

// 51. SPINACH-HEART
function game051(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(15, 20, 45));
      for(let fy of [165, 260, 355]) d.rect(65, fy, 415, fy + 10, rgb(195, 115, 55));
      for (let i = 0; i < 3; i++) {
        let hy = flr(110 + (fmodf((t * 75 + i * 95), (245)))); let hx = flr(150 + i * 90 + sinf(t * 4 + i) * 24);
        d.ellipse(hx - 10, hy - 8, hx, hy + 2, rgb(255, 90, 155));
        d.ellipse(hx, hy - 8, hx + 10, hy + 2, rgb(255, 90, 155));
        d.poly([[hx - 10, hy], [hx + 10, hy], [hx, hy + 12]], rgb(255, 90, 155));
      }
      let px = flr(CENTER + sinf(t * 2.1) * 110);
      d.rect(px - 10, 325, px + 10, 355, rgb(35, 90, 220));
      d.rect(px - 10, 315, px + 10, 325, rgb(255,255,255));

}

// 52. TOWER-GOLD
function game052(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(20, 16, 12));
      for(let x of [110, 195, 285, 370]) d.line(x, 95, x, 385, rgb(70, 115, 205), 6);
      for(let y of [120, 210, 300, 385]) d.line(110, y, 370, y, rgb(70, 115, 205), 6);
      d.ellipse(142, 148, 162, 168, NONE, rgb(255, 225, 50), 3);
      d.line(152, 168, 152, 188, rgb(255, 225, 50), 3);
      d.rect(315, 330, 345, 358, rgb(195, 120, 35), rgb(255, 230, 90), 2);
      let gx = flr(240 + sinf(t * 1.9) * 70);
      d.rect(gx - 11, 240, gx + 11, 268, rgb(245, 205, 45), rgb(140, 90, 10), 2);
      d.ellipse(230, 152, 256, 174, rgb(70, 225, 95));

}

// 53. PAINT-CAR
function game053(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(18, 22, 52));
      let scroll = flr(t * 140);
      for (let i = 0; i < 6; i++) {
        let bx = fmod_pos(i * 100 - flr(scroll / 3), SIZE + 100) - 50; let bh = 110 + (i % 3) * 35;
        d.rect(bx, 370 - bh, bx + 60, 370, rgb(35, 45, 85));
      }
      for(let fy of [210, 290, 370]) d.rect(0, fy, SIZE, fy + 10, rgb(235, 65, 65));
      d.rect(0, 370, 240, 380, rgb(245, 245, 255));
      let cy = 352 - flr(fabsf(sinf(t * 3)) * 75);
      d.rect(215, cy - 12, 265, cy + 10, rgb(245, 245, 255), rgb(60, 160, 255), 2);
      d.ellipse(220, cy + 4, 234, cy + 18, rgb(30, 30, 35));
      d.ellipse(246, cy + 4, 260, cy + 18, rgb(30, 30, 35));

}

// 54. STAR-SHOT
function game054(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(8, 8, 22));
      let scroll = flr(t * 160);
      for (let r = -1; r < 8; r++) {
        let ty = fmod_pos(r * 72 + scroll, SIZE + 72) - 72;
        for (let c = 0; c < 5; c++) {
          let tx = 70 + c * 80;
          d.rect(tx, ty, tx + 60, ty + 52, NONE, rgb(75, 95, 165), 2);
          d.ellipse(tx + 22, ty + 18, tx + 38, ty + 34, NONE, rgb(140, 160, 220), 1);
        }
      }
      let sx = flr(CENTER + sinf(t * 2.6) * 115);
      d.poly([[sx, 350], [sx - 18, 385], [sx + 18, 385]], rgb(240, 245, 255));
      for (let k = 0; k < 4; k++) {
        let ly = 345 - flr(fmodf((t * 520 + k * 90), (320)));
        d.rect(sx - 3, ly, sx + 3, ly + 16, rgb(255, 240, 80));
      }

}

// 55. KUNG-TOWER
function game055(d,t) {

      d.rect(0, 0, SIZE, 340, rgb(195, 170, 125));
      d.rect(0, 340, SIZE, SIZE, rgb(140, 95, 55));
      let scroll = flr(t * 90);
      for (let i = 0; i < 5; i++) {
        let px = fmod_pos(i * 125 - scroll, SIZE + 125) - 60;
        d.rect(px, 60, px + 24, 340, rgb(155, 45, 35));
        d.rect(px + 42, 130, px + 95, 210, rgb(60, 40, 30), rgb(95, 65, 40), 3);
      }
      let kick = flr(t * 4) % 2 == 0;
      d.ellipse(190, 260, 210, 280, rgb(255, 215, 175));
      d.rect(188, 280, 212, 315, rgb(245, 245, 245));
      d.line(200, 315, 192, 340, rgb(50, 90, 210), 6);
      d.line(210, 305, kick ? 248 : 212, kick ? 290 : 340, rgb(50, 90, 210), 6);
      let ex = 420 - flr(fmodf((t * 140), (200)));
      d.rect(ex - 10, 275, ex + 10, 340, rgb(155, 65, 210));

}

// 56. SLASH-MAZE
function game056(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(108, 94, 181));
      d.rect(48, 48, 432, 432, rgb(53, 40, 121));
      let step = 24; let shift = flr(t * 2.5);
      for (let r = 0; r < 16; r++) {
        for (let c = 0; c < 16; c++) {
          let x0 = 48 + c * step; let y0 = 48 + r * step;
          if (((r + shift) * 19 + c * 37 + (r + shift) * c) % 2 == 0)
            d.line(x0, y0, x0 + step, y0 + step, rgb(124, 112, 218), 3);
          else
            d.line(x0 + step, y0, x0, y0 + step, rgb(124, 112, 218), 3);
        }
      }

}

// 57. MOON-LAND
function game057(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      let white = rgb(235, 245, 255);
      d.polyline([[0,320],[85,290],[145,360],[200,360],[280,360],[335,305],[410,345],[480,310]], white, 2);
      d.line(200, 360, 280, 360, rgb(90, 255, 130), 4);
      let p = fmodf((t * 0.25), (1)); let lx = flr(CENTER + sinf(t * 1.2) * 35 * (1 - p)); let ly = flr(115 + p * 218);
      d.poly([[lx, ly - 16], [lx - 14, ly], [lx + 14, ly]], NONE, white, 2);
      d.line(lx - 10, ly, lx - 18, ly + 14, white, 2);
      d.line(lx + 10, ly, lx + 18, ly + 14, white, 2);
      if (flr(t * 10) % 2 == 0) d.poly([[lx - 6, ly + 2], [lx + 6, ly + 2], [lx, ly + 26]], NONE, rgb(255, 190, 60), 2);

}

// 58. LIGHT-CYCLE
function game058(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(4, 8, 22));
      for (let g = 60; g < SIZE; g += 40) {
        d.line(g, 0, g, SIZE, rgb(15, 35, 70), 1);
        d.line(0, g, SIZE, g, rgb(15, 35, 70), 1);
      }
      let p = fmodf((t * 0.4), (1)); let l1 = flr(p * 260);
      d.line(110, 340, 110, fmaxf(120, 340 - l1), rgb(40, 225, 255), 5);
      if (l1 > 220) d.line(110, 120, 110 + (l1 - 220) * 4, 120, rgb(40, 225, 255), 5);
      d.line(370, 140, 370, fminf(360, 140 + l1), rgb(255, 145, 35), 5);
      if (l1 > 220) d.line(370, 360, 370 - (l1 - 220) * 4, 360, rgb(255, 145, 35), 5);

}

// 59. GEM-DROP
function game059(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(18, 12, 28));
      let ox = 144; let oy = 72; let cell = 32;
      d.rect(ox - 4, oy - 4, ox + 6 * cell + 4, oy + 10 * cell + 4, rgb(8, 6, 16), rgb(210, 185, 110), 4);
      let gems = [rgb(245, 50, 75), rgb(255, 215, 45), rgb(55, 225, 115), rgb(65, 155, 255), rgb(215, 75, 245)];
      for (let r = 6; r < 10; r++) {
        for (let c = 0; c < 6; c++) {
          let cx = ox + c * cell + 16; let cy = oy + r * cell + 16;
          d.poly([[cx, cy - 12], [cx + 12, cy], [cx, cy + 12], [cx - 12, cy]], gems[(r * 2 + c) % 5], rgb(255,255,255), 1);
        }
      }
      let dy = oy + flr(((fmodf(t, 1.6)) / 1.6) * 140); let cx = ox + (1 + flr(t / 1.6) % 4) * cell + 16;
      for (let k = 0; k < 3; k++) {
        let cy = dy + k * cell;
        d.poly([[cx, cy - 12], [cx + 12, cy], [cx, cy + 12], [cx - 12, cy]], gems[(flr(t) + k) % 5], rgb(255,255,255), 1);
      }

}

// 60. DREAM-WING
function game060(d,t) {

      d.rect(0, 0, SIZE, 300, rgb(135, 215, 255));
      d.rect(0, 300, SIZE, SIZE, rgb(255, 165, 210));
      let scroll = flr(t * 110);
      for (let i = 0; i < 6; i++) {
        let cx = fmod_pos(i * 110 - scroll, SIZE + 110) - 55;
        d.ellipse(cx - 40, 275, cx + 40, 325, rgb(255, 200, 230));
        d.ellipse(cx - 25, 110 + (i % 2) * 35, cx + 25, 145 + (i % 2) * 35, rgb(255, 245, 160));
      }
      let oy = flr(210 + sinf(t * 2.8) * 55); let ox = 175; let wing = flr(t * 10) % 2 == 0 ? 14 : -6;
      d.poly([[ox - 6, oy - 14], [ox - 24, oy - 24 - wing], [ox + 4, oy - 12]], rgb(75, 235, 130));
      d.ellipse(ox - 18, oy - 15, ox + 18, oy + 15, rgb(255, 95, 115), rgb(255,255,255), 2);
      d.ellipse(ox + 2, oy - 8, ox + 14, oy + 4, rgb(255, 240, 70));
      let sx = ox + 25 + flr(fmodf((t * 360), (260)));
      d.ellipse(sx - 6, oy - 6, sx + 6, oy + 6, rgb(255, 255, 100));

}

// 61. WORLD-TREE
function game061(d,t) {

      d.rect(0, 0, SIZE, 275, rgb(70, 155, 245));
      d.rect(0, 275, SIZE, SIZE, rgb(60, 175, 70));
      d.rect(CENTER - 24, 175, CENTER + 24, 285, rgb(135, 90, 50));
      let glow = flr(sinf(t * 3) * 18);
      d.ellipse(CENTER - 115, 70, CENTER + 115, 200, rgb(45, 165, 85));
      d.ellipse(CENTER - 90, 85, CENTER + 90, 185, rgb(90, 210, 110));
      let rs = 14 + flr(fabsf(sinf(t * 4)) * 8);
      d.ellipse(CENTER - rs, 115 - rs, CENTER + rs, 115 + rs, rgb(255, 245, 150));
      for (let i = 0; i < 12; i++) {
        let a = t * 0.9 + i * 0.55;
        let ox = flr(CENTER + cosf(a) * (95 + (i % 3) * 30)); let oy = flr(145 + sinf(a * 1.4) * 55);
        d.ellipse(ox - 4, oy - 4, ox + 4, oy + 4, i % 2 == 0 ? rgb(255, 230 + glow, 120) : rgb(160, 235, 255));
      }
      let pcols = [rgb(110, 75, 195), rgb(50, 150, 220), rgb(225, 55, 65), rgb(70, 200, 130)];
      let bx = flr(fmodf((t * 65), ((SIZE + 180)))) - 90;
      { let idx = 0; for(let col of pcols) { 
        let px = bx - idx * 32; let py = 335 + (flr(t * 6 + idx) % 2 == 0 ? -3 : 0);
        d.rect(px - 8, py - 24, px + 8, py - 12, rgb(255, 215, 180));
        d.rect(px - 9, py - 12, px + 9, py + 4, col);
        d.rect(px - 8, py - 28, px + 8, py - 22, idx == 0 ? rgb(85, 55, 35) : col);
       idx++; } }
      let yx = flr(CENTER + sinf(t * 1.8) * 110); let yy = 390 + (flr(t * 8) % 2 == 0 ? -4 : 0);
      d.ellipse(yx - 10, yy - 18, yx + 10, yy + 4, rgb(245, 245, 250), rgb(170, 175, 190), 1);
      d.point(yx - 4, yy - 10, rgb(20, 20, 20));
      d.point(yx + 4, yy - 10, rgb(20, 20, 20));

}

// 62. SKY-SHIP
function game062(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(28, 78, 195));
      let sx = flr(t * 85);
      for (let i = 0; i < 5; i++) {
        let cx = fmod_pos(i * 150 - sx, SIZE + 160) - 80; let cy = 120 + (i % 3) * 110;
        d.ellipse(cx - 55, cy - 35, cx + 55, cy + 35, rgb(55, 165, 65));
        d.poly([[cx, cy - 22], [cx - 18, cy + 12], [cx + 18, cy + 12]], rgb(150, 115, 70));
      }
      let ay = flr(CENTER + sinf(t * 2.4) * 18);
      d.ellipse(CENTER - 26, ay + 42, CENTER + 26, ay + 56, rgb(15, 45, 120));
      d.poly([[CENTER + 34, ay], [CENTER - 26, ay - 16], [CENTER - 18, ay], [CENTER - 26, ay + 16]], rgb(210, 155, 75), rgb(255, 235, 180), 2);
      let pr = flr(t * 18) % 2 == 0 ? 24 : 8;
      d.line(CENTER - 4, ay - pr, CENTER - 4, ay + pr, rgb(240, 245, 255), 3);

}

// 63. SUBURB-RPG
function game063(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(105, 195, 95));
      let scroll = flr(t * 75);
      d.rect(0, 250, SIZE, 345, rgb(115, 115, 125));
      for (let i = 0; i < 6; i++) {
        let dx = fmod_pos(i * 95 - scroll, SIZE + 95) - 45;
        d.rect(dx, 294, dx + 42, 300, rgb(255, 230, 80));
      }
      let hc = [rgb(235, 95, 95), rgb(95, 165, 240), rgb(245, 210, 85)];
      for (let i = 0; i < 4; i++) {
        let hx = fmod_pos(i * 155 - scroll, SIZE + 155) - 75;
        d.rect(hx, 155, hx + 82, 235, rgb(245, 240, 225), rgb(60, 60, 70), 2);
        d.poly([[hx - 8, 155], [hx + 41, 112], [hx + 90, 155]], hc[i % 3]);
      }
      { let  _arr = [rgb(235, 50, 50), rgb(255, 140, 200), rgb(80, 140, 245)]; for (let idx = 0; idx < _arr.length; idx++) { let col = _arr[idx]; 
        let px = 260 - idx * 36; let py = 290 + (flr(t * 7 + idx) % 2 == 0 ? -3 : 0);
        d.rect(px - 9, py - 24, px + 9, py - 12, rgb(255, 215, 175));
        d.rect(px - 10, py - 28, px + 12, py - 22, col);
        d.rect(px - 9, py - 12, px + 9, py + 4, col);
       } }

}

// 64. TIME-GATE
function game064(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(6, 10, 28));
      for (let r = 190; r > 20; r -= 24) {
        let a = t * (2.5 - r * 0.008) * 180 / 3.14159265;
        d.arc(CENTER - r, CENTER - r, CENTER + r, CENTER + r, a, a + 250, rgb(60, 160 + (r % 80), 255), 4);
      }
      for (let i = 0; i < 16; i++) {
        let p = 1 - (fmodf((t * 0.6 + i * 0.0625), (1))); let a = i * 1.3 + t * 3;
        let px = CENTER + cosf(a) * (p * 195); let py = CENTER + sinf(a) * (p * 195);
        d.ellipse(px - 3, py - 3, px + 3, py + 3, rgb(210, 245, 255));
      }
      d.ellipse(CENTER - 18, CENTER - 18, CENTER + 18, CENTER + 18, rgb(220, 250, 255));

}

// 65. MORPH-CAVE
function game065(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(6, 4, 14));
      for (let bx = 40; bx < 440; bx += 28) {
        d.rect(bx, 110, bx + 26, 136, rgb(70, 55, 125), rgb(120, 95, 185), 1);
        d.rect(bx, 355, bx + 26, 381, rgb(70, 55, 125), rgb(120, 95, 185), 1);
      }
      let mx = flr(CENTER + sinf(t * 2.3) * 130); let my = 342;
      d.ellipse(mx - 12, my - 12, mx + 12, my + 12, rgb(235, 65, 45), rgb(255, 215, 60), 3);
      let ex = flr(CENTER + cosf(t * 1.5) * 95); let ey = flr(220 + sinf(t * 2.8) * 35);
      d.ellipse(ex - 26, ey - 20, ex + 26, ey + 14, rgb(75, 215, 145), rgb(180, 255, 210), 2);
      for(let ox of [-10, 0, 10]) d.ellipse(ex + ox - 5, ey - 8, ex + ox + 5, ey + 2, rgb(245, 60, 75));

}

// 66. BLUE-BUSTER
function game066(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(18, 28, 65));
      let scroll = flr(t * 110);
      for (let bx = -fmod_pos(scroll, 40); bx < SIZE + 40; bx += 40) d.rect(bx, 340, bx + 38, 380, rgb(90, 125, 185), rgb(180, 215, 255), 2);
      let rx = 165; let ry = 340 - flr(fabsf(sinf(t * 2.8)) * 70);
      d.ellipse(rx - 13, ry - 36, rx + 13, ry - 14, rgb(45, 120, 245));
      d.rect(rx - 6, ry - 30, rx + 10, ry - 18, rgb(255, 215, 180));
      d.rect(rx - 10, ry - 14, rx + 10, ry, rgb(70, 190, 255));
      for (let k = 0; k < 3; k++) {
        let lx = rx + 20 + flr(fmodf((t * 380 + k * 95), (270)));
        d.ellipse(lx - 7, ry - 20, lx + 7, ry - 10, rgb(255, 240, 70));
      }

}

// 67. CASTLE-WHIP
function game067(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(18, 12, 34));
      d.ellipse(285, 85, 365, 165, rgb(245, 235, 180));
      d.rect(0, 345, SIZE, SIZE, rgb(85, 70, 90));
      for (let bx = 0; bx < SIZE; bx += 32) d.rect(bx, 345, bx + 30, 368, NONE, rgb(45, 35, 50), 2);
      let hx = 175;
      d.rect(hx - 10, 305, hx + 10, 345, rgb(185, 115, 55));
      d.ellipse(hx - 8, 289, hx + 8, 305, rgb(255, 210, 175));
      if (flr(t * 3.5) % 2 == 0) d.line(hx + 10, 315, hx + 115, 315, rgb(235, 210, 145), 4);
      let bx = SIZE - flr(fmodf((t * 150), ((SIZE + 60)))); let by = 290 + flr(sinf(t * 8) * 24); let fl = flr(t * 12) % 2 == 0 ? 12 : -6;
      d.poly([[bx, by], [bx - 16, by - fl], [bx + 16, by - fl]], rgb(195, 70, 215));

}

// 68. SPREAD-RUN
function game068(d,t) {

      d.rect(0, 0, SIZE, 280, rgb(20, 75, 45));
      d.rect(0, 280, SIZE, SIZE, rgb(25, 65, 155));
      d.rect(0, 290, SIZE, 312, rgb(155, 95, 50), rgb(90, 50, 20), 2);
      let sx = 155; let sy = 290;
      d.rect(sx - 8, sy - 24, sx + 8, sy, rgb(55, 125, 245));
      d.ellipse(sx - 7, sy - 36, sx + 7, sy - 22, rgb(255, 210, 175));
      for (let k = -2; k <= 2; k++) {
        let dist = fmodf((t * 320), (260)); let a = k * 0.22;
        let bx = sx + 14 + cosf(a) * dist; let by = sy - 18 + sinf(a) * dist;
        d.ellipse(bx - 6, by - 6, bx + 6, by + 6, rgb(255, 65, 55), rgb(255, 235, 120), 2);
      }

}

// 69. SPIN-LOOP
function game069(d,t) {

      d.rect(0, 0, SIZE, 340, rgb(65, 155, 255));
      for (let gx = 0; gx < SIZE; gx += 32)
        for (let gy = 340; gy < SIZE; gy += 32)
          d.rect(gx, gy, gx + 32, gy + 32, ((gx / 32 + gy / 32) % 2 == 0) ? rgb(185, 105, 45) : rgb(135, 70, 25));
      d.rect(0, 330, SIZE, 348, rgb(55, 205, 65));
      d.ellipse(CENTER - 95, 145, CENTER + 95, 335, NONE, rgb(175, 100, 45), 18);
      for(let ad of [210, 245, 270, 295, 330]) {
        let a = ad * 3.14159265 / 180; let rx = CENTER + cosf(a) * 82; let ry = 240 + sinf(a) * 82;
        d.ellipse(rx - 7, ry - 7, rx + 7, ry + 7, NONE, rgb(255, 225, 40), 3);
      }
      let ang = t * 5.2; let sx = CENTER + cosf(ang) * 82; let sy = 240 + sinf(ang) * 82;
      d.ellipse(sx - 15, sy - 15, sx + 15, sy + 15, rgb(35, 95, 245), rgb(180, 220, 255), 2);

}

// 70. WAVE-FIGHT
function game070(d,t) {

      d.rect(0, 0, SIZE, 320, rgb(215, 125, 65));
      d.rect(0, 320, SIZE, SIZE, rgb(175, 145, 100));
      d.rect(70, 95, 220, 112, rgb(245, 220, 40), rgb(255,255,255), 2);
      d.rect(260, 95, 410, 112, rgb(245, 220, 40), rgb(255,255,255), 2);
      d.rect(115, 260, 145, 320, rgb(245, 245, 245));
      d.rect(120, 242, 140, 260, rgb(255, 210, 175));
      d.rect(120, 242, 140, 247, rgb(235, 40, 40));
      let hx = 160 + flr(fmodf((t * 240), (210)));
      d.ellipse(hx - 18, 268, hx + 18, 300, rgb(70, 195, 255), rgb(220, 250, 255), 3);
      let jump = flr(fabsf(sinf(t * 2.5)) * 75);
      d.rect(335, 260 - jump, 365, 320 - jump, rgb(230, 50, 50));
      d.rect(340, 242 - jump, 360, 260 - jump, rgb(255, 210, 175));

}

// 71. KIKORI-AXE
function game071(d,t) {

      d.rect(0, 0, SIZE, 345, rgb(45, 115, 210));
      d.rect(0, 345, SIZE, SIZE, rgb(45, 155, 55));
      let trees = [115, 240, 365]; let cc = fmodf(t, 4.0); let falling = cc > 3.1;
      { let idx = 0; for(let tx of trees) { 
        if (idx == 1 && falling) {
          let tilt = (cc - 3.1) * 110;
          d.line(tx, 345, tx + tilt, 175 + tilt * 0.4, rgb(135, 80, 35), 26);
          d.ellipse(tx + tilt - 48, 125 + tilt * 0.4, tx + tilt + 48, 205 + tilt * 0.4, rgb(35, 145, 45));
        } else {
          d.rect(tx - 15, 170, tx + 15, 345, rgb(135, 80, 35));
          d.ellipse(tx - 52, 110, tx + 52, 195, rgb(35, 145, 45));
          if (idx == 1) {
            let cut = flr((cc / 3.1) * 14);
            d.poly([[tx - 15, 298], [tx - 15 + cut, 306], [tx - 15, 314]], rgb(45, 115, 210));
          }
        }
       idx++; } }
      let kx = 192; let ky = 345; let sw = flr(t * 6) % 2 == 0;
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
      let sy = 185 + flr(fmodf((t * 85), (155))); let sx = 345 + flr(sinf(t * 8) * 10);
      d.polyline([[sx - 10, sy], [sx, sy + 6], [sx + 10, sy]], rgb(245, 225, 55), 4);
      let bx = flr(fmodf((t * 115), ((SIZE + 60)))) - 30; let by = 105 + flr(sinf(t * 5) * 12); let fl = flr(t * 10) % 2 == 0 ? 8 : -6;
      d.polyline([[bx - 12, by - fl], [bx, by], [bx + 12, by - fl]], rgb(245, 245, 255), 3);

}

// 72. CODE-PEGS
function game072(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(32, 24, 20));
      d.rect(105, 70, 375, 415, rgb(95, 62, 42), rgb(165, 115, 75), 4);
      let pegs = [rgb(235, 50, 55), rgb(50, 145, 245), rgb(250, 220, 45), rgb(55, 215, 90), rgb(245, 245, 250), rgb(225, 85, 225)];
      let step = flr(t * 1.2) % 8 + 1;
      for (let row = 0; row < 7; row++) {
        let y = 105 + row * 44;
        for (let col = 0; col < 4; col++) {
          let x = 140 + col * 42;
          if (row < step) d.ellipse(x - 13, y - 13, x + 13, y + 13, pegs[(row * 3 + col * 2 + flr(t / 8)) % 6], rgb(25, 20, 15), 2);
          else d.ellipse(x - 7, y - 7, x + 7, y + 7, rgb(45, 28, 18));
        }
        for (let k = 0; k < 4; k++) {
          let hx = 315 + (k % 2) * 18; let hy = y - 8 + flr(k / 2) * 16;
          if (row < step) d.ellipse(hx - 5, hy - 5, hx + 5, hy + 5, (row + k) % 2 == 0 ? rgb(240, 45, 45) : rgb(245, 245, 245));
          else d.ellipse(hx - 3, hy - 3, hx + 3, hy + 3, rgb(45, 28, 18));
        }
      }

}

// 73. BOT-CHAT
function game073(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0, 12, 4));
      let gr = rgb(80, 255, 110); let dim = rgb(35, 130, 50);
      let lines = flr(t * 1.8) % 9 + 2;
      for (let i = 0; i < lines; i++) {
        let y = 95 + i * 32; let el = i % 2 == 0;
        d.rect(75, y, 85, y + 14, el ? gr : dim);
        let w = 140 + (fmodf((i * 67), (165)));
        if (i == lines - 1) w = flr(w * (fmodf((t * 1.8), (1))));
        d.rect(98, y + 2, 98 + w, y + 12, el ? gr : rgb(140, 255, 160));
      }
      if (flr(t * 4) % 2 == 0) {
        let cy = 95 + (lines - 1) * 32; let cw = flr(180 * (fmodf((t * 1.8), (1))));
        d.rect(98 + cw, cy, 110 + cw, cy + 16, gr);
      }

}

// 74. SABO-PARA
function game074(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      let hx = flr(fmodf((t * 130), ((SIZE + 100)))) - 50;
      d.rect(hx - 22, 98, hx + 22, 112, rgb(255, 85, 210));
      d.line(hx - 28, 92, hx + 28, 92, rgb(255,255,255), 2);
      for (let i = 0; i < 3; i++) {
        let px = 110 + i * 130; let py = flr(125 + (fmodf((t * 55 + i * 90), (245))));
        d.pieslice(px - 16, py - 18, px + 16, py + 6, 180, 360, rgb(90, 235, 255));
        d.line(px - 12, py - 6, px, py + 8, rgb(220, 220, 220), 1);
        d.line(px + 12, py - 6, px, py + 8, rgb(220, 220, 220), 1);
        d.rect(px - 4, py + 8, px + 4, py + 20, rgb(255,255,255));
      }
      let ang = (-90 + sinf(t * 2.2) * 65) * 3.14159265 / 180;
      d.rect(CENTER - 28, 385, CENTER + 28, 415, rgb(80, 240, 90));
      d.pieslice(CENTER - 22, 365, CENTER + 22, 405, 180, 360, rgb(255, 230, 60));
      d.line(CENTER, 385, CENTER + cosf(ang) * 42, 385 + sinf(ang) * 42, rgb(255,255,255), 5);
      let dist = 45 + fmodf((t * 320), (240));
      d.ellipse(CENTER + cosf(ang) * dist - 4, 385 + sinf(ang) * dist - 4, CENTER + cosf(ang) * dist + 4, 385 + sinf(ang) * dist + 4, rgb(255, 90, 90));

}

// 75. ROBO-WIRE
function game075(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(10, 8, 22));
      d.rect(95, 95, 385, 385, NONE, rgb(120, 190, 255), 6);
      d.rect(140, 150, 200, 195, rgb(220, 80, 190), rgb(255,255,255), 2);
      d.rect(140, 280, 200, 325, rgb(80, 195, 245), rgb(255,255,255), 2);
      d.rect(275, 215, 335, 260, rgb(245, 195, 50), rgb(255,255,255), 2);
      let s1 = flr(t * 4) % 2 == 0 ? rgb(255, 70, 70) : rgb(90, 40, 40);
      let s2 = flr(t * 4 + 1) % 2 == 0 ? rgb(255, 70, 70) : rgb(90, 40, 40);
      d.line(95, 172, 140, 172, s1, 4);
      d.polyline([[200, 172], [240, 172], [240, 230], [275, 230]], s1, 4);
      d.line(95, 302, 140, 302, s2, 4);
      d.polyline([[200, 302], [240, 302], [240, 248], [275, 248]], s2, 4);
      d.line(335, 238, 385, 238, flr(t * 2) % 2 == 0 ? rgb(255, 240, 80) : rgb(80, 80, 40), 5);
      if (flr(t * 2) % 2 == 0) d.poly([[388, 226], [425, 238], [388, 250]], rgb(255, 150, 40));

}

// 76. PIXEL-TOWN
function game076(d,t) {

      d.rect(0, 0, SIZE, 270, rgb(108, 94, 181));
      d.rect(0, 270, SIZE, SIZE, rgb(154, 103, 89));
      d.rect(80, 155, 190, 270, rgb(184, 199, 111), rgb(40, 40, 40), 2);
      d.rect(290, 140, 400, 270, rgb(112, 164, 178), rgb(40, 40, 40), 2);
      let a1x = flr(165 + sinf(t * 1.4) * 35); let a2x = flr(315 + cosf(t * 1.2) * 35);
      for(let [ax, col] of [[a1x, rgb(220, 75, 75)], [a2x, rgb(85, 195, 95)]]) {
        d.ellipse(ax - 12, 255, ax + 12, 279, rgb(235, 195, 155), rgb(0,0,0), 2);
        d.rect(ax - 11, 279, ax + 11, 318, col, rgb(0,0,0), 2);
        d.line(ax - 6, 318, ax - 8, 345, rgb(35, 35, 55), 5);
        d.line(ax + 6, 318, ax + 8, 345, rgb(35, 35, 55), 5);
      }
      let bx = flr(t * 0.8) % 2 == 0 ? a1x : a2x;
      d.roundRect(bx - 48, 200, bx + 48, 240, 10, rgb(255,255,255), rgb(0,0,0), 2);
      d.rect(bx - 34, 214, bx + 28, 222, rgb(50, 50, 60));

}

// 77. ALIEN-PIT
function game077(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(70, 145, 65));
      for(let p of [[110,130,195,185],[285,130,370,185],[110,295,195,350],[285,295,370,350]]) d.ellipse(p[0], p[1], p[2], p[3], rgb(20, 20, 25));
      let neck = flr(fabsf(sinf(t * 2.5)) * 24); let ex = flr(CENTER + sinf(t * 1.1) * 75); let ey = 250 - (flr(t * 0.8) % 2 == 0 ? neck : 0);
      d.rect(ex - 14, ey, ex + 14, ey + 28, rgb(155, 105, 55));
      d.rect(ex - 5, ey - 10 - neck, ex + 5, ey, rgb(155, 105, 55));
      d.rect(ex - 14, ey - 24 - neck, ex + 14, ey - 10 - neck, rgb(155, 105, 55));
      d.ellipse(ex - 9, ey - 20 - neck, ex - 3, ey - 14 - neck, rgb(120, 210, 255));
      d.ellipse(ex + 3, ey - 20 - neck, ex + 9, ey - 14 - neck, rgb(120, 210, 255));

}

// 78. ONE-ON-ONE
function game078(d,t) {

      d.rect(0, 0, SIZE, 185, rgb(35, 45, 75));
      d.rect(0, 185, SIZE, SIZE, rgb(215, 165, 95));
      d.rect(330, 115, 390, 175, rgb(245, 245, 250), rgb(220, 40, 40), 3);
      d.line(312, 162, 345, 162, rgb(245, 95, 35), 5);
      let p1x = flr(170 + sinf(t * 2) * 55);
      d.rect(p1x - 10, 260, p1x + 10, 315, rgb(225, 45, 55));
      d.ellipse(p1x - 9, 240, p1x + 9, 258, rgb(125, 75, 45));
      d.rect(265, 265, 285, 320, rgb(45, 165, 65));
      d.ellipse(266, 245, 284, 263, rgb(245, 210, 175));
      let p = fmodf((t * 0.85), (1)); let bx = flr(p1x + (328 - p1x) * p); let by = flr(260 - sinf(p * 3.14159265) * 140 - p * 90);
      d.ellipse(bx - 10, by - 10, bx + 10, by + 10, rgb(240, 115, 30), rgb(40, 20, 0), 2);

}

// 79. PRINCE-JUMP
function game079(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(45, 34, 28));
      d.rect(0, 330, 205, 365, rgb(155, 130, 105), rgb(70, 55, 45), 2);
      d.rect(285, 330, SIZE, 365, rgb(155, 130, 105), rgb(70, 55, 45), 2);
      let fh = 16 + flr(sinf(t * 14) * 5);
      d.rect(140, 225, 148, 255, rgb(110, 70, 35));
      d.poly([[136, 225], [152, 225], [144, 225 - fh]], rgb(255, 195, 45));
      for (let sx = 210; sx < 285; sx += 16) d.poly([[sx, 410], [sx + 8, 375], [sx + 16, 410]], rgb(195, 205, 215));
      let p = fmodf((t * 0.75), (1)); let px = flr(85 + p * 310);
      let jump = (p >= 0.3 && p <= 0.7) ? flr(sinf(((p - 0.3) / 0.4) * 3.14159265) * 75) : 0; let py = 330 - jump;
      d.rect(px - 8, py - 34, px + 8, py - 12, rgb(245, 245, 250));
      d.ellipse(px - 7, py - 46, px + 7, py - 32, rgb(240, 200, 165));
      d.line(px - 4, py - 12, px - 10, py, rgb(185, 160, 120), 4);
      d.line(px + 4, py - 12, px + 10, py, rgb(185, 160, 120), 4);

}

// 80. TILE-WORLD
function game080(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      let tile = 28; let ox = 68; let oy = 72; let sx = flr(t * 2);
      for (let r = 0; r < 10; r++) {
        for (let c = 0; c < 10; c++) {
          let x0 = ox + c * tile; let y0 = oy + r * tile; let h = fmod_pos((c + sx) * 13 + r * 29, 11);
          let col = h < 2 ? rgb(40, 90, 220) : h < 5 ? rgb(30, 130, 45) : h == 6 ? rgb(140, 140, 150) : rgb(65, 185, 70);
          d.rect(x0, y0, x0 + tile, y0 + tile, col);
        }
      }
      let cx = ox + 154; let cy = oy + 154;
      d.rect(cx - 8, cy - 10, cx + 8, cy + 10, rgb(255,255,255), rgb(220, 40, 40), 2);
      d.rect(68, 362, 412, 416, NONE, rgb(210, 210, 220), 2);
      for (let k = 0; k < 3; k++) d.rect(82, 372 + k * 14, 240 + (k % 2) * 80, 380 + k * 14, rgb(120, 240, 130));

}

// 81. CIRCUS-POP
function game081(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      let cols = [rgb(255, 235, 60), rgb(80, 240, 110), rgb(80, 195, 255)];
      for (let r = 0; r < 3; r++) {
        let spd = r % 2 == 0 ? 55 : -65;
        for (let i = 0; i < 9; i++) {
          let bx = flr(fmod_pos(i * 58 + t * spd, SIZE + 40)) - 20; let by = 95 + r * 28;
          d.ellipse(bx - 10, by - 10, bx + 10, by + 10, cols[r]);
        }
      }
      let sx = flr(CENTER + sinf(t * 1.4) * 90); let tilt = flr(t * 2) % 2 == 0 ? 14 : -14;
      d.line(sx - 38, 385 + tilt, sx + 38, 385 - tilt, rgb(245, 245, 255), 5);
      d.poly([[sx, 385], [sx - 12, 405], [sx + 12, 405]], rgb(235, 65, 65));
      let py = flr(370 - fabsf(sinf(t * 2.6)) * 255); let px = flr(CENTER + cosf(t * 1.3) * 110);
      d.ellipse(px - 8, py - 8, px + 8, py + 8, rgb(255,255,255));
      d.line(px - 12, py + 8, px + 12, py + 8, rgb(255, 120, 180), 4);

}

// 82. LCD-WATCH
function game082(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(175, 185, 155));
      let ink = rgb(30, 35, 28); let ghost = rgb(158, 168, 140);
      d.rect(55, 75, 425, 405, NONE, ink, 4);
      let step = flr(t * 4.5) % 8;
      { let  _arr = [85, 120, 155]; for (let idx = 0; idx < _arr.length; idx++) { let r = _arr[idx]; 
        for (let k = 0; k < 8; k++) {
          let a = (195 + k * 21) * 3.14159265 / 180; let bx = CENTER + cosf(a) * r; let by = 330 + sinf(a) * r;
          d.ellipse(bx - 8, by - 8, bx + 8, by + 8, fmodf((k + idx * 3), (8)) == step ? ink : ghost);
        }
       } }
      d.ellipse(CENTER - 18, 255, CENTER + 18, 291, ink);
      d.rect(CENTER - 16, 291, CENTER + 16, 355, ink);
      let ay = step % 2 == 0 ? 305 : 325;
      d.line(CENTER - 16, 305, CENTER - 80, ay, ink, 9);
      d.line(CENTER + 16, 305, CENTER + 80, ay, ink, 9);

}

// 83. POW-PIPE
function game083(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      for(let fy of [165, 255, 355]) {
        d.rect(45, fy, 200, fy + 12, rgb(80, 190, 245));
        d.rect(280, fy, 435, fy + 12, rgb(80, 190, 245));
      }
      d.rect(140, 210, 340, 222, rgb(80, 190, 245));
      d.rect(CENTER - 18, 290, CENTER + 18, 322, flr(t * 4) % 2 == 0 ? rgb(255, 240, 80) : rgb(70, 145, 255), rgb(255,255,255), 2);
      d.rect(45, 110, 95, 150, rgb(45, 195, 65));
      d.rect(385, 110, 435, 150, rgb(45, 195, 65));
      let jump = flr(fabsf(sinf(t * 3.2)) * 55);
      d.rect(165, 325 - jump, 185, 355 - jump, rgb(235, 45, 45));
      d.rect(295, 325, 315, 355, rgb(55, 210, 70));
      let kx = flr(CENTER + sinf(t * 1.8) * 75);
      d.ellipse(kx - 14, 192, kx + 14, 210, rgb(65, 225, 85));

}

// 84. PIXEL-BALL
function game084(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(55, 175, 65));
      d.poly([[CENTER, 125], [365, 240], [CENTER, 355], [115, 240]], rgb(195, 140, 75));
      d.poly([[CENTER, 165], [320, 240], [CENTER, 315], [160, 240]], rgb(55, 175, 65));
      d.ellipse(CENTER - 14, 226, CENTER + 14, 254, rgb(195, 140, 75));
      for(let [bx, by] of [[CENTER, 125], [365, 240], [CENTER, 355], [115, 240]]) d.rect(bx - 7, by - 7, bx + 7, by + 7, rgb(255,255,255));
      let ph = fmodf((t * 0.7), (1));
      let bx = 0, by = 0;
      if (ph < 0.45) { bx = CENTER; by = flr(240 + (ph / 0.45) * 115); }
      else { let p = (ph - 0.45) / 0.55; bx = flr(CENTER + p * 120); by = flr(355 - p * 270); }
      d.ellipse(bx - 5, by - 5, bx + 5, by + 5, rgb(255,255,255));
      d.rect(CENTER - 8, 224, CENTER + 8, 244, rgb(245, 245, 255));
      d.rect(CENTER - 24, 342, CENTER - 8, 364, rgb(235, 55, 55));

}

// 85. RED-FLEET
function game085(d,t) {

      d.rect(0, 0, SIZE, 300, rgb(16, 22, 58));
      d.rect(0, 300, SIZE, SIZE, rgb(70, 95, 155));
      let scroll = flr(t * 95);
      for (let i = 0; i < 7; i++) {
        let cx = fmod_pos(i * 95 - scroll, SIZE + 100) - 50;
        d.ellipse(cx - 48, 278, cx + 48, 326, rgb(145, 165, 210));
      }
      for(let [bx, by, sc] of [[255, 185, 1.0], [155, 145, 0.75], [165, 235, 0.75]]) {
        let yy = by + flr(sinf(t * 2.5 + bx) * 8); let w = flr(36 * sc); let h = flr(15 * sc);
        d.poly([[bx + w, yy], [bx - w, yy - h], [bx - flr(w / 2), yy], [bx - w, yy + h]], rgb(210, 45, 55), rgb(255, 210, 120), 2);
        d.rect(bx - 8, yy - h - 8, bx + 8, yy - h + 4, rgb(240, 240, 245));
      }

}

// 86. FRAGILE-CAVE
function game086(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(12, 8, 20));
      d.rect(45, 165, 210, 185, rgb(70, 130, 225));
      d.rect(265, 235, 435, 255, rgb(70, 130, 225));
      d.rect(45, 345, 435, 365, rgb(70, 130, 225));
      d.line(235, 110, 235, 345, rgb(235, 205, 120), 4);
      let ph = fmodf((t * 0.6), (1));
      if (ph < 0.75) {
        let px = flr(105 + (ph / 0.75) * 105); let py = 165;
        d.rect(px - 8, py - 24, px + 8, py, rgb(245, 95, 75));
        d.ellipse(px - 9, py - 34, px + 9, py - 20, rgb(255, 230, 50));
      } else if (flr(t * 14) % 2 == 0) {
        d.rect(215, 225, 245, 238, rgb(255, 230, 50));
      }
      let gx = flr(330 + sinf(t * 2.4) * 45); let gy = flr(175 + cosf(t * 2) * 25);
      d.ellipse(gx - 14, gy - 14, gx + 14, gy + 14, rgb(130, 215, 255));

}

// 87. SAMURAI-MAP
function game087(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(18, 45, 110));
      let  provs = [
        [105,305,145,345],[145,275,195,315],[195,255,245,295],[245,235,295,275],
        [295,210,345,250],[325,165,375,210],[345,115,395,165],[225,295,275,335]
      ];
      let conq = flr(t * 1.1) % (provs.length + 1);
      { let idx = 0; for(let p of provs) { d.rect(p[0], p[1], p[2], p[3], idx < conq ? rgb(225, 55, 55) : rgb(75, 165, 75), rgb(235, 235, 220), 2); idx++; } }
      d.rect(85, 375, 395, 422, rgb(0,0,0), rgb(235, 215, 145), 2);
      for (let i = 0; i < 4; i++) d.rect(105 + i * 72, 390, 155 + i * 72, 406, rgb(235, 235, 220));

}

// 88. BUMP-KNIGHT
function game088(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(55, 165, 65));
      d.rect(0, 185, SIZE, 225, rgb(45, 115, 235));
      d.rect(210, 185, 270, 225, rgb(175, 125, 65));
      for(let [tx, ty] of [[115, 125], [345, 130], [125, 310], [355, 320]]) d.ellipse(tx - 24, ty - 24, tx + 24, ty + 24, rgb(25, 105, 35));
      let jx = flr(CENTER + sinf(t * 2.5) * 85); let jy = 285;
      d.rect(jx - 10, jy - 12, jx + 10, jy + 12, rgb(235, 55, 55), rgb(245, 245, 255), 2);
      let sx = flr(CENTER - sinf(t * 2.5) * 65);
      d.ellipse(sx - 12, jy - 8, sx + 12, jy + 12, rgb(110, 245, 95));
      d.rect(295, 88, 395, 102, rgb(235, 50, 50), rgb(255,255,255), 2);

}

// 89. PUSH-BOX
function game089(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(28, 26, 32));
      let cell = 44; let ox = 108; let oy = 108;
      for (let r = 0; r < 6; r++) {
        for (let c = 0; c < 6; c++) {
          let x0 = ox + c * cell; let y0 = oy + r * cell;
          if (r == 0 || r == 5 || c == 0 || c == 5) d.rect(x0 + 2, y0 + 2, x0 + cell - 2, y0 + cell - 2, rgb(175, 85, 55), rgb(95, 40, 25), 2);
          else d.rect(x0, y0, x0 + cell, y0 + cell, rgb(70, 68, 78));
        }
      }
      let gx = ox + 4 * cell + 22; let gy = oy + 3 * cell + 22;
      d.ellipse(gx - 9, gy - 9, gx + 9, gy + 9, rgb(235, 75, 85));
      let push = flr(fmodf((t * 1.2), (3))) * cell; let bx = ox + 2 * cell + push; let by = oy + 3 * cell;
      d.rect(bx + 4, by + 4, bx + cell - 4, by + cell - 4, rgb(215, 165, 75), rgb(120, 80, 30), 3);
      d.line(bx + 6, by + 6, bx + cell - 6, by + cell - 6, rgb(140, 95, 35), 2);
      let px = bx - cell + 22; let py = by + 22;
      d.ellipse(px - 12, py - 12, px + 12, py + 12, rgb(70, 160, 245));

}

// 90. MYSTERY-ADV
function game090(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      d.rect(70, 75, 410, 275, rgb(35, 45, 75), rgb(230, 230, 240), 3);
      d.rect(185, 105, 295, 195, rgb(15, 25, 55), rgb(210, 210, 220), 2);
      d.ellipse(255, 118, 278, 141, rgb(245, 235, 160));
      d.rect(140, 220, 340, 272, rgb(135, 85, 45), rgb(80, 45, 20), 2);
      let mx = flr(240 + sinf(t * 2) * 95); let my = flr(185 + cosf(t * 1.5) * 45);
      d.ellipse(mx - 14, my - 14, mx + 14, my + 14, NONE, rgb(255, 230, 80), 3);
      d.line(mx + 10, my + 10, mx + 24, my + 24, rgb(255, 230, 80), 4);
      d.rect(70, 292, 410, 405, rgb(0,0,0), rgb(230, 230, 240), 3);
      let lines = flr(t * 2.5) % 4 + 1;
      for (let i = 0; i < lines; i++) d.rect(92, 310 + i * 22, 360 - (i % 2) * 55, 322 + i * 22, rgb(235, 235, 245));

}

// 91. TOP-GP
function game091(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(35, 135, 55));
      let scroll = flr(t * 320);
      d.rect(120, 0, 360, SIZE, rgb(48, 50, 58));
      d.line(124, 0, 124, SIZE, rgb(245, 245, 245), 4);
      d.line(356, 0, 356, SIZE, rgb(245, 245, 245), 4);
      for (let y = -40; y < SIZE + 40; y += 48) {
        let ly = y + fmod_pos(scroll, 48);
        d.rect(CENTER - 3, ly, CENTER + 3, ly + 22, rgb(255, 225, 60));
      }
      let wy = fmod_pos(flr(scroll / 2), SIZE + 120) - 60;
      d.ellipse(150, wy, 230, wy + 45, rgb(70, 175, 255));
      { let  _arr = [[175, rgb(60, 140, 255)], [305, rgb(255, 215, 50)]]; for (let idx = 0; idx < _arr.length; idx++) { let [rx, col] = _arr[idx]; 
        let ry = fmod_pos(flr(t * 180) + idx * 240, SIZE + 80) - 40;
        d.rect(rx - 14, ry - 22, rx + 14, ry + 22, col, rgb(20, 20, 20), 2);
       } }
      let px = flr(CENTER + sinf(t * 2.4) * 75); let py = 355;
      d.rect(px - 14, py - 24, px + 14, py + 24, rgb(235, 35, 45), rgb(255,255,255), 2);
      d.rect(px - 20, py - 14, px - 13, py - 2, rgb(15, 15, 15));
      d.rect(px + 13, py - 14, px + 20, py - 2, rgb(15, 15, 15));

}

// 92. WALL-CANNON
function game092(d,t) {

      d.rect(0, 0, 300, SIZE, rgb(55, 145, 65));
      d.rect(300, 0, SIZE, SIZE, rgb(30, 85, 195));
      d.rect(95, 130, 255, 350, NONE, rgb(185, 175, 155), 16);
      d.rect(145, 205, 205, 275, rgb(205, 190, 160), rgb(95, 85, 70), 3);
      for(let cy of [165, 240, 315]) {
        d.ellipse(220, cy - 10, 240, cy + 10, rgb(40, 40, 45));
        d.line(230, cy, 252, cy, rgb(25, 25, 30), 6);
      }
      let sy = flr(240 + sinf(t * 1.5) * 90);
      d.poly([[345, sy], [405, sy], [392, sy + 20], [358, sy + 20]], rgb(140, 80, 40));
      d.poly([[375, sy - 26], [375, sy], [398, sy - 8]], rgb(245, 245, 245));
      let p = fmodf((t * 1.1), (1)); let bx = flr(252 + p * 120); let by = flr(240 + (sy - 240) * p - sinf(p * 3.14159265) * 45);
      d.ellipse(bx - 5, by - 5, bx + 5, by + 5, rgb(255, 235, 90));
      if (p > 0.9) d.ellipse(355, sy - 15, 395, sy + 25, rgb(255, 140, 40));

}

// 93. ROLL-SLOPE
function game093(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(12, 16, 32));
      for (let i = 0; i < 6; i++) {
        let yOff = 95 + i * 44;
        for (let j = 0; j < 5; j++) {
          let cx = 120 + j * 56 + (i % 2) * 28; let cy = yOff;
          d.poly([[cx, cy - 18], [cx + 28, cy], [cx, cy + 18], [cx - 28, cy]], (i + j) % 2 == 0 ? rgb(85, 155, 205) : rgb(65, 125, 175), rgb(180, 225, 255), 1);
        }
      }
      let p = fmodf((t * 0.55), (1)); let mx = flr(130 + p * 210 + sinf(t * 5) * 18); let my = flr(115 + p * 235);
      d.ellipse(mx - 10, my + 8, mx + 12, my + 16, rgb(15, 25, 45));
      d.ellipse(mx - 14, my - 14, mx + 14, my + 14, rgb(55, 145, 255), rgb(220, 245, 255), 2);
      d.ellipse(mx - 7, my - 8, mx - 2, my - 3, rgb(255,255,255));

}

// 94. FANTASY-RUN
function game094(d,t) {

      let h = 215;
      d.rect(0, 0, SIZE, h, rgb(225, 130, 175));
      d.rect(0, 0, SIZE, 120, rgb(120, 95, 205));
      let ph = t * 12;
      for (let y = h; y < SIZE; y += 6) {
        let p = (y - h) / (SIZE - h); let ri = flr(ph + 6 / (p + 0.08));
        let c1 = ri % 2 == 0 ? rgb(65, 210, 85) : rgb(35, 155, 55);
        let c2 = ri % 2 == 0 ? rgb(35, 155, 55) : rgb(65, 210, 85);
        d.rect(0, y, SIZE, y + 6, c1);
        for(let k of [-2, 0, 2]) {
          let x0 = flr(CENTER + (k - 0.5) * (40 + p * 180)); let x1 = flr(CENTER + (k + 0.5) * (40 + p * 180));
          d.rect(x0, y, x1, y + 6, c2);
        }
      }
      let p = fmodf((t * 0.8), (1)); let oy = flr(h + powf(p, 1.7) * 145); let ox = flr(CENTER + 35 + powf(p, 1.4) * 140); let s = flr(8 + p * 42);
      d.rect(ox - flr(s / 2), oy - s * 2, ox + flr(s / 2), oy, rgb(235, 210, 170), rgb(120, 90, 60), 2);
      let hx = flr(CENTER + sinf(t * 2.2) * 85); let hy = flr(315 + cosf(t * 2.8) * 35);
      d.rect(hx - 12, hy - 22, hx + 12, hy + 16, rgb(235, 45, 55));
      d.ellipse(hx - 9, hy - 36, hx + 9, hy - 18, rgb(255, 215, 175));
      let lp = fmodf((t * 3.5), (1)); let lx = flr(hx + (CENTER - hx) * lp); let ly = flr(hy - 8 + (h - hy) * lp); let lr = fmaxf(3, flr(14 * (1 - lp)));
      d.ellipse(lx - lr, ly - lr, lx + lr, ly + lr, rgb(255, 245, 120));

}

// 95. JET-LOCK
function game095(d,t) {

      let roll = sinf(t * 1.4) * 0.42; let dy = flr(tanf(roll) * 260);
      d.poly([[0, 0], [SIZE, 0], [SIZE, CENTER + dy], [0, CENTER - dy]], rgb(70, 155, 245));
      d.poly([[0, CENTER - dy], [SIZE, CENTER + dy], [SIZE, SIZE], [0, SIZE]], rgb(25, 75, 175));
      let ex = flr(CENTER + cosf(t * 2) * 90); let ey = flr(175 + sinf(t * 1.7) * 45);
      d.poly([[ex, ey - 10], [ex - 18, ey + 8], [ex + 18, ey + 8]], rgb(195, 200, 210));
      d.rect(ex - 22, ey - 18, ex + 22, ey + 18, NONE, flr(t * 6) % 2 == 0 ? rgb(255, 50, 50) : rgb(80, 255, 120), 2);
      let mp = fmodf((t * 1.6), (1)); let mx = flr(CENTER + (ex - CENTER) * mp); let my = flr(340 + (ey - 340) * mp);
      d.line(CENTER, 340, mx, my, rgb(245, 245, 255), fmaxf(2, flr(8 * (1 - mp))));
      let jx = flr(CENTER + sinf(t * 1.4) * 55); let jy = 345;
      d.poly([[jx, jy - 26], [jx - 56, jy + 12], [jx - 14, jy + 18], [jx + 14, jy + 18], [jx + 56, jy + 12]], rgb(210, 215, 225), rgb(70, 75, 85), 2);
      let fc = flr(t * 16) % 2 == 0 ? rgb(255, 185, 45) : rgb(255, 95, 30);
      d.ellipse(jx - 16, jy + 12, jx - 4, jy + 26, fc);
      d.ellipse(jx + 4, jy + 12, jx + 16, jy + 26, fc);

}

// 96. BEAT-DOG
function game096(d,t) {

      d.rect(0, 0, SIZE, 310, rgb(255, 220, 95));
      d.rect(0, 310, SIZE, SIZE, rgb(210, 140, 70));
      d.rect(60, 105, 420, 145, rgb(35, 35, 45), rgb(255,255,255), 3);
      let bc = [rgb(255, 85, 115), rgb(90, 185, 255), rgb(85, 235, 125), rgb(245, 130, 225)];
      for (let i = 0; i < 5; i++) {
        let ix = 95 + i * 68; let r = flr(t * 3.5) % 5 == i ? 14 : 10;
        d.ellipse(ix - r, 125 - r, ix + r, 125 + r, bc[i % 4], rgb(255,255,255), 2);
      }
      let b = flr(fabsf(sinf(t * 7)) * 18);
      d.rect(140, 255 - b, 180, 315 - b, rgb(70, 150, 245), rgb(20, 20, 20), 2);
      d.ellipse(142, 215 - b, 178, 255 - b, rgb(215, 165, 105), rgb(20, 20, 20), 2);
      d.pieslice(138, 195 - b, 182, 235 - b, 180, 360, rgb(255, 115, 40), rgb(20, 20, 20), 2);
      let b2 = 18 - b;
      d.rect(295, 245 - b2, 340, 315 - b2, rgb(245, 245, 250), rgb(20, 20, 20), 2);
      d.ellipse(292, 195 - b2, 343, 245 - b2, rgb(240, 195, 115), rgb(20, 20, 20), 2);
      d.poly([[318, 165 - b2], [308, 198 - b2], [328, 198 - b2]], rgb(65, 195, 75));

}

// 97. LINE-LINK
function game097(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(178, 192, 152));
      let ink = rgb(30, 38, 28); let cols = 5; let rows = 7; let cw = 56; let ch = 44; let ox = CENTER - (cols * cw) / 2; let oy = 88;
      d.rect(ox - 4, oy - 4, ox + cols * cw + 4, oy + rows * ch + 4, NONE, ink, 4);
      let flash = (fmodf(t, 3.5)) > 2.7; let shift = flr(t / 3.5);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          let x0 = ox + c * cw; let y0 = oy + r * ch;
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
      let cx0 = ox + (flr(t * 2) % cols) * cw;
      d.rect(cx0 + 2, oy + 2 * ch + 2, cx0 + cw - 2, oy + 4 * ch - 2, NONE, ink, 4);

}

// 98. COURT-RALLY
function game098(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(45, 155, 65));
      d.poly([[125, 115], [355, 115], [415, 385], [65, 385]], rgb(55, 175, 75), rgb(255,255,255), 3);
      d.line(95, 240, 385, 240, rgb(245, 245, 250), 5);
      let p = fmodf((t * 0.9), (2)); let prog = p < 1 ? p : 2 - p;
      let bx = flr(CENTER + sinf(t * 1.6) * 75); let by = flr(125 + prog * 240);
      d.rect(bx - 10, 100, bx + 10, 126, rgb(235, 55, 55));
      d.rect(bx - 12, 355, bx + 12, 388, rgb(55, 115, 245));
      let arc = flr(sinf(prog * 3.14159265) * 28);
      d.ellipse(bx - 5, by - 5 - arc, bx + 5, by + 5 - arc, rgb(255, 240, 60));

}

// 99. RED-TREASURE
function game099(d,t) {

      d.rect(0, 0, SIZE, SIZE, rgb(0,0,0));
      let rb = rgb(255, 25, 25); let rm = rgb(165, 10, 10); let rd = rgb(75, 0, 0);
      for (let x = 60; x < 420; x += 72) d.rect(x, 125, x + 48, 275, rd, rm, 2);
      let scroll = flr(t * 95);
      for (let gx = -fmod_pos(scroll, 36); gx < SIZE + 36; gx += 36) d.rect(gx, 335, gx + 34, 375, rm, rb, 2);
      d.rect(310, 295, 360, 335, rd, rb, 3);
      d.line(310, 312, 360, 312, rb, 2);
      let wx = flr(145 + fabsf(sinf(t * 1.8)) * 95); let wy = 335 - flr(fabsf(sinf(t * 3.6)) * 55);
      d.rect(wx - 16, wy - 36, wx + 16, wy, rb);
      d.rect(wx - 12, wy - 48, wx + 14, wy - 34, rm, rb, 2);

}

// 100. FACE-FISH
function game100(d,t) {

      d.rect(0, 0, SIZE, 360, rgb(18, 68, 88));
      d.rect(0, 360, SIZE, SIZE, rgb(135, 115, 80));
      for(let wx of [95, 130, 355, 390]) d.line(wx, 360, wx + flr(sinf(t * 2.2 + wx) * 14), 220, rgb(45, 145, 75), 8);
      for (let i = 0; i < 8; i++) {
        let by = 355 - flr(fmodf((t * 70 + i * 48), (280))); let bx = 345 + flr(sinf(t * 4 + i) * 12);
        d.ellipse(bx - 5, by - 5, bx + 5, by + 5, NONE, rgb(175, 235, 255), 2);
      }
      let fx = flr(CENTER + sinf(t * 1.1) * 45); let fy = flr(245 + cosf(t * 1.7) * 22); let tail = flr(sinf(t * 8) * 10);
      d.poly([[fx + 36, fy], [fx + 76, fy - 24 + tail], [fx + 76, fy + 24 + tail]], rgb(125, 165, 155));
      d.ellipse(fx - 46, fy - 30, fx + 46, fy + 30, rgb(145, 185, 175), rgb(70, 105, 100), 2);
      d.ellipse(fx - 42, fy - 24, fx + 2, fy + 24, rgb(225, 195, 165));
      d.line(fx - 34, fy - 12, fx - 22, fy - 12, rgb(55, 45, 40), 2);
      d.line(fx - 16, fy - 12, fx - 4, fy - 12, rgb(55, 45, 40), 2);
      d.ellipse(fx - 31, fy - 8, fx - 25, fy - 2, rgb(25, 25, 30));
      d.ellipse(fx - 13, fy - 8, fx - 7, fy - 2, rgb(25, 25, 30));
      let mh = flr(t * 5) % 2 == 0 ? 6 : 2;
      d.ellipse(fx - 26, fy + 8 - mh, fx - 12, fy + 8 + mh, rgb(155, 65, 65));
      if (flr(t * 0.7) % 2 == 0) {
        d.roundRect(fx - 95, fy - 82, fx + 25, fy - 42, 10, rgb(245, 245, 250), rgb(30, 40, 50), 2);
        d.rect(fx - 78, fy - 66, fx + 6, fy - 58, rgb(50, 60, 70));
      }

}


const faces=["SPACE-DUEL", "FALL-BLOCK", "TINY-HOUSE", "SKY-ZAPPER", "BRO-JUMP", "GOLD-RUN", "PIN-MAKER", "DOT-BITE", "UFO-INV", "ROCK-VEC", "HERO-WALK", "HORI-HORI", "KAERU-GO", "STAR-SWARM", "F1-CURVE", "BIKE-JUMP", "ASCII-DUN", "TANK-3D", "CITY-DEF", "LIFE-CELL", "WIRE-MAZE", "TENNIS-72", "BLAST-GUY", "LASER-JET", "BAR-BOUNCE", "CLIMB-UP", "HOUSE-BOUNCE", "ICE-JUMP", "CUBE-HOP", "SNAKE-8BIT", "APE-BARREL", "BALLOON-FLY", "SWORD-ROOM", "SMOKE-FLAG", "ELEV-SPY", "MOON-BUGGY", "WEB-3D", "BURGER-DROP", "MUSH-BUG", "BELL-WING", "DOJO-KICK", "CHOP-RESCUE", "STAR-3D", "BEACH-CAR", "SLIME-POP", "ICE-PUSH", "LANCE-BIRD", "JUNGLE-VINE", "DEF-PLANET", "BRICK-OUT", "SPINACH-HEART", "TOWER-GOLD", "PAINT-CAR", "STAR-SHOT", "KUNG-TOWER", "SLASH-MAZE", "MOON-LAND", "LIGHT-CYCLE", "GEM-DROP", "DREAM-WING", "WORLD-TREE", "SKY-SHIP", "SUBURB-RPG", "TIME-GATE", "MORPH-CAVE", "BLUE-BUSTER", "CASTLE-WHIP", "SPREAD-RUN", "SPIN-LOOP", "WAVE-FIGHT", "KIKORI-AXE", "CODE-PEGS", "BOT-CHAT", "SABO-PARA", "ROBO-WIRE", "PIXEL-TOWN", "ALIEN-PIT", "ONE-ON-ONE", "PRINCE-JUMP", "TILE-WORLD", "CIRCUS-POP", "LCD-WATCH", "POW-PIPE", "PIXEL-BALL", "RED-FLEET", "FRAGILE-CAVE", "SAMURAI-MAP", "BUMP-KNIGHT", "PUSH-BOX", "MYSTERY-ADV", "TOP-GP", "WALL-CANNON", "ROLL-SLOPE", "FANTASY-RUN", "JET-LOCK", "BEAT-DOG", "LINE-LINK", "COURT-RALLY", "RED-TREASURE", "FACE-FISH"];
const games=[game001,game002,game003,game004,game005,game006,game007,game008,game009,game010,game011,game012,game013,game014,game015,game016,game017,game018,game019,game020,game021,game022,game023,game024,game025,game026,game027,game028,game029,game030,game031,game032,game033,game034,game035,game036,game037,game038,game039,game040,game041,game042,game043,game044,game045,game046,game047,game048,game049,game050,game051,game052,game053,game054,game055,game056,game057,game058,game059,game060,game061,game062,game063,game064,game065,game066,game067,game068,game069,game070,game071,game072,game073,game074,game075,game076,game077,game078,game079,game080,game081,game082,game083,game084,game085,game086,game087,game088,game089,game090,game091,game092,game093,game094,game095,game096,game097,game098,game099,game100];