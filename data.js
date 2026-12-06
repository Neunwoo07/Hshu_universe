// 형석고 유니버스 공통 데이터 (인물/가족). 설정을 바꾸고 싶으면 여기만 수정하면 됩니다.

const CHARACTERS = [
  { group: 'student', no: '3101', name: '안세형', nick: '급식 유통 통제자', ad: true,
    traits: ['피부 까무잡잡', '무릎에 점이 있음 (성장과 함께 커짐)', '형은 폐급병장 안재혁', '전우철 놀리기 1티어', '풀무원 배달망(아빠 안철근)과 연결'] },
  { group: 'student', no: '3102', name: '이재현', nick: '단순함의 최종 변수',
    traits: ['유치함 / 멍청함', '키 작음', '걷기 연습 필요', '트림을 자주 함', '순수한 게 아니라 유치한 것'] },
  { group: 'student', no: '3103', name: '전우철', nick: '실험 중심체 / 숙주',
    traits: ['존재감 없음', '엄마 연은숙을 따라 꼬꼬빌 청소부 지원!', '기억 제거', '간이 실험적 닭간으로 교체됨'] },
  { group: 'student', no: '3104', name: '정우주', nick: '감정 붕괴자 / 파괴의 시작점',
    traits: ['한예우를 짝사랑했지만 실패', '가족은 탈북자', '감정 억제 → 감정 붕괴'] },
  { group: 'student', no: '3105', name: '김수욱', nick: '국어 선생님(예정)',
    traits: ['아랍인 외모', '국어교사 지망', '정우주네 탈북자 가족에게 국어를 가르침', '옆집에 \'여친?\'이 있음 (정체불명)'] },
  { group: 'student', no: '3106', name: '양지우', nick: '울보새끼',
    traits: ['안경 쓴 울보', '김현아한테 어장당함', '아빠 양석훈이 프라임 수학학원 운영', '프라임 엘리베이터를 잘 누르면 지하실로 갈 수 있다는 소문', '다른 가족은 행방불명 (지하실 깊숙이 갇혀있다는 소문)'] },
  { group: 'student', no: '3107', name: '장우혁', nick: '(별명 미정)',
    traits: ['엄마가 187명', '지금 같이 사는 엄마는 베트남인', '아빠는 장병직, 누나는 장서정', '배 다른 동생이 3명쯤 있음 (추후 공개)'] },

  { group: 'other', no: '퇴학', name: '전다은', nick: '실험 실패체',
    traits: ['전우철의 누나', '급식을 04123인분 먹고 퇴학', '닭이 되어야 했는데 판다가 됨', '매일 점심시간(12:00~13:00)에 출몰한다는 괴담'] },
  { group: 'other', no: '꼬꼬빌', name: '연은숙', nick: '청소부 / C.O.C.O. 실행 책임자',
    traits: ['전우철·전다은의 엄마', '청소하면 왜 더 더러워질까?'] },
  { group: 'other', no: '실종', name: '전홍기', nick: '내부고발자',
    traits: ['전우철 아빠', '방송실에 진실을 녹음해 둠 (열면 기기 고장)', '실종'] },
  { group: 'other', no: '풀무원', name: '안철근', nick: '풀무원 배달부', ad: true,
    traits: ['안세형 아빠', '꼬꼬빌 유통 경로'] },
  { group: 'other', no: '요리사', name: '이재민', nick: '맛만 본다 선생',
    traits: ['이재현 형', '"맛만 본다"며 전부 다 먹는 요리사'] },
  { group: 'other', no: '프라임', name: '양석훈', nick: '프라임 원장',
    traits: ['양지우 아빠', '프라임 수학학원 운영', '엘리베이터 비밀 조작 → 지하실 (소문)'] },
  { group: 'other', no: '???', name: '장병직', nick: '장우혁 아빠',
    traits: ['장우혁·장서정의 아빠', '엄마가 187명인 집안의 가장'] },
];

