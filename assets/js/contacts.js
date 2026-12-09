(function () {
  'use strict';
  var dialog = document.createElement('dialog');
  dialog.className = 'number-picker';
  dialog.setAttribute('aria-labelledby', 'numberPickerTitle');
  dialog.innerHTML = '<div class="picker-heading"><h2 id="numberPickerTitle"></h2><button type="button" class="icon-btn" aria-label="Закрыть">×</button></div><p>Выберите удобный номер</p><div class="picker-options"></div>';
  document.body.appendChild(dialog);
  dialog.querySelector('button').onclick = function () { dialog.close(); };
  dialog.addEventListener('click', function(e) { if (e.target === dialog) { var r=dialog.getBoundingClientRect(); if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) dialog.close(); } });
  document.addEventListener('click', function(e) {
    var a = e.target.closest('a[href]');
    if (!a || a.closest('.number-picker')) return;
    var url = new URL(a.href, location.href), wa = url.hostname === 'wa.me', phone = url.protocol === 'tel:';
    if (!wa && !phone) return;
    e.preventDefault(); e.stopImmediatePropagation();
    dialog.querySelector('h2').textContent = wa ? 'Написать в WhatsApp' : 'Позвонить';
    var options=dialog.querySelector('.picker-options'); options.replaceChildren();
    [{number:SITE.whatsapp,label:SITE.phone,hint:'Основной номер'},{number:SITE.secondaryDigits,label:SITE.secondaryPhone,hint:'Дополнительный номер'}].forEach(function(n) {
      var link=document.createElement('a'); link.className='contact-row';
      link.href=wa ? 'https://wa.me/'+n.number+url.search : 'tel:+'+n.number;
      if(wa){link.target='_blank';link.rel='noopener';}
      var text=document.createElement('span'), b=document.createElement('b'), small=document.createElement('small');
      b.textContent=n.label;small.textContent=n.hint;text.append(b,small);link.append(text);options.append(link);
    });
    dialog.showModal();
  }, true);
})();
