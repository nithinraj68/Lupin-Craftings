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
  document.querySelectorAll('[data-cart-name]').forEach(function (b) {
    b.addEventListener('click', function () {
      var n = b.getAttribute('data-cart-name'), sz = b.getAttribute('data-cart-size'), pr = +b.getAttribute('data-cart-price');
      LC.Cart.add({ key: 'mf:' + n, name: 'Microfiber: ' + n, custom: false, size: sz, price: pr, priceText: LC.money(pr) });
      var t = b.textContent; b.textContent = '✓ Added'; b.disabled = true;
      setTimeout(function () { b.textContent = t; b.disabled = false; }, 1200);
      LC.toast('Added to cart: ' + n);
      var cb = document.getElementById('lc-cart-btn'); if (cb) { cb.classList.remove('bump'); void cb.offsetWidth; cb.classList.add('bump'); }
    });
  });
})();
