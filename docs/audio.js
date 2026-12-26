(()=>{
 const dock=document.querySelector('#music'),toggle=dock.querySelector('button'),volume=dock.querySelector('input'),title=dock.querySelector('span');
 const tracks={prism:'첫 등교',origin:'인형의 밤'};
 const cache=new Map();
 let ctx,master,current,world=document.body.dataset.world,enabled=true,request=0,started=false;
 try{enabled=localStorage.prismBgm!=='off';volume.value=localStorage.prismVolume||'48'}catch{}
 function label(status){
  const active=!!current&&enabled&&ctx?.state==='running';
  toggle.setAttribute('aria-pressed',String(active));
  toggle.setAttribute('aria-label',(active?'배경음악 끄기':'배경음악 켜기')+' · '+tracks[world]);
  title.textContent=status||(active?tracks[world]:'BGM 꺼짐');
 }
 function load(key){
  if(!cache.has(key))cache.set(key,fetch('audio/'+key+'.mp3').then(r=>{
   if(!r.ok)throw Error('audio');
   return r.arrayBuffer()
  }).then(b=>ctx.decodeAudioData(b)).catch(err=>{cache.delete(key);throw err}));
  return cache.get(key)
 }
 function fade(time,slow=false){
  request++;
  if(!current)return;
  const {node,amp}=current,now=ctx.currentTime;
  amp.gain.cancelScheduledValues(now);
  amp.gain.setValueAtTime(amp.gain.value,now);
  amp.gain.linearRampToValueAtTime(0,now+time);
  if(slow)node.playbackRate.exponentialRampToValueAtTime(.32,now+time);
  node.stop(now+time+.03);current=null
 }
 async function play(){
  if(!enabled)return;
  const id=++request;
  try{
   if(!ctx){
    ctx=new (window.AudioContext||window.webkitAudioContext)();
    master=ctx.createGain();master.connect(ctx.destination);
    master.gain.value=volume.value/100;
    ctx.onstatechange=()=>label()
   }
   const resume=ctx.resume();
   if(current){await resume;label();return}
   label('준비 중');
   const [buffer]=await Promise.all([load(world),resume]);
   if(id!==request||!enabled)return;
   const node=ctx.createBufferSource(),amp=ctx.createGain();
   node.buffer=buffer;node.loop=true;node.connect(amp);amp.connect(master);
   node.onended=()=>{node.disconnect();amp.disconnect()};
   amp.gain.setValueAtTime(0,ctx.currentTime);
   amp.gain.linearRampToValueAtTime(1,ctx.currentTime+1.15);
   node.start();current={node,amp};label()
  }catch{if(id===request)label('다시 재생')}
 }
 toggle.onclick=()=>{
  if(current&&ctx.state==='running'){enabled=false;fade(.2);label()}
  else{enabled=true;started=true;play()}
  try{localStorage.prismBgm=enabled?'on':'off'}catch{}
 };
 volume.oninput=()=>{
  if(master)master.gain.setTargetAtTime(volume.value/100,ctx.currentTime,.03);
  try{localStorage.prismVolume=volume.value}catch{}
 };
 document.addEventListener('click',e=>{
  if(started||dock.contains(e.target)||!e.isTrusted)return;
  started=true;play()
 },true);
 window.addEventListener('dollfall',()=>{
  fade(2.2,true);
  if(ctx&&enabled)load('origin').catch(()=>{})
 });
 window.addEventListener('worldchange',e=>{
  fade(.55);world=e.detail;label();if(started)play()
 });
 label()
})();
