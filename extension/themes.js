'use strict';
// name, background, glow, panel, key, ink, muted, border, display, digit, dormant, primary, primary ink
const palettes=[
 ['オリジナル','101317','272e35','161b21','292e35','f6f2e7','b1bac4','464c53','081310','92f6ce','10251f','ffca52','221900'],
 ['アンバー','160f09','3b2b1d','251b13','3b2a1d','fff1ce','d9b589','785532','1c1004','ffb53c','341f09','ffae32','2a1600'],
 ['グリーン端末','020b07','102c1d','0b2114','0e311f','c7ffbf','8fc798','33764f','031307','76ff79','102b16','8bf595','002b14'],
 ['ミッドナイト','04091d','172f58','101c38','192e55','eef7ff','adcaec','375883','04122a','73d6ff','102444','6fc6ff','031d40'],
 ['ネオン','190826','3f1755','270f37','411755','fff2ff','e9b5f9','78498a','140720','51ffef','1f2036','ff81cd','340421'],
 ['深夜の赤','050202','1f0808','130606','280b0b','f7856e','d46855','79362d','0f0101','ff563b','2b0907','dc4934','180000'],
 ['アイボリー','efe7d6','fffcf3','fcf7eb','fffaf0','362d23','695942','c3b8a2','e6dec9','3b4533','dbd4bf','984734','ffffff'],
 ['ミント','cfebe2','effff8','f1fcf7','e6fcf4','123f37','36645c','87b5ab','dbf3e7','005e51','cfe9de','046555','ffffff'],
 ['さくら','f6dfe6','fff6f8','fff5f7','fff1f5','58283b','824959','d4a1b2','fbe9ef','932749','f2dbe3','ab3157','ffffff'],
 ['空色','d4e9ff','f5fbff','f4faff','edf6ff','123654','396184','8eb4d3','e4f4ff','124e9b','d8e8f8','165ca6','ffffff'],
 ['モノクロ','eceeef','ffffff','fafafa','ffffff','151619','494b52','a1a4a9','f8f8f8','18191b','ebebeb','18191b','ffffff'],
 ['ブラック','000000','000000','090909','141414','f5f5f5','bdbdbd','464646','000000','efefef','121212','e8e8e8','111111']
];
const themeKeys=['base','glow','surface','key','ink','muted','line','screen','led','dim','primary','contrast'];
let themeColors;
function setColors(el,i){
 const colors=palettes[i].slice(1).map(v=>'#'+v);
 themeKeys.forEach((key,j)=>el.style.setProperty('--'+key,colors[j]));
 return colors
}
function chooseTheme(i){
 if(!Number.isInteger(i)||!palettes[i])i=0;
 pref.theme=i;
 themeColors=setColors(document.body,i);
 document.body.style.colorScheme=i>=6&&i<=10?'light':'dark';
 document.body.classList.toggle('classic',i===0);
 document.querySelector('meta[name="theme-color"]').content=themeColors[0];
 $('themeButton').title=palettes[i][0];
 Array.from($('swatches').children).forEach((el,j)=>el.setAttribute('aria-pressed',i===j));
 if(typeof ClockDevice!=='undefined')ClockDevice.setTheme(i,themeColors[0],themeColors[8],themeColors[10],themeColors[11],themeColors[7]);
 if(lastTime)digitClock(lastTime)
}
function themeInit(){
 palettes.forEach(([name],i)=>{
  const b=document.createElement('button');setColors(b,i);
  b.innerHTML='<span class="sample" aria-hidden="true"><em>12:34</em><i></i></span><span>'+name+'</span>';
  b.onclick=()=>{chooseTheme(i);save();$('themes').close()};
  $('swatches').appendChild(b)
 });
 chooseTheme(typeof ClockDevice!=='undefined'?ClockDevice.theme():pref.theme);
 $('themeButton').onclick=()=>{$('themes').showModal();$('swatches').children[pref.theme].focus()}
}
