const byId=id=>document.getElementById(id);
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;}
const promptGroups=[
 ['수업에 활용하는 웹앱',[
  ['랜덤 발표자 뽑기','학생 인원수를 입력하면 번호를 무작위로 뽑는 웹앱을 만들어 줘. 추첨 애니메이션과 당첨 번호 표시, 중복 당첨 방지, 다시 시작 기능을 넣어 줘. 학생 이름 대신 번호를 사용해 줘.'],
  ['수업용 퀴즈 게임','[교과 또는 단원]의 내용을 학습하는 객관식 퀴즈 게임 웹앱을 만들어 줘. 예시 문제 10개, 문제별 선택지, 즉시 정오답 확인, 점수와 결과 화면, 다시 도전하기 기능을 넣어 줘. 문제는 쉽게 수정할 수 있게 해 줘.'],
  ['학습 카드 만들기','[교과 또는 단원]의 개념을 학습하는 카드 웹앱을 만들어 줘. 카드를 클릭하면 앞면의 개념과 뒷면의 설명이 뒤집히게 하고, 이전·다음 카드 이동, 카드 섞기, 학습 진행 표시 기능을 넣어 줘. 예시 카드도 10개 만들어 줘.'],
  ['수업용 타이머','교실 화면에 띄워 사용할 수업용 타이머 웹앱을 만들어 줘. 분과 초 설정, 시작·일시정지·초기화, 큰 카운트다운 숫자, 종료 알림음과 화면 효과 기능을 넣어 줘.'],
  ['찬반 토론 투표','[토론 주제]에 대해 찬성 또는 반대에 투표할 수 있는 웹앱을 만들어 줘. 익명 투표, 중복 투표 방지, 실시간으로 갱신되는 인원수와 비율 그래프, 교사용 결과 초기화 기능을 넣어 줘. 여러 기기에서 참여한 결과를 서버에 저장해 공유할 수 있게 하고, 개인 정보는 수집하지 말아 줘.']
 ]],
 ['교사 업무에 활용하는 웹앱',[
  ['특별실 예약','학교의 [특별실 이름]을 예약하는 웹앱을 만들어 줘. 주간 달력에서 날짜와 교시별 예약 상황을 확인하고 빈 시간에 예약하거나 내 예약을 취소할 수 있게 해 줘. 중복 예약을 방지하고 여러 기기에서 예약 현황을 공유할 수 있도록 서버에 저장해 줘. 실습에는 가상의 별칭과 예시 예약만 사용해 줘.'],
  ['청소 구역 배정','교실 청소 구역을 자동으로 배정하는 웹앱을 만들어 줘. 학생 수와 청소 구역, 각 구역의 필요 인원을 입력하면 학생 번호를 무작위로 겹치지 않게 배정하고, 결과를 표로 표시하고 다시 배정하거나 복사할 수 있게 해 줘.'],
  ['자리 배치 도우미','교실 자리 배치 웹앱을 만들어 줘. 학생 수와 좌석의 행·열 수를 입력하면 교실 좌석을 교탁 방향까지 포함해 시각적으로 표시하고, 학생 번호를 무작위로 배치하거나 두 자리를 교환할 수 있게 해 줘. 원하는 좌석을 고정하고 배치를 다시 섞는 기능도 넣어 줘.'],
  ['업무 체크리스트','교사가 업무를 관리할 수 있는 체크리스트 웹앱을 만들어 줘. 업무 이름, 마감일, 중요도를 등록하고 완료 여부를 체크할 수 있게 해 줘. 오늘 할 일과 미완료 업무를 구분해서 표시하고, 수정·삭제 및 저장 기능도 넣어 줘. 실제 학생 정보는 입력하지 않도록 해 줘.'],
  ['교직원 연수 서명부','교직원 연수의 참석을 확인하는 서명부 웹앱을 만들어 줘. 연수명과 날짜 표시, 참석자 별칭 입력, 화면에 손가락이나 마우스로 서명하기, 서명 지우기, 제출 및 관리자용 참석 현황 확인 기능을 넣어 줘. 실습에서는 가상의 이름과 모의 서명만 사용하고, 실제 인적 정보와 서명은 공개 웹앱에 게시되지 않도록 해 줘.']
 ]],
 ['재미있는 체험형 웹앱',[
  ['나의 교사 유형 테스트','나의 교사 유형을 알아보는 재미있는 성향 테스트 웹앱을 만들어 줘. 수업과 학교생활에 관련된 10개의 선택형 질문을 보여 주고, 답변에 따라 4가지 교사 유형 중 하나와 재미있는 설명, 각 유형의 장점을 결과로 보여 줘. 다시 테스트하기 기능을 넣고 심리 진단이 아닌 오락용임을 알려 줘.'],
  ['오늘의 급식 월드컵','좋아하는 학교 급식 메뉴를 고르는 이상형 월드컵 웹앱을 만들어 줘. 대표 급식 메뉴 16개를 준비하고 매 라운드마다 두 메뉴 중 하나를 선택해 16강부터 결승까지 진행하도록 만들어 줘. 최종 우승 메뉴를 축하 효과와 함께 보여 주고 다시 시작할 수 있게 해 줘.'],
  ['나만의 별자리 만들기','나만의 별자리를 만드는 웹앱을 만들어 줘. 밤하늘에 여러 별을 표시하고 원하는 별을 순서대로 클릭하면 선으로 연결되게 해 줘. 연결 지우기와 초기화, 별자리 이름과 이야기를 작성하는 기능, 완성한 그림을 이미지로 저장하는 기능을 넣어 줘.'],
  ['우리 반 가상 반려동물','우리 반의 가상 반려동물을 키우는 귀여운 웹앱을 만들어 줘. 반려동물 이름 정하기, 먹이 주기, 놀아주기, 휴식하기 버튼으로 상태가 변하고 일정 활동을 하면 성장하는 모습을 보여 줘. 활동과 성장 기록은 브라우저에 저장하고 초기화할 수 있게 해 줘. 학생 개인정보는 사용하지 말아 줘.']
 ]]
];
const promptDialog=byId('prompt-dialog'),promptState=byId('prompt-copy-state'),promptFallback=byId('prompt-fallback'),promptText=byId('prompt-copy-text');
let copiedTopic=null;
async function copyTopic(topic,payload,button){
  promptText.value=payload+' 디자인은 사용하기 쉽고 모바일에서도 잘 보이도록 만들어 줘.';
  let copied=false;
  try{await navigator.clipboard.writeText(promptText.value);copied=true;promptFallback.hidden=true}
  catch{
    promptFallback.hidden=false;promptText.focus();promptText.select();
    try{copied=document.execCommand('copy')}catch{}
    if(copied){promptFallback.hidden=true;button.focus()}
  }
  if(copiedTopic)copiedTopic.classList.remove('copied');
  copiedTopic=copied?button:null;
  if(copiedTopic)copiedTopic.classList.add('copied');
  promptState.textContent=copied?'✓ '+topic+' — 복사 완료!':'자동 복사가 안 됐어요. 아래 문장을 직접 복사해 주세요.';
}
for(const [title,topics] of promptGroups){
  const group=el('section','prompt-group');group.append(el('h4',null,title));
  for(const [topic,payload] of topics){
    const button=el('button','prompt-topic',topic);button.type='button';
    const icon=el('span','prompt-copy-icon');icon.setAttribute('aria-hidden','true');button.append(icon);
    button.addEventListener('click',()=>copyTopic(topic,payload,button));group.append(button);
  }
  byId('prompt-topics-list').append(group);
}
