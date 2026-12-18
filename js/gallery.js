// tap a screenshot to see it full size; arrows, swipe or keys to move between them
(function () {
  var figs = Array.prototype.slice.call(document.querySelectorAll('.gallery figure'));
  if (!figs.length) return;
  var box = document.createElement('div');
  box.className = 'lightbox';
  box.innerHTML = '<img alt=""><div class="cap"></div><button class="x" aria-label="Close">&times;</button>' +
    '<button class="prev" aria-label="Previous">&#8249;</button><button class="next" aria-label="Next">&#8250;</button>';
  document.body.appendChild(box);
  var img = box.querySelector('img'), cap = box.querySelector('.cap'), cur = 0;
  function show(i) {
    cur = (i + figs.length) % figs.length;
    var f = figs[cur];
    img.src = f.getAttribute('data-full');
    img.alt = f.querySelector('img').alt;
    cap.textContent = f.querySelector('figcaption') ? f.querySelector('figcaption').textContent : '';
    box.classList.add('open');
  }
  function close() { box.classList.remove('open'); }
  figs.forEach(function (f, i) { f.addEventListener('click', function () { show(i); }); });
  box.querySelector('.x').addEventListener('click', close);
  box.querySelector('.prev').addEventListener('click', function (e) { e.stopPropagation(); show(cur - 1); });
  box.querySelector('.next').addEventListener('click', function (e) { e.stopPropagation(); show(cur + 1); });
  box.addEventListener('click', function (e) { if (e.target === box) close(); });
  document.addEventListener('keydown', function (e) {
    if (!box.classList.contains('open')) return;
    if (e.key === 'Escape') close();
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });
  var sx = null;
  box.addEventListener('touchstart', function (e) { sx = e.touches[0].clientX; }, { passive: true });
  box.addEventListener('touchend', function (e) {
    if (sx === null) return;
    var dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) > 50) show(cur + (dx < 0 ? 1 : -1));
  });
})();
