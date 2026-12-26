const stage=$('#stage'),reduce=matchMedia('(prefers-reduced-motion: reduce)');
function present(mode,html,finish){
 stage.className=mode;
 stage.setAttribute('aria-label',mode==='spring'?'프리즘 입학 허가서':'유시헌의 메시지');
 stage.innerHTML=html+'<button class="skip">건너뛰기　›</button>';
 let timer,done=false;
 function exit(){
  if(done)return;
  done=true;clearTimeout(timer);stage.close();stage.replaceChildren();finish()
 }
 stage.oncancel=e=>{e.preventDefault();exit()};
 stage.querySelector('.skip').onclick=exit;
 stage.showModal();
 return ms=>{clearTimeout(timer);if(!ms)exit();else timer=setTimeout(exit,ms)}
}
function showFirstBanner(){
 if(location.hash && location.hash!=='#top')history.replaceState(history.state,'','#top');
 if(idx!==0)slide(0);
 window.scrollTo({top:0,left:0,behavior:'instant'})
}
function welcome(){
 const end=present('spring',`
 <div class="grounds"></div>
 <div class="dawn"><div class="orbit"><img alt="" src="star.svg"></div><div>PRISM</div><small>INTERNATIONAL HERO ACADEMY</small></div>
 <div class="flight"><button class="letter" aria-label="입학 허가서 넘기고 첫 배너 보기">
 <span class="rim"></span><span class="serial">PRISM　 /　 ADMISSIONS　 2042</span>
 <img alt="" src="star.svg"><span class="school">프리즘 국제 히어로 아카데미</span>
 <strong>입학 허가서</strong><span class="divider">✦</span>
 <span class="copy">귀하의 2042학년도<br>프리즘 국제 히어로 아카데미<br>입학을 허가합니다.</span>
 <span class="motto">결점을 가능성으로, 가능성을 미래로.</span>
 <span class="seal">✴</span>
 <span class="turn">페이지 넘기기　↗</span></button></div><div class="shine"></div>`,()=>{
 const target=$('#top');target.tabIndex=-1;target.focus({preventScroll:true});
 showFirstBanner()
 });
 const paper=stage.querySelector('.letter');
 if(!reduce.matches){
  paper.disabled=true;
  paper.style.visibility='hidden';
  const dawn=stage.querySelector('.dawn');
  dawn.onanimationstart=e=>{
   if(e.animationName!=='dissolve')return;
   bendPaper(paper,false,()=>{
    paper.style.visibility='';paper.disabled=false;
    paper.focus({preventScroll:true})
   })
  }
 }
 paper.onclick=()=>{
  if(reduce.matches)return end();
  paper.disabled=true;
  stage.classList.add('turning');
  // Position the destination behind the opaque scene before revealing it.
  showFirstBanner();
  bendPaper(paper,true,()=>{
   stage.classList.add('unveil');
   end(520)
  });
 };
}
// Integrate the tangent along the sheet so its surface length stays constant.
function bendPaper(paper,turn,complete){
 const plane=document.createElement('div'),count=52;
 plane.className='sheet';plane.setAttribute('aria-hidden','true');plane.inert=true;
 const strips=[];
 for(let i=0;i<count;i++){
  const strip=document.createElement('div'),front=document.createElement('div');
  strip.className='strip';front.className='letter face';
  front.innerHTML=paper.innerHTML;
  front.style.left=(-100*i/count)+'cqw';
  front.style.clipPath='inset(0 calc('+((count-i-1)*100/count)+'cqw - 1.1px) 0 '+(i*100/count)+'cqw)';
  strip.append(front);
  if(turn){
   const back=document.createElement('div');
   back.className='reverse';
   strip.append(back)
  }
  plane.append(strip);strips.push(strip)
 }
 paper.parentElement.append(plane);paper.style.visibility='hidden';
 const start=performance.now(),duration=turn?1370:2550;
 const smooth=t=>t*t*(3-2*t),pi=Math.PI;
 function draw(now){
  if(!plane.isConnected)return;
  const t=Math.min(1,Math.max(0,(now-start)/duration)),u=1-t;
  const w=plane.parentElement.getBoundingClientRect().width,step=w/count;
  let x=0,z=0;
  const air=u*u*(1+1.7*t);
  const lift=s=>turn ? -w*.055*Math.sin(pi*t)*s*s : w*air*(.034*Math.sin(pi*(2.35*s-4.8*t))+.015*Math.cos(pi*(3.4*s+3*t)));
  if(turn){
   plane.style.transformOrigin='0% 50%';
   plane.style.transform='rotateZ('+(-4*Math.sin(pi*t))+'deg) translateX('+(-7*smooth(t))+'%)';
   plane.style.opacity=1-smooth(Math.max(0,(t-.75)*4))
  }else{
   const swing=Math.sin(3*pi*t),wave=Math.sin(5*pi*t);
   const dx=77*u**4-32*u*u*Math.sin(2*pi*t);
   const dy=-56*u**3+13*swing*u;
   plane.style.transform='translate3d('+dx+'vw,'+dy+'vh,'+(-620*u*u)+'px) rotateZ('+(36*u**3-26*swing*u)+'deg) rotateX('+(u*(23*wave+12))+'deg) rotateY('+(u*14*Math.cos(4*pi*t))+'deg)';
   plane.style.opacity=Math.min(1,t*5)
  }
  for(let i=0;i<count;i++){
   const s=(i+.5)/count;
   // Lift the free edge first, then carry the curl towards the binding.
   const phase=Math.min(1,Math.max(0,(t*1.46-(1-s)*.46)));
   const a=turn?pi*.986*smooth(phase):air*(.36*Math.sin(pi*(2.75*s-5.2*t))+.13*Math.cos(pi*(4.1*s-3.2*t)));
   const strip=strips[i];
   strip.style.width=(step+1.1)+'px';
   const y=lift(i/count),slope=(lift((i+1)/count)-y)/step;
   strip.style.transform='translate3d('+x+'px,'+y+'px,'+z+'px) rotateY('+(-a)+'rad) skewY('+Math.atan(slope)+'rad)';
   strip.style.setProperty('--shade',Math.min(.42,Math.abs(Math.sin(a))*(turn ? .24 : .14)));
   x+=step*Math.cos(a);z+=step*Math.sin(a)
  }
  if(t<1)requestAnimationFrame(draw);
  else{plane.remove();complete()}
 }
 draw(start)
}
$('#again').onclick=welcome;
function secret(){
 window.dispatchEvent(new Event('dollfall'));
 const end=present('night',`
 <div class="storm" aria-hidden="true"></div>
 <div class="words"><b>이상하지 않습니까?</b>
 <span>당신을 특별하게 만들어 준 그 결점을,<br>어째서 극복해야 하는 걸까요?</span>
 <small>유시헌</small></div>`,originList);
 if(!reduce.matches){
  const storm=$('.storm'),w=innerWidth,h=innerHeight;
  const unit=Math.max(94,Math.sqrt(w*h/65)),cols=Math.ceil(w/unit),rows=Math.ceil(h/unit)+2;
  for(let row=0;row<rows;row++)for(let j=0;j<=cols;j++){
   const doll=new Image();
   const variant=(j+row)%3;
   doll.src=['momo.svg','pup.svg','teddy.svg'][variant];
   const x=j*w/cols,y=h-row*unit*.88;
   doll.style.width=unit*(1.22+Math.random()*.52)+'px';
   storm.append(doll);
   const pose=(px,py,r)=>'translate('+px+'px,'+py+'px) translate(-50%,-50%) rotate('+r+'deg)';
   const r=Math.random()*230-115;
   doll.animate([{transform:pose(x+(Math.random()-.5)*w*.32,-unit*1.3,-2*r),easing:'cubic-bezier(.46,0,.86,.55)'},{transform:pose(x,y,r),offset:.78},{transform:pose(x,y-unit*.22,r*.85),offset:.88},{transform:pose(x,y,r*.95)}],{duration:500+520*Math.max(y/h,0),delay:row/rows*1440+Math.random()*260,fill:'both'})
  }
 }
 end(reduce.matches?6200:9000)
}
const origin=$('#origin');
function renderSection(){
 const dark=location.hash==='#origin';
 if(modal.open)modal.close();
 document.body.dataset.world=dark?'origin':'prism';
 origin.hidden=!dark;
 const dock=$('#music');
 if(dark)$('.vaultNav').append(dock);
 else $('#menu').before(dock);
 if(dark){
  if(!origin.querySelector('.villains button'))origin.querySelector('.villains').innerHTML=cards(18,24);
  window.scrollTo({top:0,behavior:'instant'});
  origin.querySelector('h1').focus({preventScroll:true})
 }else{
  $('.momo').scrollIntoView({block:'center',behavior:'instant'});
  $('.momo').focus({preventScroll:true})
 }
 document.title=dark?'ORIGIN · 폐쇄구역':'PRISM 국제 히어로 아카데미';
 window.dispatchEvent(new CustomEvent('worldchange',{detail:document.body.dataset.world}))
}
function originList(){
 history.pushState({fromPrism:true},'','#origin');
 renderSection()
}
function leaveOrigin(){
 if(history.state?.fromPrism)history.back();
 else{history.replaceState(null,'','#people');renderSection()}
}
$('#returnPrism').onclick=leaveOrigin;
window.addEventListener('hashchange',()=>{
 if(location.hash==='#origin'||!origin.hidden)renderSection()
});
document.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&!origin.hidden&&!modal.open)leaveOrigin()
});
if(location.hash==='#origin')renderSection();
else if(!location.hash)welcome();
document.documentElement.classList.remove('arriving');
