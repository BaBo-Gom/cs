let exam={};
function beginExam(k){exam={k,name:'',nation:''}}
const formArt=new Image();
formArt.src='images/moro.png';
async function openReport(k,fromCard=false){
 const report=$('#report'),img=$('#sheet'),save=$('#saveSheet'),card=$('#makeCard');
 if(exam.k!==k)beginExam(k);
 if(fromCard)exam.name=$('#nickname').value;
 const [type,skill,effect,cost,worry]=results[k];
 const phase=fromCard?$('#phase').value:'발현';
 $('#studentName').value=exam.name;$('#nation').value=exam.nation;
 card.textContent=fromCard?'학생증으로 돌아가기':'학생증 만들기　→';
 card.onclick=()=>{report.close();if(!fromCard)student(k)};
 report.querySelector('.close').onclick=()=>report.close();
 report.onclick=e=>{if(e.target===report)report.close()};
 report.showModal();report.scrollTop=0;
 save.removeAttribute('href');save.download='PRISM-'+skill+'-진단서.png';img.removeAttribute('src');
 let url='',rev=0;
 report.onclose=()=>{if(fromCard&&$('#nickname'))$('#nickname').dispatchEvent(new Event('input',{bubbles:true}));rev++;if(url)URL.revokeObjectURL(url);img.removeAttribute('src');save.removeAttribute('href');report.oninput=null};
 const canvas=document.createElement('canvas'),ctx=canvas.getContext('2d');
 const rows=['성명','국적','콤플렉스','능력명','능력 분류','발현 단계','능력 효과','부작용'];
 const heights=[76,76,88,76,76,76,122,122];
 const bottom=216+heights.reduce((a,b)=>a+b);
 canvas.width=1456;canvas.height=(bottom+233)*2;ctx.scale(2,2);
 const navy='#18365c';
 function render(){
  const vals=[exam.name.trim()||'신입생',exam.nation.trim()||'미기재',worry,skill,type+'계',phase,effect,cost];
  ctx.fillStyle='white';ctx.fillRect(0,0,728,canvas.height/2);
  ctx.drawImage(formArt,0,0,728,216,0,0,728,216);
  ctx.drawImage(formArt,0,764,728,232,0,bottom,728,232);
  ctx.textBaseline='middle';let y=216;
  rows.forEach((label,i)=>{
   const h=heights[i];
   ctx.fillStyle='#eff4fa';ctx.fillRect(51,y,171,h);
   ctx.fillStyle=navy;ctx.textAlign='center';ctx.font='bold 26px sans-serif';ctx.fillText(label,136,y+h/2);
   ctx.fillStyle=i===7?'#993245':'#172943';ctx.textAlign='left';ctx.font=i===3?'bold 28px sans-serif':'24px sans-serif';
   const lines=[''];
   for(const word of vals[i].split(' ')){
    const j=lines.length-1,next=(lines[j]+' '+word).trim();
    if(lines[j]&&ctx.measureText(next).width>416)lines.push(word);else lines[j]=next
   }
   const dy=Math.min(33,(h-10)/lines.length);
   lines.forEach((line,j)=>ctx.fillText(line,240,y+h/2+(j-(lines.length-1)/2)*dy,418));
   y+=h;ctx.fillStyle='#bbcadd';ctx.fillRect(51,y-1,626,1)
  });
  img.alt=rows.map((r,i)=>r+' '+vals[i]).join(', ');
  const version=++rev;
  save.removeAttribute('href');
  canvas.toBlob(blob=>{
   if(!report.open||rev!==version)return;
   if(url)URL.revokeObjectURL(url);
   url=blob?URL.createObjectURL(blob):'';
   save.href=img.src=url||canvas.toDataURL('image/png')
  },'image/png')
 }
 report.oninput=e=>{if(e.target.closest(".crackLink"))return;
  exam.name=$('#studentName').value;exam.nation=$('#nation').value;
  if(fromCard){$('#nickname').value=exam.name;$('#nickname').dispatchEvent(new Event('input',{bubbles:true}))}
  if(formArt.naturalWidth)render()
 };
 attachCrack(report.querySelector('.reportFields'),k,fromCard,true);
 try{await formArt.decode();render()}catch{img.alt='양식을 불러오지 못했습니다. 창을 닫고 다시 열어 주세요.'}
}

