const cardService='https://prism-id.ahy0813.workers.dev/'
function cropPortrait(img){
 const c=document.createElement('canvas')
 c.width=411;c.height=513
 const g=c.getContext('2d'),z=Math.min(img.width/c.width,img.height/c.height)
 g.fillStyle='#ddeaff';g.fillRect(0,0,c.width,c.height)
 g.imageSmoothingQuality='high'
 g.drawImage(img,(img.width-c.width*z)/2,(img.height-c.height*z)/2,c.width*z,c.height*z,0,0,c.width,c.height)
 for(const quality of [.9,.8,.65,.48,.3]){
  const data=c.toDataURL('image/jpeg',quality)
  if(data.startsWith('data:image/jpeg;base64,')&&data.length<=160000)return data
 }
 throw Error('사진을 압축할 수 없어요. 다른 사진을 선택해 주세요.')
}
function issuePanel(host,k){
 const panel=document.createElement('div')
 panel.className='issue'
 panel.innerHTML=`<b>크랙용 사진 학생증</b>
 <p>사진을 선택한 뒤 발급하면 같은 사진으로 학생증과 수배서를 조회할 수 있어요.</p>
 <p id="portraitPrivacy" class="privacyWarning"><strong>개인정보 보호를 위해 본인이나 타인의 실제 사진은 올리지 마세요.</strong> 사용 권한이 있는 캐릭터 일러스트만 등록해 주세요.</p>
 <label class="agree"><input type="checkbox" aria-describedby="portraitPrivacy"><span>잘라낸 이미지와 캐릭터 정보가 삭제할 때까지 Cloudflare에 저장되고, 코드를 아는 누구나 조회할 수 있다는 점을 확인하고 동의합니다.</span></label>
 <button type="button" class="publish">사진 등록 및 코드 발급</button>
 <p class="notice" role="status"></p>
 <details class="ownership"><summary>발급 내역 · 사진 교체 · 삭제</summary>
 <p>이 브라우저에 보관한 관리 키로 기존 사진만 교체하거나 등록 정보를 삭제할 수 있어요. 관리 키는 유저 노트에 넣지 마세요.</p>
 <select aria-label="발급 내역"></select>
 <label>관리 키 백업 또는 복원<input type="password" autocomplete="off" placeholder="보관한 관리 키를 붙여 넣으세요"></label>
 <button type="button" class="backup">관리 키 복사</button>
 <button type="button" class="copyID">기존 연동 코드 복사</button>
 <button type="button" class="replace">선택한 사진으로 교체</button>
 <button type="button" class="remove">등록 정보 삭제</button>
 <p class="result" role="status"></p></details>`
 host.querySelector('#photoStatus').after(panel)
 const el=s=>panel.querySelector(s),notice=el('.notice'),result=el('.result'),list=el('select'),keyBox=el('input[type=password]'),agree=el('input[type=checkbox]')
 const storeKey='prism.receipts.8'
 let receipts=[],pending=false,attempt=null
 try{receipts=JSON.parse(localStorage.getItem(storeKey)||'[]').filter(valid)}catch{}
 function valid(x){return /^P8[a-f0-9]{24}\.[a-f0-9]{48}$/.test(x)}
 function save(){
  try{localStorage.setItem(storeKey,JSON.stringify(receipts));return true}catch{return false}
 }
 function populate(){
  list.replaceChildren(...receipts.map((v,i)=>new Option('PRISM · '+v.split('.')[0]+(i?'':' (최근)'),v.split('.')[0])),new Option('다른 관리 키 입력',''))
  keyBox.value=receipts[0]||''
 }
 populate()
 list.onchange=()=>{keyBox.value=receipts.find(v=>v.startsWith(list.value+'.'))||'';result.textContent=''}
 async function copy(secret){
  if(!valid(keyBox.value.trim())){result.textContent='먼저 발급 내역을 선택하거나 관리 키를 입력하세요.';return}
  try{await navigator.clipboard.writeText(secret?keyBox.value.trim():'PRISM='+keyBox.value.trim().split('.')[0]);result.textContent=secret?'관리 키를 복사했어요. 개인 메모에 보관하세요.':'연동 코드를 복사했어요.'}
  catch{if(secret){keyBox.type='text';keyBox.select();keyBox.onblur=()=>keyBox.type='password';result.textContent='선택된 관리 키를 직접 복사하세요.'}else result.textContent='PRISM='+keyBox.value.trim().split('.')[0]}
 }
 el('.backup').onclick=()=>copy(true);el('.copyID').onclick=()=>copy(false)
 const state=exam
 function signal(){for(const box of host.querySelectorAll('.crackLink'))box.updateCode?.()}
 state.resetIssue=()=>{agree.checked=false;notice.textContent='';signal()}
 async function send(op){
  if(pending)return
  const fresh=op==='create',msg=fresh?notice:result
  const photo=state.portrait
  if(op!=='delete'&&(!photo||state.loading)){msg.textContent='먼저 증명사진을 선택해 주세요.';return}
  if(op!=='delete'&&!agree.checked){msg.textContent='사진 저장 안내를 확인하고 동의해 주세요.';return}
  if(location.protocol==='file:'||location.origin==='null'){msg.textContent='파일 미리보기에서는 등록할 수 없어요. 브라우저에서 프리즘 웹사이트의 HTTPS 주소를 열어 주세요.';return}
  if(navigator.onLine===false){msg.textContent='오프라인 상태예요. 인터넷 연결 후 다시 시도해 주세요.';return}
  const profile=cardProfile(k,true,false).profile
  const receipt=keyBox.value.trim()
  if(!fresh&&!valid(receipt)){msg.textContent='올바른 관리 키를 입력해 주세요.';return}
  if(!fresh&&!confirm(receipt.split('.')[0]+(op==='delete'?'의 사진과 정보를 삭제할까요? 기존 링크도 사용할 수 없어요.':'의 사진을 바꿀까요? 이름과 능력은 그대로 유지됩니다.')))return
  if(fresh&&state.active?.profile===profile&&!confirm('새 코드를 추가로 발급할까요? 기존 코드를 유지하려면 취소 후 사진 교체를 이용하세요.'))return
  if(fresh&&(!attempt||attempt.profile!==profile||attempt.photo!==photo))attempt={profile,photo,key:Array.from(crypto.getRandomValues(new Uint8Array(24)),x=>x.toString(16).padStart(2,'0')).join('')}
  const [code,key]=fresh?['',attempt.key]:receipt.split('.')
  pending=true;msg.textContent='처리 중…'
  panel.querySelectorAll('button,select,input').forEach(e=>e.disabled=true)
  try{
   const res=await fetch(cardService+'api/card',{method:'POST',credentials:'omit',referrerPolicy:'no-referrer',headers:{'Content-Type':'application/json'},body:JSON.stringify({op,code,key,profile:fresh?profile:undefined,photo:op==='delete'?undefined:photo,consent:agree.checked}),signal:AbortSignal.timeout?.(25000)})
   const data=await res.json().catch(()=>({error:'server'}))
   if(!res.ok||!/^P8[a-f0-9]{24}$/.test(data.code))throw Error(({binding:'발급 서버에 저장소가 연결되지 않았어요. 운영자가 PRISM_DB 연결을 확인해야 합니다.',database:'저장소에 접근할 수 없어요. 잠시 후에도 같다면 운영자에게 D1 설정 확인을 요청해 주세요.',size:'이미지 전송 크기를 확인할 수 없거나 너무 커요. 다른 이미지로 시도해 주세요.',server:'발급 서버 응답이 올바르지 않아요. 운영자가 Worker 버전을 확인해야 합니다.',limit:'오늘의 발급 한도를 넘었어요.',denied:'관리 키가 다르거나 이미 삭제된 코드예요.',photo:'다른 사진으로 다시 시도해 주세요.'})[data.error]||'등록을 완료하지 못했어요. 잠시 후 다시 시도해 주세요.')
   if(fresh)attempt=null
   receipts=receipts.filter(r=>!r.startsWith(data.code+'.'))
   if(op==='delete'){
    if(state.active?.code===code)state.active=null
    msg.textContent='등록 정보를 삭제했어요. 기존 코드로는 조회할 수 없습니다.'
   }else{
    receipts.unshift(data.code+'.'+key)
    if(fresh||state.active?.code===code)state.active={code:data.code,profile:fresh?profile:state.active.profile,photo}
    msg.textContent=fresh?'발급 완료! 아래에서 연동 코드를 복사하세요. 관리 키도 따로 백업해 두세요.':'사진을 교체했어요. 기존 연동 코드를 그대로 사용하세요.'
   }
   populate()
   if(!save()&&op!=='delete'){el('details').open=true;msg.textContent+=' 브라우저에 저장되지 않아 창을 닫기 전에 관리 키를 꼭 복사해 주세요.'}
   agree.checked=false
   if(fresh&&panel.isConnected){const b=host.querySelector('.crackLink');b.open=true;b.scrollIntoView({block:'nearest'})}
   signal()
  }catch(err){msg.textContent=err.name==='Error'?err.message:err.name==='TimeoutError'?'서버 응답이 늦어지고 있어요. 같은 화면에서 다시 시도해 주세요.':'사진 발급 서버에 연결할 수 없어요. 운영자가 Worker 버전과 허용 주소를 확인해야 합니다. 현재 주소 '+location.origin}
  finally{pending=false;panel.querySelectorAll('button,select,input').forEach(e=>e.disabled=false)}
 }
 el('.publish').onclick=()=>send('create');el('.replace').onclick=()=>send('replace');el('.remove').onclick=()=>send('delete')
}
