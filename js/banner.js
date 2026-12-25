(function () {
  var track = document.querySelector('.btrack');
  if (!track) return;
  var dots = document.querySelector('.bdots');
  var n = track.children.length, timer;
  function index() { return Math.round(track.scrollLeft / (track.clientWidth || 1)); }
  function go(i) { track.scrollTo({ left: i * track.clientWidth, behavior: 'smooth' }); }
  function mark() {
    var c = index();
    Array.prototype.forEach.call(dots.children, function (d, i) { d.setAttribute('aria-current', i === c); });
  }
  for (var i = 0; i < n; i++) (function (i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.setAttribute('aria-label', 'Banner ' + (i + 1));
    b.onclick = function () { go(i); start(); };
    dots.appendChild(b);
  })(i);
  function stop() { clearInterval(timer); }
  function start() {
    stop();
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    timer = setInterval(function () {
      if (!document.hidden && track.clientWidth) go((index() + 1) % n);
    }, 4500);
  }
  track.addEventListener('scroll', mark, { passive: true });
  track.addEventListener('touchstart', stop, { passive: true });
  track.addEventListener('touchend', start, { passive: true });
  mark();
  start();
})();
