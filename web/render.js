'use strict';
function brush(c){
 const paint=(f,o,w=1)=>{if(f!=null){c.fillStyle=f;c.fill()}if(o!=null){c.strokeStyle=o;c.lineWidth=w;c.stroke()}};
 function oval(x,y,X,Y,a=0,b=360){c.ellipse((x+X)/2,(y+Y)/2,Math.abs(X-x)/2,Math.abs(Y-y)/2,0,a*Math.PI/180,b*Math.PI/180)}
 function path(p){c.beginPath();for(let pt of p)c.lineTo(pt[0],pt[1])}
 return {
 rect(x,y,X,Y,f,o,w){c.beginPath();c.rect(x,y,X-x,Y-y);paint(f,o,w)},
 roundRect(x,y,X,Y,r,f,o,w){c.beginPath();if(c.roundRect)c.roundRect(x,y,X-x,Y-y,r);else c.rect(x,y,X-x,Y-y);paint(f,o,w)},
 line(x,y,X,Y,o,w){c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);paint(null,o,w)},
 ellipse(x,y,X,Y,f,o,w){c.beginPath();oval(x,y,X,Y);paint(f,o,w)},
 poly(p,f,o,w){path(p);c.closePath();paint(f,o,w)},
 polyline(p,o,w){path(p);paint(null,o,w)},
 arc(x,y,X,Y,a,b,o,w){c.beginPath();oval(x,y,X,Y,a,b);paint(null,o,w)},
 pieslice(x,y,X,Y,a,b,f,o,w){c.beginPath();c.moveTo((x+X)/2,(y+Y)/2);oval(x,y,X,Y,a,b);c.closePath();paint(f,o,w)},
 point(x,y,f){c.fillStyle=f;c.fillRect(x,y,2,2)}
 }
}
function render(canvas,index,t,date){
 const c=canvas.getContext('2d'),d=brush(c);
 c.save();c.scale(canvas.width/480,canvas.height/480);c.lineJoin='round';c.lineCap='round';
 c.beginPath();c.arc(240,240,239,0,Math.PI*2);c.clip();c.fillStyle='#000';c.fillRect(0,0,480,480);
 games[index](d,t);
 if(date){
 c.translate(240,240);
 function stick(a,r,R,color,w){
  c.save();c.rotate(a*Math.PI/30);d.line(0,-r,0,-R,'#06070ce0',w+4);d.line(0,-r,0,-R,color,w);c.restore()
 }
 for(let i=0;i<60;i++)stick(i,i%5?228:215,232,i%5?'#ffffff88':'#fff6df',i%5?1:4);
 let sec=date.getSeconds(),m=date.getMinutes()+sec/60;
 stick(date.getHours()*5+m/12,-17,120,'#fff8e7',9);
 stick(m,-21,174,'#fff8e7',6);
 stick(sec,-30,199,'#ff604c',3);
 d.ellipse(-10,-10,10,10,'#ff604c','#111',3);d.ellipse(-4,-4,4,4,'#fff2db');
 }
 c.restore()
}