;(()=>{
 const chats=[
 [5,'혹시 오늘 아침에 나한테 우산 빌려준 사람? 기억이 안 나서…',2,'저요… 근데 그거 노아 씨 우산이에요.'],
 [1,'학식 돈가스 두 장 더 받는 법 아는 사람',0,'식권 두 장 더 사.'],
 [3,'축제 보컬 구함. 메인 보컬은 이미 나임.',7,'그럼 구하는 건 관객 아닌가.'],
 [9,'중앙광장 분수에 훈련용 드론 띄우지 마세요.',10,'제 건 물에 떠 있는 게 아니라 가라앉은 건데요.'],
 [4,'매점 마지막 딸기우유… 지금 살까요? 조금 더 고민할까요?',1,'어 방금 내가 샀는데. 반 줄까?'],
 [2,'도서관 소등 전에 안에 사람 있는지 한 번만 더 봐주세요…',9,'오늘부터 순찰할 때 꼭 소리 내서 물어볼게.'],
 [10,'공방 앞에 의자라고 썼는데 의자가 안 생기네.',7,'의자 옆에 서 있는 저 의사는 뭐야?'],
 [0,'훈련장에 내 검은 장갑 한 짝 본 사람.',3,'나머지 한 짝 낀 손으로 들고 있던데?'],
 [8,'옥상정원에 물 주는 당번 누구야? 오늘은 쉬어도 돼!',6,'또 슬픈 영화 보셨군요. 같이 볼까요?'],
 [5,'오늘 첫 수업 어디야? 공지까지 캡처했는데 못 찾겠어.',4,'노아 씨가 방금 단톡에 올린 사진에 있어요…!'],
 [11,'대련 상대 구한다. 이번엔 끝까지 버틸 사람으로.',9,'좋아. 지난번에 망가뜨린 벽 수리비부터 내고 와.'],
 [7,'한도윤 교수님 커피 두고 가셨음. 주인 찾아가세요.',3,'그거 미끼임. 갖다 드리면 과제 걷어오라고 하심.'],
 [1,'아레나 천장 높이 아는 사람? 급함',9,'김태오. 일단 작아져.'],
 [6,'학생증 사진 다시 찍으실 분 계세요? 같이 가요.',8,'나! 사진사님이 웃으랬는데 긴장해서 울었어.'],
 [3,'기숙사 방음 테스트 중인데 옆방 들리면 댓글 부탁.',0,'나 지금 중앙도서관이야. 들려.'],
 [4,'이번 실습 조 편성표 두 가지 버전 중에 어느 쪽이 진짜죠?',7,'파일명에 최종진짜최종 붙은 쪽.'],
 [9,'학생회실에 들어온 나비를 밖으로 보내 줄 사람 구합니다.',1,'회장님 방벽이 여섯 겹이라 못 들어가요!!'],
 [5,'다들 내일 생일 축하해 줘서 고마워!',2,'노아 씨… 오늘이 생일이에요. 생일 축하해요!']
 ];
 const box=$('#threads'),pause=$('#freeze'),mine=$('#mine'),input=$('#say');
 const key='prism.lounge.v1',period=22000;
 let frozen=null,ownOnly=false,minePosts=[];
 function restore(){
  try{const data=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(data))minePosts=data.filter(v=>typeof v?.text==='string'&&Number.isFinite(v.at)).slice(0,20)}catch{}
 }
 function save(){
  try{localStorage.setItem(key,JSON.stringify(minePosts))}catch{$('#talkInfo').textContent='저장 공간을 사용할 수 없어 내 글은 이 창에서만 보여요.'}
 }
 function line(who,message,reply=false){
  const row=document.createElement('div');row.className=reply?'retort':'remark';
  const name=document.createElement('b'),words=document.createElement('span');
  name.textContent=who<0?'나 · 새내기':people[who][0];words.textContent=message;
  if(!reply&&who>=0){
   const img=new Image();img.src=pic(people[who][0]);img.alt='';img.loading='lazy';row.append(img)
  }
  row.append(name,words);return row
 }
 function paint(){
  const now=frozen??Date.now(),slot=Math.floor(now/period),posts=minePosts.slice();
  if(!ownOnly){
   for(let j=0;j<3;j++){
    const [who,text,other,response]=chats[(slot-j)%chats.length];
    posts.push({who,text,other,response,at:(slot-j)*period})
   }
  }
  box.replaceChildren();
  if(!posts.length)box.textContent='아직 남긴 글이 없어요.';
  posts.sort((a,b)=>b.at-a.at).slice(0,ownOnly?20:3).forEach(post=>{
   const el=document.createElement('div');el.className='thread';
   const local=minePosts.includes(post),row=line(local?-1:post.who,post.text);
   const time=document.createElement('time');time.textContent=new Date(post.at).toLocaleTimeString('ko-KR',{hour12:false,hour:'2-digit',minute:'2-digit'});
   row.append(time);el.append(row);
   if(local){
    const del=document.createElement('button');del.textContent='삭제';del.onclick=()=>{minePosts=minePosts.filter(x=>x!==post);save();paint()};row.append(del)
   }else if(now-post.at>=6000)el.append(line(post.other,post.response,true));
   else{const typing=document.createElement('div');typing.className='retort';typing.textContent='↳  '+people[post.other][0]+' 님이 답글을 쓰는 중…';el.append(typing)}
   box.append(el)
  })
 }
 function updatePause(){
  pause.textContent=frozen===null?'Ⅱ　일시정지':'▷　실시간으로';
  pause.setAttribute('aria-pressed',String(frozen!==null))
 }
 pause.onclick=()=>{frozen=frozen===null?Date.now():null;updatePause();paint()};
 mine.onclick=()=>{
  ownOnly=!ownOnly;mine.textContent=ownOnly?'전체 보기':'내 글';
  pause.hidden=ownOnly;paint()
 };
 $('#post').onsubmit=e=>{
  e.preventDefault();const text=input.value.trim();if(!text){input.focus();return}
  minePosts.unshift({at:Date.now(),text});minePosts=minePosts.slice(0,20);input.value='';save();paint()
 };
 addEventListener('storage',e=>{if(e.key===key){restore();paint()}});
 restore();paint();
 let last=0;
 setInterval(()=>{
  const now=Date.now(),tick=Math.floor(now/period)*2+Number(now%period>=6000);
  if(!document.hidden&&!ownOnly&&frozen===null&&last!==tick){last=tick;paint()}
 },1000)
})();
