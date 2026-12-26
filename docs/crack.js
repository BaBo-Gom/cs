function prismCode(k,n,note,field,path){
 const tag=(k<<2)+['잠재','발현','제어','숙련'].indexOf(note)
 const data=[n,field,...(path?[path]:[])].join('\0')
 return btoa(String.fromCharCode(tag,...new TextEncoder().encode(data))).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
}
function cardProfile(k,fromCard,report){
 const n=$(report?'#studentName':'#nickname').value.trim()||'신입생'
 const note=fromCard?$('#phase').value:'발현'
 const [type,skill,effect,cost,worry]=results[k]||[]
 const a=fromCard?$('#skill').value.trim()||'미발현':skill
 const both=Number.isInteger(k)&&a===skill
 const profile=prismCode(both?k:63,n,note,both?exam.nation.trim():a,'')
 return {n,note,type,skill,effect,cost,worry,a,both,profile}
}
function attachCrack(host,k,fromCard,report=false,index=null){
 host.querySelector('.crackLink')?.remove()
 const box=document.createElement('details')
 box.className='crackLink'
 const person=index!==null, diagnosed=Number.isInteger(k)
 box.innerHTML='<summary>크랙에 가져가기</summary><div>'+(person?'':'<p>캐릭터 이름을 사용하세요. 링크를 공유하면 이름과 능력, 국적을 코드에서 확인할 수 있어요. 사진 연동은 학생증 화면에서 발급해 주세요.</p><label>기존 공개 GitHub 사진 경로 (선택)<input placeholder="사용자/저장소/사진.png" maxlength="420"></label><label>복사 형식<select><option value="code">연동 코드만</option><option value="profile">설정 + 연동 코드</option><option value="links">이미지 링크</option><option value="full">설정과 이미지 링크</option></select></label>')+'<p role="status"></p><textarea readonly aria-label="크랙 붙여넣기용 문구" rows="3"></textarea><button type="button" class="id"></button><small>크랙 유저 노트에 붙여 넣고 /학생증'+(diagnosed?' 또는 /진단서':'')+'을 입력하세요.</small></div>'
 host.append(box)
 const area=box.querySelector('textarea'),btn=box.querySelector('button'),msg=box.querySelector('[role=status]'),photo=box.querySelector('input')
 if(photo)photo.value=exam.path||''
 function link(id,obj){return '![](https://prism-id.ahy0813.workers.dev/?'+new URLSearchParams({id,...obj,v:7}).toString()+')'}
 function refresh(){
  msg.textContent=''
  btn.disabled=false
  btn.textContent='학생증 복사'
  if(person){area.value='/학생증 요청 시 아래 이미지를 출력한다.\n'+link(String(index+1).padStart(2,'0'),{});return}
  const {n,note,type,skill,effect,cost,worry,a,both,profile}=cardProfile(k,fromCard,report)
  photo.parentElement.hidden=!!exam.portrait
  const p=exam.portrait?'':photo.value.trim().replace(/^https:\/\/raw\.githubusercontent\.com\//,'')
  if(exam.loading||exam.portrait&&(!exam.active||exam.active.photo!==exam.portrait||exam.active.profile!==profile)){
   msg.textContent=exam.loading?'사진 처리 중…':'학생증 화면에서 현재 사진과 정보로 코드를 발급해 주세요. 기존 코드의 사진만 바꾸려면 발급 내역을 이용하세요.'
   area.value='';btn.disabled=true;btn.textContent='발급 후 복사 가능';return
  }
  exam.path=photo.value
  if(p&&!/^[\w-]+\/[\w.-]+\/[\p{L}\p{N} _./-]+\.png$/iu.test(p)){
   msg.textContent='main 브랜치의 공개 PNG 경로를 입력하거나 비워 주세요.';btn.disabled=true;area.value='';return
  }

  if(diagnosed&&!both)msg.textContent='능력명이 진단 결과와 달라 학생증만 복사됩니다. 두 문서를 함께 복사하려면 학생증 능력명을 ‘'+skill+'’로 되돌리세요.'
  const code=exam.portrait?exam.active.code:prismCode(both?k:63,n,note,both?exam.nation.trim():a,p)
  const root=cardService
  if(exam.portrait)msg.textContent='사진 연동 완료 · '+(msg.textContent||'관리 키는 공유하지 마세요.')
  const lines=['/학생증 ![]('+root+'i/'+code+')']
  if(both)lines.push('/진단서 ![]('+root+'r/'+code+')')
  const mode=box.querySelector('select').value
  const info=[n,exam.nation?.trim(),a,note,...(both?[type+'계',worry,effect,cost]:[])].filter(Boolean).join(' / ')
  area.value=mode==='profile'?info+'\nPRISM='+code:mode==='code'?'PRISM='+code:mode==='full'?info+'\n'+lines.join('\n'):lines.join('\n')
  btn.textContent=(mode==='profile'?'설정 + 코드':mode==='code'?'연동 코드':both?'학생증 + 진단서':'학생증')+' 복사 · '+area.value.length+'자'
  box.querySelector('small').textContent=mode==='profile'?'설정과 코드를 유저 노트에 붙여 넣으세요. 스토리에 PRISM 출력 규칙이 필요합니다.':mode==='code'?'스토리에 PRISM 코드 출력 규칙이 있어야 합니다. 캐릭터 설정은 별도로 적어 주세요.':'유저 노트에 붙여 넣으세요. 이미지 링크만으로는 AI가 능력 설정을 읽지 못할 수 있어요.'

 }
 box.updateCode=refresh
 box.ontoggle=()=>{if(box.open){if(photo)photo.value=exam.path||"";refresh()}}
 box.oninput=()=>{if(photo)exam.path=photo.value};box.onchange=refresh
 const container=report?$('#report'):host
 const old=container.oninput
 container.oninput=e=>{if(!box.contains(e.target))old?.call(container,e);if(box.open){if(photo)photo.value=exam.path||"";refresh()}}
 btn.onclick=async()=>{
  refresh();if(btn.disabled)return
  try{await navigator.clipboard.writeText(area.value);msg.textContent='복사했어요. 크랙 유저 노트에 붙여 넣어 주세요.'}
  catch{area.focus();area.select();msg.textContent='선택된 문구를 직접 복사해 주세요.'}
 }
 refresh()
}
