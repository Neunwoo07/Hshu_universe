// 50문제. 형식: [문제, 정답, 오답1, 오답2, 오답3]  (보기 순서는 실행할 때 섞습니다)
const QUESTIONS = [
  ['형석고가 있는 지역은?', '충북 증평', '경기 수원', '서울 강남', '부산 해운대'],
  ['꼬꼬빌(COCOVILL)의 정체는?', '아무도 모르는 최소기업', '대기업', '정부기관', '협동조합'],
  ['Project C.O.C.O.의 목적은?', '인간을 닭처럼 만드는 것', '닭을 인간처럼 만드는 것', '급식 개선', '학교 건설'],
  ['C.O.C.O.의 뜻은?', 'Cleaners Of Critical Operation', 'Chicken Of Crazy Offices', 'Cooking Of Cold Orders', 'Chefs Of Cafeteria Operation'],
  ['감염은 무엇을 통해 퍼지나?', '급식', '공기', '수돗물', '교복'],
  ['꼬꼬빌이 유통하는 것은?', '유통기한 지난 닭가슴살', '신선한 소고기', '두부', '라면'],
  ['꼬꼬빌의 유통 경로로 침투당한 배달망은?', '풀무원', '쿠팡', '마켓컬리', '우체국'],
  ['안철근의 직업은?', '풀무원 배달부', '택시기사', '경찰', '요리사'],
  ['형석고 정문에 설치된 것은?', '깃발', '분수대', '동상', '시계탑'],
  ['깃봉의 모양은?', '똥', '별', '닭', '하트'],
  ['깃발 기둥은 무엇으로 되어 있나?', '닭다리뼈', '철근', '대나무', '얼음'],
  ['급식실에 매일 나오지만 아무도 안 먹는 메뉴는?', '닭가슴살', '김치', '돈가스', '떡볶이'],
  ['급식(닭가슴살)을 먹는 유일한 학생은?', '전다은', '안세형', '이재현', '김수욱'],
  ['방송실의 녹음파일을 열면 어떻게 되나?', '기기가 고장난다', '노래가 나온다', '불이 꺼진다', '문이 잠긴다'],
  ['내부고발자는 누구인가?', '전홍기', '연은숙', '안철근', '정빅뱅'],
  ['전홍기의 현재 상태는?', '실종', '퇴직', '입원', '해외 출장'],
  ['3101번 학생은?', '안세형', '이재현', '전우철', '정우주'],
  ['3102번 학생은?', '이재현', '안세형', '김수욱', '양지우'],
  ['3103번 학생은?', '전우철', '정우주', '이재현', '장우혁'],
  ['3104번 학생은?', '정우주', '김수욱', '안세형', '양지우'],
  ['3105번 학생은?', '김수욱', '전우철', '정우주', '장우혁'],
  ['3106번 학생은?', '양지우', '장우혁', '이재현', '안세형'],
  ['3107번 학생은?', '장우혁', '양지우', '김수욱', '전우철'],
  ['안세형 무릎에 있는 것은?', '성장과 함께 커지는 점', '흉터', '문신', '멍'],
  ['안세형의 형은?', '안재혁', '안재민', '이재민', '안철근'],
  ['안재혁이 자주 입고 학교에 나타나는 옷은?', '군복', '교복', '트레이닝복', '정장'],
  ['전우철 놀리기 1티어는?', '안세형', '이재현', '정우주', '김수욱'],
  ['전우철에게 이식된 것은?', '실험적 닭 간', '돼지 간', '인공 심장', '소 간'],
  ['연은숙의 직업은?', '꼬꼬빌 청소부', '급식 조리사', '교사', '간호사'],
  ['오늘의 괴담: 연은숙이 청소하면 왜 ___?', '더 더러워질까', '더 깨끗해질까', '사라질까', '시끄러워질까'],
  ['전다은은 전우철의 누구인가?', '누나', '여동생', '사촌', '엄마'],
  ['전다은이 먹은 급식의 양은?', '04123인분', '3인분', '100인분', '1인분'],
  ['전다은은 실험 결과 무엇이 되었나?', '판다', '닭', '오리', '고양이'],
  ['전다은이 나타난다는 시간은?', '점심시간 12:00~13:00', '새벽 3시', '야자 시간', '하교 시간'],
  ['이재현의 특징은?', '키가 작고 트림을 자주 함', '키 크고 과묵함', '천재', '운동선수'],
  ['이재민의 직업은?', '요리사', '의사', '군인', '교사'],
  ['이재민의 습관은?', '"맛만 본다"며 전부 다 먹음', '아무것도 안 먹음', '요리를 안 함', '채식만 함'],
  ['정우주가 짝사랑했던 사람은?', '한예우', '김현아', '김소연', '전다은'],
  ['정우주 가족의 배경은?', '탈북자', '재외동포', '유학생', '귀농 가족'],
  ['정우주의 아빠는?', '정빅뱅', '정근태', '장병직', '양석훈'],
  ['김수욱의 장래희망은?', '국어교사', '의사', '요리사', '군인'],
  ['김수욱이 국어를 가르치는 사람들은?', '정우주네 가족', '안세형네 가족', '전우철네 가족', '이재현네 가족'],
  ['김수욱의 옆집에 있다는 사람은?', '\'여친?\'', '꼬꼬빌 회장', '풀무원 배달부', '전다은'],
  ['양지우의 별명은?', '울보새끼', '급식왕', '수학왕', '판다'],
  ['양지우를 어장관리하는 사람은?', '김현아', '한예우', '김소연', '장서정'],
  ['양석훈이 운영하는 곳은?', '프라임 수학학원', '스타 영어학원', '꼬꼬빌', '풀무원 대리점'],
  ['프라임 엘리베이터를 잘 누르면 갈 수 있다는 곳은?', '지하실', '옥상', '원장실', '주차장'],
  ['장우혁의 누나와 그 남자친구의 이름은?', '장서정 / 정근태', '전다은 / 안재혁', '장서정 / 안재혁', '전다은 / 정근태'],
  ['형석고 공식 상징 이미지에 나오는 신발의 색은?', '노란색', '빨간색', '파란색', '검은색'],
  ['장우혁네 엄마는 모두 몇 명?', '187명', '1명', '18명', '1,000명'],
];

