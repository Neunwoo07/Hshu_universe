// 공통 기능: 떠다니는 별 / 효과음 / 풀무원 광고 재생·일시정지
(function () {
  var YT_ID = 'WBtbMLk43a0';
  var AD_SRC = 'assets/audio/pulmuone.mp3'; // 이 파일을 넣으면 YouTube 대신 이 파일이 재생됩니다.

  // ---------- 별 배경 ----------
  var icons = ['⭐', '✨', '🌟', '💫', '🐔', '🧼', '👟', '🍗'];
  var box = document.createElement('div');
  box.id = 'stars';
  for (var i = 0; i < 22; i++) {
    var s = document.createElement('span');
    s.className = 'star';
    s.textContent = icons[i % icons.length];
    s.style.left = Math.random() * 100 + '%';
    s.style.top = Math.random() * 100 + '%';
    s.style.fontSize = 16 + Math.random() * 18 + 'px';
    s.style.animationDelay = -Math.random() * 6 + 's';
    box.appendChild(s);
  }
  document.body.appendChild(box);

  // ---------- 효과음 (파일 없이 WebAudio로 생성) ----------
  var actx;
  window.beep = function (kind) {
    try {
      actx = actx || new (window.AudioContext || window.webkitAudioContext)();
      var seqs = {
        pop:   [[660, .08], [880, .1]],
        boing: [[220, .1], [330, .1], [440, .12]],
        spooky:[[300, .15], [250, .15], [200, .2]],
        cluck: [[900, .05], [700, .05], [900, .05], [700, .08]],
      };
      var seq = seqs[kind] || seqs.pop, t = actx.currentTime;
      seq.forEach(function (n) {
        var o = actx.createOscillator(), g = actx.createGain();
        o.type = kind === 'spooky' ? 'sawtooth' : 'square';
        o.frequency.value = n[0];
        g.gain.setValueAtTime(.12, t);
        g.gain.exponentialRampToValueAtTime(.001, t + n[1]);
        o.connect(g); g.connect(actx.destination);
        o.start(t); o.stop(t + n[1]);
        t += n[1];
      });
    } catch (e) {}
  };
  var kinds = ['pop', 'boing', 'spooky', 'cluck'];
  window.soundFor = function (name, isAd) {
    if (isAd) { window.playAd(); return; }
    var k = 0; for (var i = 0; i < name.length; i++) k += name.charCodeAt(i);
    window.beep(kinds[k % kinds.length]);
  };

  // ---------- 풀무원 광고 ----------
  var mode = 'audio', audio = new Audio(AD_SRC), yt = null, ytReady = false, wantPlay = false;
  audio.preload = 'auto'; audio.loop = true;
  audio.addEventListener('error', function () { mode = 'yt'; status('YouTube로 재생'); });

  var bar = document.createElement('div');
  bar.id = 'adbar';
  bar.innerHTML = '🎵 풀무원 광고<br><button id="adPlay">▶ 재생</button><button id="adPause">⏸ 일시정지</button>' +
    '<span id="adstatus">대기 중</span>';
  document.body.appendChild(bar);
  var wrap = document.createElement('div');
  wrap.id = 'ytwrap'; wrap.innerHTML = '<div id="ytplayer"></div>';
  document.body.appendChild(wrap);
  function status(t) { var e = document.getElementById('adstatus'); if (e) e.textContent = t; }

  function loadYT() {
    if (window.YT && window.YT.Player) { makeYT(); return; }
    if (document.getElementById('yt-api')) return;
    var sc = document.createElement('script');
    sc.id = 'yt-api'; sc.src = 'https://www.youtube.com/iframe_api';
    document.head.appendChild(sc);
    window.onYouTubeIframeAPIReady = makeYT;
  }
  function makeYT() {
    if (yt) return;
    yt = new YT.Player('ytplayer', {
      width: '1', height: '1', videoId: YT_ID,
      playerVars: { playsinline: 1, loop: 1, playlist: YT_ID },
      events: {
        onReady: function () { ytReady = true; if (wantPlay) yt.playVideo(); },
        onStateChange: function (e) {
          if (e.data === 1) status('재생 중 🎶');
          if (e.data === 2) status('일시정지');
        },
        onError: function () { status('재생 실패 😢 (아래 링크로 열기)'); window.open('https://youtu.be/' + YT_ID, '_blank'); },
      },
    });
  }

  window.playAd = function () {
    wantPlay = true;
    if (mode === 'audio') {
      audio.play().then(function () { status('재생 중 🎶'); }).catch(function () { mode = 'yt'; window.playAd(); });
      return;
    }
    if (!yt) { status('불러오는 중...'); loadYT(); }
    else if (ytReady) yt.playVideo();
  };
  window.pauseAd = function () {
    wantPlay = false;
    if (mode === 'audio') { audio.pause(); status('일시정지'); }
    else if (yt && ytReady) yt.pauseVideo();
  };
  document.getElementById('adPlay').onclick = window.playAd;
  document.getElementById('adPause').onclick = window.pauseAd;
})();
