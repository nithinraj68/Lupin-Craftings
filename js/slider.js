/* Photo sliders (arrows + swipe) and WhatsApp enquiry buttons used on product pages. */
(function () {
  document.querySelectorAll('.cc-card').forEach(function (c) {
    var r = c.querySelector('.cc-slides'), n = c.querySelector('.cc-count');
    if (!r || !n) return;
    function go(d) { r.scrollBy({ left: d * r.clientWidth, behavior: 'smooth' }); }
    c.querySelector('.cc-prev').onclick = function () { go(-1); };
    c.querySelector('.cc-next').onclick = function () { go(1); };
    r.addEventListener('scroll', function () { n.textContent = (Math.round(r.scrollLeft / r.clientWidth) + 1) + ' / ' + r.children.length; });
  });
  document.querySelectorAll('[data-wa-text]').forEach(function (a) {
    a.href = LC.wa(a.getAttribute('data-wa-text')); a.target = '_blank'; a.rel = 'noopener noreferrer';
  });
})();