var order = [], idx = 0, correct = 0, startTime = 0, timer = null, userName = '';
var LIMIT_MS = 2 * 60 * 60 * 1000; // 재응시 제한 2시간
var $ = function (id) { return document.getElementById(id); };

function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function fmt(sec) { var m = Math.floor(sec / 60), s = sec % 60; return m + '분 ' + (s < 10 ? '0' : '') + s + '초'; }

function remainMs() {
  try { var last = parseInt(localStorage.getItem('hshu_last') || '0', 10); return Math.max(0, last + LIMIT_MS - Date.now()); }
  catch (e) { return 0; }
}
function showLock() {
  var r = remainMs();
  if (r > 0) {
    $('lock').classList.remove('hidden');
    $('lock').textContent = '⏳ 재응시는 2시간 뒤부터 가능해요! 남은 시간: ' + Math.floor(r / 3600000) + '시간 ' + Math.ceil((r % 3600000) / 60000) + '분';
    $('startBtn').disabled = true;
    $('startBtn').style.opacity = .5;
  } else {
    $('lock').classList.add('hidden');
    $('startBtn').disabled = false;
    $('startBtn').style.opacity = 1;
  }
}

function startQuiz() {
  userName = $('uname').value.trim();
  if (!userName) { alert('이름을 먼저 입력해 주세요!'); return; }
  if (remainMs() > 0) { showLock(); return; }
  var random = document.querySelector('input[name=mode]:checked').value === 'random';
  order = QUESTIONS.map(function (_, i) { return i; });
  if (random) order = shuffle(order);
  idx = 0; correct = 0; startTime = Date.now();
  $('intro').classList.add('hidden'); $('play').classList.remove('hidden');
  timer = setInterval(function () { $('time').textContent = '⏱ ' + fmt(Math.floor((Date.now() - startTime) / 1000)); }, 500);
  showQ();
}

function showQ() {
  var q = QUESTIONS[order[idx]];
  $('qno').textContent = '문제 ' + (idx + 1) + ' / ' + QUESTIONS.length;
  $('sc').textContent = '맞춘 개수: ' + correct;
  $('prog').style.width = (idx / QUESTIONS.length * 100) + '%';
  $('qtext').textContent = q[0];
  var opts = shuffle(q.slice(1));
  var box = $('opts'); box.innerHTML = '';
  opts.forEach(function (o) {
    var b = document.createElement('button');
    b.className = 'opt'; b.textContent = o;
    b.onclick = function () { pick(b, o === q[1], q[1]); };
    box.appendChild(b);
  });
  $('next').classList.add('hidden');
}

function pick(btn, ok, answer) {
  document.querySelectorAll('.opt').forEach(function (b) {
    b.disabled = true;
    if (b.textContent === answer) b.classList.add('right');
  });
  if (ok) { correct++; beep('pop'); } else { btn.classList.add('wrong'); beep('spooky'); }
  $('sc').textContent = '맞춘 개수: ' + correct;
  $('next').textContent = idx === QUESTIONS.length - 1 ? '결과 보기 🎉' : '다음 문제 ➡';
  $('next').classList.remove('hidden');
}

function nextQ() {
  idx++;
  if (idx >= QUESTIONS.length) finish(); else showQ();
}

function finish() {
  clearInterval(timer);
  var sec = Math.floor((Date.now() - startTime) / 1000);
  var score = Math.round(correct / QUESTIONS.length * 100);
  var g = gradeOf(score);
  try {
    localStorage.setItem('hshu_last', String(Date.now()));
    var list = JSON.parse(localStorage.getItem('hshu_rank') || '[]');
    list.push({ name: userName, score: score, time: sec, at: Date.now() });
    localStorage.setItem('hshu_rank', JSON.stringify(list));
  } catch (e) {}
  $('play').classList.add('hidden'); $('result').classList.remove('hidden');
  $('rname').textContent = userName + '님의 결과';
  $('rscore').textContent = score + '점 (' + correct + '/' + QUESTIONS.length + ')';
  $('rtime').textContent = '걸린 시간: ' + fmt(sec);
  $('rgrade').innerHTML = '<b>' + g.title + '</b><br>' + g.msg;
  $('rankLink').href = 'rank.html?n=' + encodeURIComponent(userName) + '&s=' + score + '&t=' + sec;
}

window.onload = function () { showLock(); setInterval(showLock, 30000); };
