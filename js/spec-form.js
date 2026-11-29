// Spec pages: turns the order form into a prefilled WhatsApp message.
(function () {
  var f = document.querySelector('.sp-form'); if (!f) return;
  var btn = f.querySelector('.sp-send');
  function val(n) { var e = f.querySelector('[name="' + n + '"]'); return e ? e.value.trim() : ''; }
  btn.addEventListener('click', function () {
    var make = val('make'), model = val('model');
    if (!make || !model) { LC.toast('Please fill in the car make and model'); (f.querySelector(!make ? '[name="make"]' : '[name="model"]')).focus(); return; }
    var lines = ['Hello Lupin Craftings, I would like to enquire about the ' + f.getAttribute('data-kind') + '.', 'Car: ' + make + ' ' + model];
    if (val('colour')) lines.push('Colour: ' + val('colour'));
    if (val('size')) lines.push('Size: ' + val('size'));
    if (val('logos')) lines.push('Additional logos: ' + val('logos'));
    if (val('notes')) lines.push('Notes: ' + val('notes'));
    window.open(LC.wa(lines.join('\n')), '_blank', 'noopener');
  });
})();
