const byId=id=>document.getElementById(id);
const videoGuide = byId('video-link-guide');
byId('open-video-guide').addEventListener('click', () => videoGuide.showModal());
videoGuide.addEventListener('click', event => {
  if (event.target !== videoGuide) return;
  const { left, right, top, bottom } = videoGuide.getBoundingClientRect();
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) {
    videoGuide.close();
  }
});
function el(tag,cls,text){const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;return e;}
const promptGroups = [
  ['재미와 상상', [
    '중력이 사라진 교실', '명화가 살아 움직이는 순간', '교과서 속 인물의 탈출',
    '우리 학교의 100년 후', '슈퍼히어로로 변신하는 선생님', '학교 운동장에 나타난 공룡',
    '외계인이 수업을 듣는 교실', '달에서 열리는 체육대회', '토성의 고리에서 스케이트 타기',
    '유리 과일을 자르는 ASMR', '손바닥 위에 펼쳐지는 작은 우주', '칠판 그림이 살아 움직이는 교실'
  ]],
  ['교과 수업과 탐구', [
    '살아 움직이는 교과서', '내 교과를 영화로 만든 예고편',
    '소설 속 한 장면', '시 속 풍경의 시각화',
    '해외 시장에서 물건을 구매하는 상황', '외국어로 길을 묻는 장면',
    '기하학적 도형으로 이루어진 도시',
    '조선 시대 장터의 풍경', '세계의 생활 문화',
    '명암에 따라 달라지는 정물', '음악이 만들어 내는 풍경',
    '나만의 올림픽 개막식', '전통 춤의 한 동작',
    '자동화 로봇의 작동 원리', '옷을 수선하는 과정',
    '친구를 배려하는 순간', '식물이 발아하는 과정',
    '물의 상태 변화', '우주에서 바라본 지구의 자전'
  ]]
];
const promptDialog = byId('prompt-dialog');
const promptState = byId('prompt-copy-state');
const promptFallback = byId('prompt-fallback');
const promptText = byId('prompt-copy-text');
let copiedTopic = null;

