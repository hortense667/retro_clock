// Replace this adapter in a native shell. Browser scheduling is foreground only.
const platform=(()=>{
 let wake=null, keep=false, audio=null, timer=null,active=[], due=0,job=null;
 const notes=[[523,659,784,1047,784,659],[880,1320,880,1320],[988,988,0,740,740],[523,784,1047,1319],[262,330,392,523,659,784,1047,1319],[1480,1175,880,659,440],[392,523,659,784,659,1047],[660,880,660,988,880,1175]];
 async function display(value){
  keep=value;
  if(!keep){if(wake)await wake.release();wake=null;return false}
  if(wake&&!wake.released)return true;
  try{wake=await navigator.wakeLock.request('screen');wake.onrelease=()=>{if(!wake||wake.released)screenState(false)};return true}catch(e){return false}
 }
 function silence(){clearInterval(timer);for(let o of active)try{o.stop()}catch(e){}active=[]}
 async function unlock(){
  if(!audio)audio=new(window.AudioContext||window.webkitAudioContext)();
  await audio.resume();if(audio.state!=='running')throw Error('audio')
 }
 function sound(idx,vol,repeat){
  silence();
  function play(){
   active=active.filter(o=>!o.done);
   notes[idx].forEach((freq,i)=>{
    if(!freq)return;
    const o=audio.createOscillator(),g=audio.createGain(),start=audio.currentTime+i*(idx===3?.28:.135);
    o.type=idx===3?'sine':idx===2?'triangle':'square';o.frequency.value=freq;
    g.gain.setValueAtTime(.0001,start);g.gain.linearRampToValueAtTime(vol/100*(idx===3?.38:.13),start+.01);
    g.gain.exponentialRampToValueAtTime(.0001,start+(idx===3?.7:.13));o.connect(g).connect(audio.destination);
    o.start(start);o.stop(start+1);o.onended=()=>{o.done=true;o.disconnect();g.disconnect()};active.push(o)
   })
  }play();if(repeat)timer=setInterval(play,1800)
 }
 function check(){if(due&&Date.now()>=due){const late=Date.now()-due;due=0;job(late)}}
 setInterval(check,250);
 document.addEventListener('visibilitychange',async()=>{if(!document.hidden){check();if(keep)screenState(await display(true))}});
 return {display,unlock,sound,silence,schedule(when,fn){due=when;job=fn},battery:async fn=>{
  try{let b=await navigator.getBattery();b.onlevelchange=b.onchargingchange=()=>fn(Math.round(b.level*100),b.charging);b.onlevelchange()}catch(e){}
 }}
})();
