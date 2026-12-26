const panels=document.querySelector('#panels'),meter=document.querySelector('.meter i'),resume=document.querySelector('#resume');
const key='prism-episode-0';
let saved=0;
try{saved=Number(localStorage.getItem(key))}catch{}
if(saved>.006&&saved<.997){
 resume.hidden=false;resume.textContent='이어보기 · '+Math.round(saved*100)+'%';
 resume.onclick=()=>window.scrollTo(0,panels.offsetTop+saved*panels.offsetHeight-innerHeight*.5)
}
let pending=false;
function update(){
 pending=false;
 const ratio=Math.min(1,Math.max(0,(scrollY+innerHeight*.5-panels.offsetTop)/panels.offsetHeight));
 meter.style.transform='scaleX('+ratio+')';
 if(ratio>0&&scrollY>100){try{localStorage.setItem(key,String(ratio))}catch{}}
}
function refresh(){if(!pending){pending=true;requestAnimationFrame(update)}}
addEventListener('scroll',refresh,{passive:true});addEventListener('resize',refresh);refresh()
