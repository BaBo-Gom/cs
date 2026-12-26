const $=s=>document.querySelector(s), modal=$('dialog');
function show(html){$('article').onpaste=null;$('article').oninput=null;$('article').innerHTML=html;if(!modal.open)modal.showModal();modal.scrollTop=0}
$('nav').onclick=()=>$('nav').classList.remove('open');
modal.onclick=e=>{if(e.target===modal)modal.close()};
const banners=[
['hero','결점을 가능성으로,<br>가능성을 <em>미래로.</em>','나의 콤플렉스가 초능력이 된다면?'],
['people/윤세아20','떨리는 두 손이<br><em>세상을 흔든다.</em>','윤세아의 손떨림은 진동을 다루는 힘이 됐습니다.'],
['people/차유경20','길을 잃은 날,<br><em>길을 여는 힘.</em>','방향치인 차유경은 오늘도 누군가의 길을 엽니다.']];
let idx=0;
function slide(i){idx=(i+3)%3;let [art,title,sub]=banners[idx];$('.hero').classList.toggle('storySlide',idx>0);$('.hero').style.setProperty('--art','url(images/'+art+'.webp)');$('h1').innerHTML=title;$('#sub').textContent=sub;$('#dots').innerHTML=banners.map((_,j)=>`<button class="${idx===j?'on':''}" aria-label="배너 ${j+1}" onclick="slide(${j})"></button>`).join('')}
slide(0)
const people=`윤세아|19|1학년 · B급 퀘이크|손떨림|진동조작|손끝으로 진동을 증폭하거나 억제한다. 출력은 S급에 근접하지만 무리하면 손에 경련이 온다.
김태오|20|1학년 · F급|작은 키|자이언트|최대 5m까지 커지고 힘도 세진다. 원래 크기로 돌아오면 허기와 피로가 몰려온다.
아사히나 미오|19|1학년 · F급|희미한 존재감|미싱|타인이 자신을 인식하지 못하게 한다. 불안할 때는 원치 않아도 발동한다.
박건우|20|1학년 · F급|음치|디스토션|목소리를 음파 무기로 바꾼다. 과용하면 귀가 울리거나 목소리를 잃는다.
리샤오란|20|1학년 · F급|우유부단함|브랜치|선택에 따라 달라지는 몇 초 뒤의 미래를 본다. 여러 갈래를 살피다 보면 두통과 혼란이 찾아온다.
노아 리드|19|1학년 · F급|건망증|포겟미|손이 닿은 상대의 최근 기억을 잠시 지운다. 자기 기억도 일부 사라진다.
서이현|21|2학년 · F급|외모 열등감|미러|자신의 외형을 바꾼다. 오래 유지할수록 본래 얼굴이 헷갈린다.
강민재|21|2학년 · F급|평범함|카피캣|접촉한 상대의 능력 하나를 10분간 복제한다. 부작용도 고스란히 따라온다.
소피아 로시|22|2학년 · F급|많은 눈물|크라이베이비|눈물을 흘릴수록 더 넓은 범위의 수분을 조작한다. 무리하면 탈수 증상이 온다.
정하린|22|3학년 · A급 이지스|겁이 많음|이지스|육각 방벽을 만들어 이동시킨다. 방벽이 깨지면 충격이 전해진다. 학생회장도 벌레 앞에서는 속수무책이다.
이준혁|23|3학년 · F급|악필|스크립트|직접 쓴 명사를 실체화한다. 글씨가 흐트러지면 엉뚱한 물건이 튀어나온다.
카이 베르너|23|3학년 · F급|무시당하는 것|오더|목소리로 행동을 강제한다. 상대가 저항하면 두통과 성대 손상이 따른다.
한도윤|34|담임 · 히어로 윤리|남에게 짐이 되는 것|부담전가|충격과 하중을 옮기거나 분산한다. 한계를 넘으면 피해가 한곳에 집중된다. 전 A급 히어로이자 커피 애호가.
미나세 린|29|전투 · 전 S급|통증에 민감함|리코일|충격을 흡수해 되쏜다. 통증은 그대로 느낀다. 대련은 즐겨도 주사와 치과는 무섭다.
엘리엇 모로|38|능력 제어 · 연구|통제 불능|이퀄라이저|능력자들의 출력을 평준화한다. 출력 차이가 클수록 신경에 큰 부담이 간다.
백서하|31|상담 · 보건|과잉 공감|이모션 스펙트럼|감정을 눈으로 보고 완화한다. 상대의 감정 일부가 자신에게 옮겨온다.
차유경|27|S급 패스파인더|방향치|이정표|가 본 곳 사이에 공간 통로를 연다. 과용하면 공간 감각이 마비된다. 현장 구조 실습 담당.
레온 바이스|30|A급 스포트라이트|시선 공포|스포트라이트|타인의 관심을 빛으로 바꿔 무기를 만든다. 관심이 부담스러워지면 제어력이 떨어진다. 진압 실습 담당.
유시헌|33|S급 원점 · 수장|무가치함|낙인|간파한 상대의 콤플렉스를 실체화한다. 무리하면 자신의 결점까지 모습을 드러낸다.
쿠로사키 렌카|26|A급 카타스트로피|손떨림|붕괴|진동을 정밀하게 증폭하고 억제한다. 과용하면 경련과 운동 장애가 온다.
루카스 그레이|29|A급 레플리카|평범함|컬렉터|접촉한 상대의 능력을 세 개까지 저장하고 두 개를 동시에 쓴다. 부작용까지 복제된다.
신무영|25|B급 노바디|희미한 존재감|에레이저|자신과 손이 닿은 대상을 타인의 인식에서 지운다. 무리하면 해제가 어렵다.
발렌티나 로하스|24|B급 슬립|손바닥 다한증|제로 프릭션|접촉면의 마찰력을 바꾼다. 과용하면 자신도 발을 헛디딜 수 있다.
릴리아 볼코바|21|B급 퍼펫|친구가 없다는 것|돌하우스|무생물에 움직임을 부여한다. 조종하는 수가 늘면 정신이 지친다. 토끼 인형 모모와 대화한다.`.split('\n').map(s=>s.split('|'))
function pic(n,cut='01'){
 return 'images/people/'+n.replaceAll(' ','')+cut+'.webp'
}
function cards(a,b){return people.slice(a,b).map(([n,,r],i)=>`<button onclick="profile(${i+a})"><img loading="lazy" alt="" src="${pic(n)}"><strong>${n}</strong><small>${r}</small></button>`).join('')}
function filter(k){$('#filters').innerHTML=['학생','교수진','현역 히어로'].map((n,i)=>`<button class="${i===k?'on':''}" onclick="filter(${i})">${n}</button>`).join('');$('#cards').innerHTML=cards(...[[0,12],[12,16],[16,18]][k])}
filter(0)
function profile(i){
 modal.classList.toggle('underground',i>=18)
 const [n,age,r,c,p,d]=people[i]
 const cuts=[['기본',undefined],['웃음','02'],['분노','03'],['슬픔','05'],['당황','04'],['능력 사용','20']];
 show(`<button class="enlarge" aria-label="이미지 확대"><img class="scene" src="${pic(n)}" alt="${n} 기본 모습"><span>⤢ 확대</span></button>
 <div class="switch" role="group" aria-label="인물 이미지">
 ${cuts.map(([name],j)=>`<button aria-pressed="${j===0}">${name}</button>`).join('')}</div>
 <div class="eyebrow">${r}</div><h2>${n} · ${age}세</h2>
 <div class="complex">콤플렉스　${c}</div><strong>✦ ${p}</strong><p>${d}</p>`+
 (i>=18?'<button class="id" onclick="modal.close()">명단으로</button>':i<12?`<button class="id" onclick="student(null,${i})">학생증 보기</button>`:''))
 const scene=$('.scene'),buttons=[...document.querySelectorAll('.switch button')],viewer=$('#viewer'),large=viewer.querySelector('img');
 let active=0;
 function select(k){
  active=(k+cuts.length)%cuts.length;
  const [name,cut]=cuts[active];
  scene.src=pic(n,cut);scene.alt=n+' '+name;
  buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===active)));
  if(viewer.open){
   large.src=scene.src;large.alt=scene.alt;
   viewer.querySelector('output').textContent=n+' · '+name
  }
 }
 buttons.forEach((b,j)=>b.onclick=()=>select(j));
 $('.enlarge').onclick=()=>{viewer.showModal();select(active)};
 viewer.querySelector('.exit').onclick=()=>viewer.close();
 viewer.querySelector('.left').onclick=()=>select(active-1);
 viewer.querySelector('.right').onclick=()=>select(active+1);
 viewer.onkeydown=e=>{
  if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();select(active+(e.key==='ArrowRight'?1:-1))}
 };
 let x,y;
 large.ontouchstart=e=>{x=e.touches.length===1?e.touches[0].clientX:null;y=e.touches[0].clientY};
 large.ontouchend=e=>{
  const dx=e.changedTouches[0].clientX-x,dy=e.changedTouches[0].clientY-y;
  if(x!=null&&!e.touches.length&&Math.abs(dx)>55&&Math.abs(dx)>Math.abs(dy)*1.4)select(active+(dx<0?1:-1))
 };
}
const places=[['hall','본관','강의실과 교수실, 학생회실이 모여 있다. 공강에는 중앙도서관에서 선배들의 히어로 활동 기록을 찾아볼 수 있다.'],['arena','배틀 아레나','공식 대련과 토너먼트가 열리는 경기장. 실전훈련구역에서는 가상도시를 무대로 구조 훈련을 한다.'],['lab','능력연구동','능력 출력을 측정하고 제어법을 연구한다. 보조 장비는 장비공방에서 제작하고 부작용은 메디컬센터에서 치료한다.'],['dorm','기숙사','개인실과 공용 주방, 라운지가 있다. 야식 냄새를 따라가다 보면 다른 학년 선배와 마주치기도 한다.'],['street','프리즘 상가거리','정문 앞 번화가. 수업이 끝나면 카페와 식당에 학생들이 모인다. 도심에는 히어로 관리국과 현장 실습을 맡는 에이전시가 있다.'],['plaza','중앙광장','분수대와 조형물을 중심으로 축제가 열린다. 학생회관에는 동아리실과 오락실이 있고 옥상정원에서는 도심이 내려다보인다.']]
$('#places').innerHTML=places.map(([img,n],i)=>`<button onclick="place(${i})"><img loading="lazy" src="images/${img}.webp" alt=""><strong>${n} ↗</strong></button>`).join('')
function place(i){let [f,n,d]=places[i];show(`<img src="images/${f}.webp" alt=""><h2>${n}</h2><p>${d}</p>`)}
function rules(){show('<h2>능력과 등급</h2><strong>히어로 자격</strong><p>F 후보생 · E 수습 · D 초급 · C 정규 · B 상급 · A 최상급 · S 특급<br>활용도, 제어력, 실적, 윤리의식을 종합해 평가하며 재학생도 현역으로 활동할 수 있다.</p><strong>빌런 위험도</strong><p>F 미미 · E 경계 · D 주의 · C 위험 · B 고위험 · A 재난 · S 재앙<br>능력과 범죄 이력, 예상 피해 규모로 평가한다.</p><strong>능력 분류</strong><p>신체 · 방출 · 조작 · 정신 · 감응 · 구현 · 간섭 · 특수. 복수 분류도 가능하다.</p><strong>잠재 → 발현 → 제어 → 숙련</strong><p>어느 단계에서든 진화, 폭주, 공명, 변질, 소실이 일어날 수 있다. 같은 능력도 스스로를 바라보는 방식에 따라 달라진다.</p>')}
const types=['신체','방출','조작','정신','감응','구현','간섭','특수']
const worries=['작은 일에도 깜짝 놀라는 것','하고 싶은 말을 삼키는 버릇','미리 걱정하는 습관','사람들 사이에서 잊히는 것','남들보다 한발 늦는 것','끝난 실수를 자꾸 곱씹는 것']
// Each answer pairs one ability type and one underlying worry.
const questions=`입학식 날, 모르는 사람들 틈에서 단체 사진을 찍었다. 사진을 받자마자 뭘 볼까?
00 플래시에 놀라서 또 눈을 감았나?
33 뒤에 선 나를 다들 알아볼까?
45 혹시 나 때문에 다시 찍어야 할까?
21 자리 바꿔 달란 말을 못 했는데 구도가 괜찮나?
기숙사 첫날 밤, 옆방에서 쿵 소리가 났다.
42 어디서 난 소리지? 한 번 더 들릴까 귀를 기울인다.
10 놀라서 나도 모르게 비명을 지른다.
54 다들 나가기 전에 손전등부터 챙긴다.
61 문을 두드릴 용기가 안 나서 문틈으로 쪽지를 민다.
첫 조별 실습이 끝났다. 가장 오래 마음에 남는 건?
15 내 신호가 너무 작아서 작전이 꼬인 순간
04 다른 애들이 먼저 결승선을 넘던 뒷모습
52 혹시 필요할까 봐 잔뜩 챙긴 장비의 무게
73 내가 한 일을 다른 친구가 칭찬받던 순간
축제 무대에 오르기 5분 전. 무엇을 하고 있을까?
31 긴장한 친구 손을 잡아 준다. 내 마음은 말하기 어렵다.
25 어제 꼬였던 마이크 선을 다시 정리한다.
64 지각할까 봐 무대까지 가는 지름길을 찾는다.
70 깜짝 등장 순서가 무서워 다른 역할로 바꾼다.
실전훈련구역에서 팀과 떨어졌다. 제일 먼저 하는 일은?
13 내 위치를 잊지 않도록 하늘에 신호탄을 쏜다.
40 갑작스러운 소리에 숨을 죽이고 주변을 살핀다.
02 만일의 상황에 대비해 높은 곳에 올라간다.
51 무전에 대고 말하기 어색해서 안내판을 만들어 둔다.
친구에게 사과하고 싶다. 어떤 방법이 가장 편할까?
55 실수로 깨뜨린 물건을 똑같이 만들어 준다.
11 말로 못 한 이야기를 음성 메시지로 몇 번씩 녹음한다.
34 너무 늦기 전에 친구의 기분부터 살핀다.
62 방해받을까 걱정돼 둘만 있을 시간을 만든다.
처음 대련 영상을 돌려본다. 어디에서 일시 정지를 누를까?
20 갑작스러운 공격에 당황한 순간
43 동료들의 위치를 확인하지 않았던 순간
75 같은 실수를 두 번 반복한 순간
14 한 박자 늦게 반응한 순간
옥상정원에서 함께 쉬던 친구가 울기 시작한다.
32 더 상처받을까 걱정돼 조용히 마음을 달래 준다.
01 무슨 말을 해야 할지 몰라 등을 토닥인다.
50 갑작스러운 눈물에 당황해 손수건을 꺼낸다.
63 내 자리가 사라진 것 같아 조금 거리를 둔다.
구조 실습에서 단 한 장면만 다시 해볼 수 있다면?
44 신호를 뒤늦게 알아차린 순간
12 위험할까 봐 경고 방송을 너무 일찍 울린 순간
05 들것을 놓쳤던 그 순간
71 지휘를 맡고도 의견을 말하지 못한 순간
새 장비에 딱 한 가지 기능을 더할 수 있다.
53 남들에게 가려져도 눈에 띄는 내 전용 깃발
22 만약을 대비해 주변 잔해를 정리하는 기능
60 갑작스러운 공격을 잠시 멈추는 기능
35 지난 실수의 기억을 잠시 흐리게 하는 기능
반 친구들이 깜짝 생일 파티를 열어줬다. 속으로 드는 생각은?
30 너무 놀랐는데 표정에 다 드러났을까?
03 내 생일을 기억해 줬구나. 다들 안아주고 싶다.
24 케이크를 늦게 자르면 녹을 텐데, 온도를 낮춰야겠다.
41 고맙다는 말 대신 내 마음이 전해졌으면 좋겠다.
학기 말, 모로 교수가 딱 한 가지를 고쳐 주겠다고 한다.
65 돌이킬 수 없는 선택을 한 번만 되돌리고 싶다.
74 남들보다 늦게 배우는 내 속도를 바꾸고 싶다.
23 아무도 안 보는 곳에서 해온 일에 내 흔적을 남기고 싶다.
72 모든 경우의 수를 따지느라 밤새는 버릇을 고치고 싶다.`.split('\n').reduce((qs,s)=>{if(/^\d\d /.test(s))qs.at(-1).choices.push([+s[0],+s[1],s.slice(3)]);else qs.push({title:s,choices:[]});return qs},[])
const results=`과잉 반사|놀라는 순간 근육이 폭발적으로 가속해 공격을 피한다.|긴장이 풀리면 무릎에 힘이 빠진다.
무언의 악력|입 밖으로 내지 못한 말이 쌓일수록 손아귀 힘이 강해진다.|힘을 푼 뒤엔 손가락을 펴기 어렵다.
예비 심장|위험을 예상하면 몸에 산소를 비축해 오래 달리거나 잠수한다.|비축량을 다 쓰면 숨이 가빠진다.
보호색|주변 색과 질감에 맞춰 피부와 머리카락이 변한다.|원래 색으로 돌아오는 동안 색을 구별하기 어렵다.
추격 본능|앞서가는 상대와 거리가 벌어질수록 보폭과 속도가 늘어난다.|목표를 지나친 뒤에도 급정거할 수 없다.
근육 일기|실패한 동작을 근육에 새겨 다음 시도에서 자세를 교정한다.|새 동작을 익힐 때도 이전 자세가 튀어나온다.
섬광|놀라서 눈을 감으면 몸에서 눈부신 빛이 퍼진다.|다시 눈을 떠도 잠시 잔상이 남는다.
잔향|삼킨 말이 숨에 실려 압축된 음파로 터져 나온다.|몇 번 연속 쓰면 목소리가 잠긴다.
경계 신호|불안을 느낀 방향으로만 붉은 빛줄기를 쏴 위험을 알린다.|불안이 가라앉지 않으면 위치가 계속 노출된다.
별가루|손끝에서 발광 입자를 흩뿌려 어두운 곳에 자신의 경로를 남긴다.|오래 밝힐수록 체온이 떨어진다.
추진열|뒤처진 거리만큼 발바닥에서 뜨거운 공기를 내뿜어 도약한다.|착지할 때 발에 열이 남아 걷기 힘들다.
되울림|빗나간 에너지탄의 궤적을 따라 두 번째 파동을 쏜다.|같은 경로를 반복할수록 팔이 저린다.
급제동|놀란 순간 시야에 들어온 물체 하나의 속도를 낮춘다.|멈춘 물체가 무거울수록 심한 멀미가 난다.
필담|주변의 잉크를 움직여 말 대신 문장과 화살표를 그린다.|복잡한 문장을 쓰면 혀가 굳어 발음이 꼬인다.
매듭|걱정이 꼬리를 물 때 주변 실과 끈을 엮어 구조망을 짠다.|매듭이 촘촘해질수록 손끝이 저린다.
흔적|지나온 길에 남은 먼지를 모아 발자국과 손자국을 선명하게 만든다.|먼지를 오래 다루면 눈물이 멈추지 않는다.
해동선|손이 닿은 물건의 온도를 유지해 변질이나 해동을 늦춘다.|자신의 체온 조절이 불안정해진다.
원위치|방금 떨어뜨린 물건을 직전 위치까지 되돌린다.|이미 깨진 부분은 복구되지 않고 손목에 충격이 남는다.
포커페이스|깜짝 놀랐을 때 주변 사람에게 자신의 표정이 평온하게 보인다.|위험해도 표정으로 도움을 청하기 어렵다.
말 없는 편지|눈이 마주친 사람에게 짧은 감정 한 조각을 전달한다.|숨기던 감정까지 함께 건너갈 수 있다.
숨 고르기|주변의 공포를 잠재워 혼란에 빠진 사람들을 진정시킨다.|흡수한 불안이 뒤늦게 몰려온다.
주목|한 사람의 주의를 잠시 자신에게 고정해 동료를 숨긴다.|시선이 끊기면 심한 공허감에 빠진다.
느린 박자|대상의 체감 시간을 늘려 판단할 여유를 준다.|효과가 끝나면 대화와 움직임의 박자가 어긋난다.
흐린 장면|누군가의 괴로운 기억 한 장면을 잠시 흐릿하게 만든다.|자신의 최근 기억도 함께 희미해진다.
반향 지도|갑작스러운 소리의 반사를 읽어 어두운 공간의 구조를 파악한다.|큰 소리가 겹치면 방향 감각을 잃는다.
행간|말의 억양에서 상대가 망설인 순간을 감지한다.|여러 사람의 말이 겹치면 두통이 생긴다.
불길한 예감|몇 초 뒤 닥칠 위험을 피부의 따끔거림으로 감지한다.|사소한 위험에도 경보가 울려 잠들기 어렵다.
시선의 무게|누가 어느 방향에서 자신을 보고 있는지 느낀다.|인파 속에서는 목과 어깨가 돌처럼 무거워진다.
한 박자 먼저|상대의 호흡을 읽어 다음 움직임의 시작점을 짚는다.|상대가 박자를 바꾸면 자신의 호흡도 꼬인다.
오차 검출|한번 실패한 작업에서 이전과 다른 지점을 빛으로 본다.|차이가 많으면 시야가 빛으로 가득 찬다.
깜짝 쿠션|위험에 놀라는 순간 충격을 흡수하는 공기주머니를 만든다.|잘못 놀라도 발동해 시야를 가린다.
말풍선|하지 못한 말이 공중에 글자 모양 발판으로 나타난다.|발판을 오래 유지할수록 속마음이 더 많이 드러난다.
여분|미리 챙기지 못할까 걱정한 도구의 복제품을 하나 만든다.|걱정이 풀리는 순간 도구가 사라진다.
이정 깃발|자신을 중심으로 멀리서도 보이는 빛의 깃발을 세운다.|깃발이 서 있는 동안 자리를 벗어날 수 없다.
막차|동료가 지나간 틈에 짧은 다리를 만들어 뒤따라간다.|마지막 사람이 건너면 다리가 무너지고 다리에 힘이 풀린다.
수선 조각|자신이 망가뜨린 물건에 꼭 맞는 임시 부품을 만든다.|원래 구조를 잊으면 부품이 부스러진다.
찰나|반사적으로 눈을 감는 동안 근처 물체 하나의 시간을 멈춘다.|눈을 뜨면 심한 안구 통증이 남는다.
문틈|벽 너머로 소리만 통하는 작은 공간 통로를 연다.|닫은 뒤에도 한동안 반대편의 소리가 들린다.
대피선|미리 표시한 지점으로 닿아 있는 동료 한 명을 돌려보낸다.|사용 직후 자신은 한동안 움직이지 못한다.
사각지대|아무도 자신을 보지 않는 순간 가장 가까운 그늘로 이동한다.|이동 직후 시야가 어두워진다.
한 걸음|눈앞의 목적지까지 남은 공간을 한 걸음 길이로 접는다.|잠시 거리 감각을 잃어 계단도 조심해야 한다.
취소선|손에 닿은 물체의 위치와 상태를 2초 전으로 되돌린다.|자신은 그 2초 동안의 일을 기억하지 못한다.
깜짝 교환|예상치 못한 충격을 받으면 손에 쥔 두 물건의 성질이 바뀐다.|어떤 성질이 바뀔지는 선택할 수 없다.
묵언 계약|스스로 적은 약속을 지키는 동안 관련 기술 하나가 강화된다.|약속을 어기면 그 기술을 하루 동안 쓸 수 없다.
보험|미리 예상해 적어 둔 사고가 일어나면 피해를 한 번 줄인다.|예상과 다른 사고에는 평소보다 더 크게 지친다.
엔딩 크레딧|물건에 손을 대면 완성에 기여한 사람들의 이름이 차례로 떠오른다.|명단이 길면 익숙한 사람의 이름도 잠시 떠오르지 않는다.
뒤늦은 재능|훈련을 마치고 한숨 자면 연습한 기술의 감각이 선명해진다.|충분히 쉬지 못하면 전날 배운 감각까지 흐려진다.
두 번째 기회|방금 실패한 동작을 한 번 더 시도할 힘을 얻는다.|재시도에 성공해도 두 번의 피로가 한꺼번에 온다.`.split('\n').map((s,k)=>{const [n,d,b]=s.split('|');return [types[Math.floor(k/6)],n,d,b,worries[k%6]]})
function diagnose(answers){
 const picks=answers.map((a,i)=>questions[i].choices[a])
 // Earlier instinctive answers break equal vote counts.
 function winner(axis){
  const scores=Array(8).fill(0)
  picks.forEach((p,i)=>scores[p[axis]]+=1+0.25/(2**i))
  return scores.indexOf(Math.max(...scores))
 }
 return winner(0)*6+winner(1)
}
function quiz(i,a){
 if(i===questions.length){
 const k=diagnose(a),[t,n,d,b,c]=results[k]
 beginExam(k)
 show(`<div class="eyebrow">PRISM · ${t}계</div><h2>${n}</h2><div class="diagnosis"><strong>콤플렉스</strong><p>${c}</p><strong>능력 효과</strong><p>${d}</p><strong>부작용</strong><p>${b}</p></div><small>페르소나 구상을 위한 가상 진단입니다.</small><div class="reportActions"><button class="id" onclick="openReport(${k})">진단서 발급</button><button onclick="student(${k})">이 능력으로 학생증 만들기</button></div><button class="opt" onclick="quiz(0,[])">다시 하기</button>`)
 return
 }
 const {title,choices}=questions[i]
 show(`<div class="eyebrow">능력 진단　${String(i+1).padStart(2,'0')} / ${questions.length}</div><progress value="${i+1}" max="${questions.length}"></progress><h2 tabindex="-1">${title}</h2>`+choices.map(([,,s],j)=>`<button class="opt answer" onclick="quiz(${i+1},[${[...a,j]}])">${s}</button>`).join('')+(i?`<button class="prev" onclick="quiz(${i-1},[${a.slice(0,-1)}])">‹ 이전 질문</button>`:''))
 $('article h2').focus({preventScroll:true})
}
function student(k,i){
const record=Number.isInteger(i)?people[i]:null
const stage=['제어','제어','발현','제어','제어','발현','숙련','제어','숙련','숙련 · 진화','숙련','숙련']

show(`<div class="eyebrow">PRISM ACADEMY</div><h2>모바일 학생증</h2><img id="cardView" alt="학생증 미리보기" style="max-height:none">${record?`<button class="prev" onclick="profile(${i})">인물 정보로 돌아가기</button>`:`장치에서 다운로드가 안 되면 위 이미지를 길게 눌러 저장하세요.<label>이름<input id="nickname" maxlength="14" placeholder="이름"></label><label>능력<input id="skill" maxlength="20" placeholder="미발현" value="${results[k]?.[1]||''}"></label><label>발현 단계<select id="phase">${['잠재','발현','제어','숙련'].map((n,i)=>'<option '+(i===Number(k!=null)?'selected':'')+'>'+n+'</option>').join('')}</select></label><div class="picTools"><label for="photo">사진 선택<input type="file" id="photo" accept="image/*" aria-label="증명사진 선택"></label><button type="button" id="pastePic">사진 붙여넣기</button></div><small id="photoStatus" role="status">사진은 발급 버튼을 누르기 전까지 기기 안에서만 사용됩니다.</small><small>입력한 내용은 창을 닫으면 초기화됩니다. 발급 내역은 이 브라우저에 남습니다.</small>`}<button class="id" id="save">PNG 저장</button>`)
if(Number.isInteger(k)&&!record){
 $('#nickname').value=exam.name
 const reportBtn=document.createElement('button')
 reportBtn.className='episodeLink';reportBtn.textContent='진단서 보기'
 reportBtn.onclick=()=>openReport(k,true)
 $('article').append(reportBtn)
}
const canvas=document.createElement("canvas"),c=canvas.getContext("2d");canvas.width=960;canvas.height=590;const view=$("#cardView");let photo
function draw(){const g=c.createLinearGradient(0,0,960,590);g.addColorStop(0,'#071e45');g.addColorStop(1,'#275ce4');c.fillStyle=g;c.fillRect(0,0,960,590)
function label(t,x,y,s,col='white',w=550){c.fillStyle=col;c.font='bold '+s+'px sans-serif';c.fillText(t,x,y,w)}
label('PRISM',52,94,62);label('STUDENT ID',685,87,34,'#ffdc48')
c.fillStyle='#ffffff22';c.fillRect(54,152,274,342)
if(photo){let z=Math.min(photo.width/274,photo.height/342)*(record ? 0.85 : 1);c.drawImage(photo,(photo.width-274*z)/2,record?0:(photo.height-342*z)/2,274*z,342*z,54,152,274,342)}else label('△',122,360,135)
label(record?record[0]:$('#nickname').value.trim()||'이름',382,232,60);label(record?record[2]:'1학년   /   F급 후보생',382,301,32,'#c9ddff');label('ABILITY    ·    '+(record?stage[i]:$('#phase').value),382,407,28,'#ffdc48');label(record?record[4]:$('#skill').value.trim()||'미발현',382,473,42);label('2042    /    PRISM INTERNATIONAL HERO ACADEMY',55,553,23,"#d7ebff",850);view.src=canvas.toDataURL()}
if(record){
 const im=new Image()
 $('#save').disabled=true
 im.onload=()=>{if(!view.isConnected)return;photo=im;draw();$('#save').disabled=false}
 im.onerror=()=>{view.alt='학생증 사진을 불러오지 못했습니다.'}
 im.src=pic(record[0],'00')
}else{
 draw();$('article').oninput=draw
const file=$('#photo'),status=$('#photoStatus')
let rev=0
function loadPhoto(f){
 if(!f)return
 const current=++rev,im=new Image(),url=URL.createObjectURL(f)
 exam.loading=true;exam.resetIssue?.();status.textContent='사진 불러오는 중…'
 im.onload=()=>{URL.revokeObjectURL(url);if(current!==rev||!view.isConnected)return;exam.loading=false;try{exam.portrait=cropPortrait(im);photo=im;draw();status.textContent='사진을 적용했어요. 크랙에 쓰려면 아래에서 발급하세요.'}catch(err){status.textContent=err.message}exam.resetIssue?.()}
 im.onerror=()=>{URL.revokeObjectURL(url);if(current===rev&&view.isConnected){exam.loading=false;exam.resetIssue?.()}if(current===rev)status.textContent='사진을 읽지 못했어요. JPG나 PNG로 다시 선택해 주세요.'}
 im.src=url
}
file.onchange=()=>{const f=file.files?.[0];file.value='';loadPhoto(f)}
file.onclick=()=>{status.textContent='선택창이 열리지 않으면 Chrome이나 Safari에서 이 페이지를 열거나 사진을 복사해 붙여 넣어 주세요.'}
$('#pastePic').onclick=async()=>{
 try{
  for(const item of await navigator.clipboard.read()){
   const mime=item.types.find(t=>t.startsWith('image/'))
   if(mime){loadPhoto(await item.getType(mime));return}
  }
  status.textContent='복사된 사진이 없어요. 갤러리에서 사진을 먼저 복사해 주세요.'
 }catch{status.textContent='이 브라우저에서는 클립보드를 읽을 수 없어요. 외부 브라우저에서 사진 선택을 눌러 주세요.'}
}
$('#pastePic').hidden=!navigator.clipboard?.read
view.parentElement.onpaste=e=>{const f=e.clipboardData?.files?.[0];if(f?.type.startsWith('image/')){e.preventDefault();loadPhoto(f)}}

}
if(!record)issuePanel($('article'),k)
attachCrack($('article'),k,true,false,record?i:null)
$('#save').onclick=()=>{const a=document.createElement('a');a.download=record?'PRISM-'+record[0].replaceAll(' ','')+'.png':'PRISM-ID.png';a.href=view.src;document.body.append(a);a.click();a.remove()}
}
modal.onclose=()=>{$('article').onpaste=null;exam={};modal.classList.remove('underground');$('article').oninput=null;$('article').replaceChildren()}