// Editable placeholders are included only where a teacher needs to choose a subject.
const promptTemplates = {
  '중력이 사라진 교실': '중력이 사라진 교실을 주제로 영상 만들어 줘.',
  '명화가 살아 움직이는 순간': '명화 [            ]가 살아 움직이는 순간을 주제로 영상 만들어 줘.',
  '교과서 속 인물의 탈출': '교과서 속 인물 [            ]의 탈출을 주제로 영상 만들어 줘.',
  '우리 학교의 100년 후': '100년 후의 학교에서 학생들이 [            ]을/를 활용하여 학습하는 모습을 영상으로 만들어 줘.',
  '슈퍼히어로로 변신하는 선생님': '[            ] 교과 선생님이 수업에 필요한 초능력을 가진 슈퍼히어로로 변신하는 영상을 만들어 줘.',
  '학교 운동장에 나타난 공룡': '학교 운동장에 거대한 공룡이 나타나 천천히 걸어가는 영상을 만들어 줘.',
  '외계인이 수업을 듣는 교실': '호기심 많은 외계인이 교실에서 학생들과 함께 [            ] 수업을 듣는 영상을 만들어 줘.',
  '달에서 열리는 체육대회': '달 표면에서 우주복을 입은 학생들이 [            ] 종목에 도전하는 영상을 만들어 줘.',
  '토성의 고리에서 스케이트 타기': '토성의 고리 위에서 스케이트를 타는 상상 속 장면을 영상으로 만들어 줘.',
  '유리 과일을 자르는 ASMR': '투명한 유리로 만들어진 [            ] 과일을 천천히 자르는 ASMR 영상을 만들어 줘.',
  '손바닥 위에 펼쳐지는 작은 우주': '펼친 손바닥 위에 작은 태양계가 나타나고 행성들이 움직이는 영상을 만들어 줘.',
  '칠판 그림이 살아 움직이는 교실': '교실 칠판에 그려진 [            ] 그림이 살아 움직이는 모습을 영상으로 만들어 줘.',
  '살아 움직이는 교과서': '[            ] 교과서 위에서 [            ] 학습 내용을 표현하는 입체 모형이 펼쳐지고 움직이는 영상을 만들어 줘.',
  '내 교과를 영화로 만든 예고편': '[            ] 교과의 [            ] 학습 주제를 소재로 한 영화 예고편의 인상적인 한 장면을 영상으로 만들어 줘.',
  '소설 속 한 장면': '소설 [            ]의 [            ] 장면을 등장인물과 배경이 잘 드러나도록 영상으로 만들어 줘.',
  '시 속 풍경의 시각화': '시 [            ]에 등장하는 [            ] 장면을 시의 정서와 분위기가 느껴지도록 영상으로 만들어 줘.',
  '해외 시장에서 물건을 구매하는 상황': '[            ] 나라의 시장에서 손님이 상인에게 [            ] 물건을 주문하고 구매하는 영상을 만들어 줘.',
  '외국어로 길을 묻는 장면': '낯선 도시에서 여행자가 현지인에게 [            ] 언어로 [            ]에 가는 길을 묻는 짧은 상황 영상을 만들어 줘.',
  '기하학적 도형으로 이루어진 도시': '[            ] 도형을 활용해 구성된 도시의 모습을 카메라가 천천히 이동하며 보여 주는 영상을 만들어 줘.',
  '조선 시대 장터의 풍경': '조선 시대 장터에서 상인과 사람들이 물건을 사고파는 모습을 역사적 배경과 생활상을 고려하여 영상으로 만들어 줘.',
  '세계의 생활 문화': '[            ] 지역의 [            ] 생활 문화가 드러나는 일상 속 한 장면을 실제 문화적 맥락을 고려하여 영상으로 만들어 줘.',
  '명암에 따라 달라지는 정물': '[            ] 정물에 비추는 조명의 방향이 서서히 바뀌면서 밝은 부분과 그림자가 달라지는 영상을 만들어 줘.',
  '음악이 만들어 내는 풍경': '[            ] 음악의 분위기를 색과 빛으로 표현해 줘. 음악의 리듬을 연상시키는 빛의 물결이 움직이며 환상적인 풍경을 만드는 영상을 만들어 줘.',
  '나만의 올림픽 개막식': '[            ]을 주제로 디자인된 올림픽 경기장에서 화려한 성화 점화식이 펼쳐지는 영상을 만들어 줘.',
  '전통 춤의 한 동작': '[            ] 전통 춤의 대표적인 한 동작을 의상과 움직임의 특징이 드러나도록 영상으로 만들어 줘.',
  '자동화 로봇의 작동 원리': '자동화 로봇이 센서로 [            ]을/를 감지하고 그에 따라 움직이는 모습을 영상으로 만들어 줘.',
  '옷을 수선하는 과정': '옷의 [            ] 부분을 손바느질로 수선하는 과정을 손의 움직임이 잘 보이도록 영상으로 만들어 줘.',
  '친구를 배려하는 순간': '학교에서 [            ] 상황에 처한 친구를 다른 학생이 배려하고 돕는 짧은 영상을 만들어 줘.',
  '식물이 발아하는 과정': '[            ] 씨앗에서 뿌리와 싹이 자라는 발아 과정을 타임랩스처럼 보여 주는 영상을 만들어 줘.',
  '물의 상태 변화': '물의 상태 변화 중 [            ] 과정을 학생들이 관찰할 수 있도록 실제 물의 변화에 맞춰 영상으로 만들어 줘.',
  '우주에서 바라본 지구의 자전': '우주에서 지구가 자전하며 낮과 밤의 경계가 변화하는 모습을 과학적 원리에 맞춰 영상으로 만들어 줘.'
};

async function copyTopic(topic, button) {
  const payload = promptTemplates[topic];
  if (!payload) return;
  let copied = false;
  promptText.value = payload;
  promptFallback.hidden = true;
  try {
    await navigator.clipboard.writeText(payload);
    copied = true;
  } catch {
    promptFallback.hidden = false;
    promptText.focus();
    promptText.select();
    try { copied = document.execCommand('copy'); } catch {}
    if (copied) { promptFallback.hidden = true; button.focus(); }
  }
  if (copiedTopic) copiedTopic.classList.remove('copied');
  copiedTopic = copied ? button : null;
  if (copiedTopic) copiedTopic.classList.add('copied');
  promptState.textContent = copied
    ? '✓ ' + topic + ' — 복사 완료!'
    : '자동 복사가 안 됐어요. 아래 문장을 직접 복사해 주세요.';
}

for (const [title, topics] of promptGroups) {
  const group = document.createElement('section');
  group.className = 'prompt-group';
  const heading = document.createElement('h4');
  heading.textContent = title;
  group.append(heading);
  for (const topic of topics) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'prompt-topic';
    button.textContent = topic;
    const icon = document.createElement('span');
    icon.className = 'prompt-copy-icon';
    icon.setAttribute('aria-hidden', 'true');
    button.append(icon);
    button.addEventListener('click', () => copyTopic(topic, button));
    group.append(button);
  }
  byId('prompt-topics-list').append(group);
}