// 가족 관계도: parents(윗줄) → children(아랫줄). me: true 인 사람이 본인.
const FAMILIES = [
  { title: '전우철 가족 🧪',
    parents: [
      { name: '전홍기', rel: '아빠', nick: '내부고발자', job: '(전직) 꼬꼬빌 관련', trait: '방송실에 진실을 남기고 실종' },
      { name: '연은숙', rel: '엄마', nick: '청소하면 더 더러워지는 사람', job: '꼬꼬빌 청소부', trait: 'Project C.O.C.O. 실행 책임자' },
    ],
    children: [
      { name: '전다은', rel: '누나', nick: '실험 실패체', job: '퇴학생', trait: '급식 04123인분, 닭 대신 판다가 됨' },
      { name: '전우철', rel: '본인 (3103)', nick: '실험 중심체 / 숙주', job: '학생', trait: '존재감 없음, 닭간 이식', me: true },
    ] },
  { title: '안세형 가족 🍗 (클릭하면 풀무원 광고!)', ad: true,
    parents: [
      { name: '안철근', rel: '아빠', nick: '풀무원 배달부', job: '풀무원 배달', trait: '꼬꼬빌 유통 경로' },
      { name: '김소연', rel: '엄마', nick: '휘둘리는 엄마', job: '주부', trait: '안세형에게 휘둘림, 감정불안' },
    ],
    children: [
      { name: '안재혁', rel: '형', nick: '폐급병장', job: '병장', trait: '군복 입고 자주 학교에 출몰(탈영)' },
      { name: '안세형', rel: '본인 (3101)', nick: '급식 유통 통제자', job: '학생', trait: '피부 까무잡잡, 무릎 점, 전우철 놀리기 1티어', me: true },
    ] },
  { title: '정우주 가족 🌠',
    parents: [
      { name: '정빅뱅', rel: '아빠', nick: '인민군 출신', job: '(전) 인민군', trait: '가족을 데리고 탈북' },
    ],
    children: [
      { name: '정하늘', rel: '형제자매', nick: '-', job: '-', trait: '김수욱에게 국어를 배움' },
      { name: '정자연', rel: '형제자매', nick: '-', job: '-', trait: '김수욱에게 국어를 배움' },
      { name: '정자왕', rel: '형제자매', nick: '-', job: '-', trait: '김수욱에게 국어를 배움' },
      { name: '정우주', rel: '본인 (3104)', nick: '감정 붕괴자', job: '학생', trait: '한예우 짝사랑 실패, 파괴의 시작점', me: true },
    ] },
  { title: '김수욱 가족 📚',
    parents: [],
    children: [
      { name: '옆집 \'여친?\'', rel: '정체불명', nick: '?', job: '꼬꼬빌 감시자일 수도', trait: '실제 존재 or 감시자', unknown: true },
      { name: '김수욱', rel: '본인 (3105)', nick: '국어 선생님(예정)', job: '학생', trait: '아랍인 외모, 국어교사 지망', me: true },
    ] },
  { title: '이재현 가족 🍳',
    parents: [],
    children: [
      { name: '이재민', rel: '형', nick: '맛만 본다 선생', job: '요리사', trait: '"맛만 본다"며 전부 다 먹음' },
      { name: '이재현', rel: '본인 (3102)', nick: '단순함의 최종 변수', job: '학생', trait: '유치함, 키 작음, 트림', me: true },
    ] },
  { title: '양지우 가족 🔒 (프라임)',
    parents: [
      { name: '양석훈', rel: '아빠', nick: '프라임 원장', job: '프라임 수학학원 운영', trait: '엘리베이터를 잘 누르면 지하실에 갈 수 있다는 소문' },
      { name: '다른 가족들', rel: '???', nick: '행방불명', job: '-', trait: '지하실 깊숙이 갇혀있다는 소문만 있음', unknown: true },
    ],
    children: [
      { name: '양지우', rel: '본인 (3106)', nick: '울보새끼', job: '학생', trait: '안경 쓴 울보, 김현아한테 어장당함', me: true },
    ] },
  { title: '장우혁 가족 👨‍👩‍👧‍👦',
    parents: [
      { name: '장병직', rel: '아빠', nick: '엄마 187명의 남자', job: '-', trait: '장우혁·장서정의 아빠' },
      { name: '엄마들 (총 187명)', rel: '엄마', nick: '187명', job: '-', trait: '정확한 명단은 미공개', unknown: true },
      { name: '현재 엄마', rel: '엄마 (베트남인)', nick: '지금 같이 사는 엄마', job: '-', trait: '베트남인' },
    ],
    children: [
      { name: '장서정', rel: '누나', nick: '-', job: '-', trait: '남자친구는 정근태' },
      { name: '정근태', rel: '장서정의 남친', nick: '-', job: '-', trait: '장서정과 교제 중' },
      { name: '장우혁', rel: '본인 (3107)', nick: '(별명 미정)', job: '학생', trait: '엄마가 187명', me: true },
      { name: '배 다른 동생들', rel: '동생 (약 3명)', nick: '추후 공개', job: '-', trait: '나중에 설정 추가 예정', unknown: true },
    ] },
];
