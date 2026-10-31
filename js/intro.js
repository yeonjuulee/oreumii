/* oreum start screen: a night of apartment blocks drawn in dots (js/dots.js), one window lit with 오르미 asleep inside */
(function () {
'use strict';
var cv = document.getElementById('introPx'); if (!cv || !window.OreumDots) return;
var a = cv.getContext('2d');
function size() {                 // draw at the real on-screen resolution (the page may be zoomed by fit.js)
  var r = cv.getBoundingClientRect(), dpr = Math.min(3, window.devicePixelRatio || 1);
  var w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr));
  if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
}
var scene = document.querySelector('.scene-intro');
function loop(t) { if (scene.classList.contains('active')) { size(); window.OreumDots.drawIntro(a, t, cv.width, cv.height); } requestAnimationFrame(loop); }
size(); window.OreumDots.drawIntro(a, 0, cv.width, cv.height); requestAnimationFrame(loop);
document.getElementById('introStart').addEventListener('click', function () { var n = document.getElementById('nextBtn'); if (n) n.click(); });
})();
