'use strict';
const $=id=>document.getElementById(id),pad=n=>String(n).padStart(2,'0');
let pref={index:49,auto:true,stars:[],at:'07:00',tone:0,vol:55,interval:5,rings:3,rotate:true};
try{Object.assign(pref,JSON.parse(localStorage.getItem('retro100-v1')||'{}'))}catch(e){}
function save(){try{localStorage.setItem('retro100-v1',JSON.stringify(pref))}catch(e){}}
let start=performance.now(),lastFrame=-100,minuteKey=Math.floor(Date.now()/60000),lastTime='',onlyStars=false,armed=false,count=0,toastTimer;
function notify(msg){$('toast').textContent=msg;clearTimeout(toastTimer);toastTimer=setTimeout(()=>$('toast').textContent='',3200)}
function selectFace(n){
 pref.index=(n+100)%100;start=performance.now();save();$('title').textContent=faces[pref.index];$('number').textContent='#'+String(pref.index+1).padStart(3,'0');
 $('star').textContent=pref.stars.includes(pref.index)?'★':'☆';$('auto').classList.toggle('on',pref.auto);$('auto').textContent=pref.auto?'自動 1分':'固定中';$('auto').setAttribute('aria-pressed',pref.auto);
}
themeInit();
selectFace(pref.index);
function digitClock(time){
 const c=$('digital').getContext('2d');c.clearRect(0,0,804,166);$('digital').setAttribute('aria-label',time);
 const codes=['abcdef','bc','abdeg','abcdg','bcfg','acdfg','acdefg','abc','abcdefg','abcdfg'];
 function segment(x,y,r,lit){
  c.save();c.translate(x,y);c.rotate(r);c.fillStyle=lit?themeColors[8]:themeColors[9];c.beginPath();
  for(let [X,Y] of [[-33,0],[-25,-7],[25,-7],[33,0],[25,7],[-25,7]])c.lineTo(X,Y);c.closePath();c.fill();c.restore()
 }
 let x=2;
 for(let ch of time){
  if(ch===':'){c.fillStyle=themeColors[8];for(let y of [44,105])c.fillRect(x+12,y,14,14);x+=50;continue}
  c.save();c.translate(x+52,83);let k=0;
  for(let [X,Y,r] of [[0,-74,0],[38,-37,1],[38,37,1],[0,74,0],[-38,37,1],[-38,-37,1],[0,0,0]])segment(X,Y,r*Math.PI/2,codes[Number(ch)].includes('abcdefg'[k++]));
  c.restore();x+=117
 }
}
function frame(now){
 requestAnimationFrame(frame);
 if(now-lastFrame<32)return;lastFrame=now;
 let d=new Date(),key=Math.floor(d.getTime()/60000);
 if(key!==minuteKey){minuteKey=key;if(pref.auto&&!$('list').open)selectFace(pref.index+1)}
 let time=[d.getHours(),d.getMinutes(),d.getSeconds()].map(pad).join(':');
 if(time!==lastTime){lastTime=time;digitClock(time);$('day').textContent=d.getFullYear()+'.'+pad(d.getMonth()+1)+'.'+pad(d.getDate())+'  '+['SUN','MON','TUE','WED','THU','FRI','SAT'][d.getDay()]}
 if(!document.querySelector('dialog[open]'))render($('dial'),pref.index,Math.max(0,now-start)/1000,d)
}
requestAnimationFrame(frame);
$('prev').onclick=()=>selectFace(pref.index-1);$('next').onclick=()=>selectFace(pref.index+1);
$('shuffle').onclick=()=>selectFace(pref.index+1+Math.floor(Math.random()*99));
$('auto').onclick=()=>{pref.auto=!pref.auto;selectFace(pref.index)};
$('star').onclick=()=>{let i=pref.index;pref.stars=pref.stars.includes(i)?pref.stars.filter(n=>n!==i):pref.stars.concat(i);save();$('star').textContent=pref.stars.includes(i)?'★':'☆'};
let point=null;
$('face').onpointerdown=e=>{point=e.clientX;$('face').setPointerCapture(e.pointerId)};
$('face').onclick=e=>{selectFace(pref.index+(e.detail&&point!=null&&e.clientX-point>35?-1:1));point=null};
function gallery(){
 $('filter').classList.toggle('on',onlyStars);$('grid').textContent='';
 faces.forEach((name,i)=>{
  if(onlyStars&&!pref.stars.includes(i))return;
  let b=document.createElement('button'),c=document.createElement('canvas');c.width=c.height=220;
  b.append(c,(pref.stars.includes(i)?'★ ':'')+String(i+1).padStart(3,'0')+' '+name);
  if(i===pref.index)b.className='on';
  b.onclick=()=>{selectFace(i);$('list').close()};$('grid').append(b);render(c,i,2.25)
 });
 if(!$('grid').children.length)$('grid').textContent='文字盤の横の☆で登録できます。';
 $('list').scrollTop=0
}
$('gallery').onclick=()=>{gallery();$('list').showModal()};$('filter').onclick=()=>{onlyStars=!onlyStars;gallery()};
$('help').onclick=()=>$('about').showModal();
document.querySelectorAll('[data-close]').forEach(b=>b.onclick=()=>b.closest('dialog').close());
$('full').onclick=()=>{document.body.classList.add('solo');ClockDevice.full(true)};
$('exit').onclick=()=>{document.body.classList.remove('solo');ClockDevice.full(false)};
function handleBack(){
 const d=document.querySelector('dialog[open]');if(d){d.close();return true}
 if(document.body.classList.contains('solo')){$('exit').click();return true}
 return false
}
document.onkeydown=e=>{if(document.querySelector('dialog[open]'))return;if(e.key==='Escape')$('exit').click();if(e.key==='ArrowRight')$('next').click();if(e.key==='ArrowLeft')$('prev').click()};
function screenState(v){$('awake').classList.toggle('on',v);$('awake').setAttribute('aria-pressed',v)}
$('awake').onclick=async()=>{let v=!$('awake').classList.contains('on'),ok=await platform.display(v);screenState(ok);if(v&&!ok)notify('この環境では常時点灯を利用できません')};
platform.battery((n,charging)=>$('battery').textContent=(charging?'⚡ ':'BAT ')+n+'%');
function options(id,items){for(let [i,x] of items.entries())$(id).add(new Option(x+(id==='interval'?'分':id==='rings'?'回':''),id==='tone'?i:x))}
options('tone',['RETRO CHIME','ARCADE BEEP','WAKE PULSE','SOFT BELL','COIN','LASER','LEVEL UP','FANFARE']);options('interval',[1,3,5,10,15,20,30]);options('rings',[1,2,3,4,5,10]);
const fields=['at','tone','vol','interval','rings'];
$('alarm').onclick=()=>{for(let id of fields)$(id).value=pref[id];$('rotate').checked=pref.rotate;$('settings').showModal()};
$('settings').onclose=()=>platform.silence();
$('test').onclick=()=>ClockDevice.test(+$('tone').value,+$('vol').value);
$('access').onclick=()=>ClockDevice.permission();
$('showFull').onclick=()=>ClockDevice.allowFull();
function syncNative(){
 Object.assign(pref,JSON.parse(ClockDevice.config()));
 screenState(ClockDevice.awake());
 const status=ClockDevice.status();
 $('alarmLabel').textContent=status;$('alarm').classList.toggle('active',status!=='OFF');
 $('showFull').hidden=ClockDevice.canFull();
}
$('form').onsubmit=e=>{
 e.preventDefault();
 const o={rotate:$('rotate').checked};
 for(const k of fields)o[k]=k==='at'?$('at').value:+$(k).value;
 const r=ClockDevice.enable(JSON.stringify(o));
 if(r==='permission'){$('warning').textContent='通知と正確なアラームを許可し、再度保存してください。';ClockDevice.permission();return}
 if(r!=='ok'&&r!=='mute'){$('warning').textContent=r;return}
 $('settings').close();syncNative();save();
 notify(r==='mute'?'端末のアラーム音量がゼロです。音量を上げてください。':'毎日 '+pref.at+' に予約しました')
};
$('disable').onclick=()=>{ClockDevice.disable();$('settings').close();syncNative()};
syncNative();
setInterval(()=>{if(!document.hidden){if(ClockDevice.ringing())ClockDevice.showAlarm();else if(!$('settings').open)syncNative()}},1500);
