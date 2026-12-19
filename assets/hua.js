/* Human Using AI v2 — page extras that live outside the rendered page:
   G toggles the 12-column grid overlay, and articles get a reading-progress bar. */
(function () {
  'use strict';
  var ov = document.createElement('div');
  ov.className = 'gridov';
  ov.setAttribute('aria-hidden', 'true');
  ov.innerHTML = '<div class="wrap">' + new Array(13).join('<i></i>') + '</div>';
  document.body.appendChild(ov);
  function toggle() { ov.classList.toggle('on'); }
  document.addEventListener('keydown', function (e) {
    var t = e.target && e.target.tagName;
    if (t === 'INPUT' || t === 'TEXTAREA' || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'g' || e.key === 'G') toggle();
  });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-grid-toggle]');
    if (b) { e.preventDefault(); toggle(); }
  });

  if (document.querySelector('.prose')) {
    var bar = document.createElement('div');
    bar.className = 'progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    var tick = function () {
      var h = document.documentElement.scrollHeight - innerHeight;
      bar.style.transform = 'scaleX(' + (h > 0 ? Math.min(1, scrollY / h) : 0) + ')';
    };
    addEventListener('scroll', tick, { passive: true });
    addEventListener('resize', tick);
    tick();
  }
})();
