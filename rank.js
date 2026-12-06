var $ = function (id) { return document.getElementById(id); };
function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
function fmt(sec) { return Math.floor(sec / 60) + '분 ' + ('0' + (sec % 60)).slice(-2) + '초'; }
function sortList(l) { return l.slice().sort(function (a, b) { return b.score - a.score || a.time - b.time; }); }

var params = new URLSearchParams(location.search);
var shared = null;
if (params.get('d')) {
  try { shared = JSON.parse(decodeURIComponent(escape(atob(params.get('d'))))); } catch (e) { shared = null; }
}

var local = [];
try { local = JSON.parse(localStorage.getItem('hshu_rank') || '[]'); } catch (e) {}
var list = sortList(shared || local).slice(0, 20);

if (shared) $('mode').textContent = '📨 친구가 공유한 랭킹을 보고 있어요! (내 기록은 아래 버튼으로 돌아가서 확인)';
else if (!local.length) $('mode').textContent = '아직 기록이 없어요. 퀴즈를 풀면 여기에 올라와요!';
else $('mode').textContent = '이 브라우저에 저장된 기록이에요.';

// 링크로 전달된 개인 결과 카드
if (params.get('n') && params.get('s')) {
  var sc = parseInt(params.get('s'), 10), g = gradeOf(sc);
  $('mine').classList.remove('hidden');
  $('mine').innerHTML = '<b>' + esc(params.get('n')) + '</b> : ' + sc + '점 · ' + fmt(parseInt(params.get('t') || '0', 10)) +
    '<br><span class="note">' + g.title + ' — ' + g.msg + '</span>';
}

var rows = list.map(function (r, i) {
  var g = gradeOf(r.score), medal = ['🥇', '🥈', '🥉'][i] || (i + 1);
  return '<tr><td>' + medal + '</td><td>' + esc(r.name) + '</td><td>' + r.score + '점</td><td>' + fmt(r.time) +
    '</td><td class="cm"><b>' + g.title + '</b><br>' + g.msg + '</td></tr>';
}).join('');
$('rows').innerHTML = rows || '<tr><td colspan="5">기록 없음</td></tr>';

function copyText(text, done) {
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, function () { prompt('복사해서 공유하세요', text); });
  else prompt('복사해서 공유하세요', text);
}
function shareRank() {
  var top = sortList(local).slice(0, 10);
  if (!top.length) { alert('공유할 기록이 아직 없어요. 퀴즈를 먼저 풀어보세요!'); return; }
  var d = btoa(unescape(encodeURIComponent(JSON.stringify(top))));
  var url = location.origin + location.pathname + '?d=' + encodeURIComponent(d);
  if (location.protocol === 'file:') url = location.href.split('?')[0] + '?d=' + encodeURIComponent(d);
  copyText(url, function () { alert('🔗 랭킹 링크가 복사됐어요! 친구에게 붙여넣기 하세요.'); });
}
