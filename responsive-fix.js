/* King of Poets — responsive fix (small companion script)
   Add AFTER engine.js in index.html:
   <script src="responsive-fix.js"></script>
   It does three things only:
   1. auto-turns the touch pad ON on touch devices (it is OFF by default);
   2. shows a "rotate to landscape" hint on portrait phones;
   3. adds a Fullscreen button to the top bar. */
(function () {
  'use strict';
  var pad = document.getElementById('touch-pad');
  var btnTouch = document.getElementById('btn-touch');
  var stage = document.getElementById('stage-wrap');
  var topActions = document.querySelector('.top-actions');
  var isTouch = window.matchMedia('(pointer: coarse)').matches ||
    'ontouchstart' in window;

  // 1. Touch devices: show the pad straight away.
  if (isTouch && pad && btnTouch) {
    pad.classList.remove('hidden');
    pad.setAttribute('aria-hidden', 'false');
    btnTouch.textContent = 'Pad: ON';
  }

  // 2. Portrait-phone hint. A 16:9 fighter is not readable at ~213px tall.
  if (isTouch && stage) {
    var hint = document.createElement('div');
    hint.id = 'rotate-hint';
    hint.textContent = '手機請轉橫來玩：直向畫面太細，字會睇唔到。轉橫後畫布會放大，觸控掣亦會貼底。';
    stage.appendChild(hint);
    var updateHint = function () {
      var portrait = window.matchMedia('(orientation: portrait)').matches;
      var narrow = window.innerWidth <= 820;
      hint.classList.toggle('show', portrait && narrow);
    };
    window.addEventListener('resize', updateHint);
    window.addEventListener('orientationchange', updateHint);
    updateHint();
  }

  // 3. Fullscreen button (desktop + mobile).
  if (topActions && !document.getElementById('btn-fullscreen')) {
    var btn = document.createElement('button');
    btn.id = 'btn-fullscreen';
    btn.className = 'ui-btn';
    btn.textContent = '⛶ Fullscreen';
    btn.addEventListener('click', function () {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else if (document.documentElement.requestFullscreen) {
        document.documentElement.requestFullscreen();
      }
    });
    topActions.appendChild(btn);
  }
})();
