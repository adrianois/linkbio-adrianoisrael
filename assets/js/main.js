  // Filtro de e-books
  var filters = document.querySelectorAll('.filter');
  var books = document.querySelectorAll('.book');
  filters.forEach(function(btn){
    btn.addEventListener('click', function(){
      filters.forEach(function(b){ b.classList.remove('active'); });
      btn.classList.add('active');
      var f = btn.getAttribute('data-filter');
      books.forEach(function(book){
        var show = (f === 'all' || book.getAttribute('data-cat') === f);
        book.style.display = show ? '' : 'none';
      });
    });
  });
  // Copiar e-mail
  var copyBtn = document.getElementById('copyEmail');
  var toast = document.getElementById('toast');
  copyBtn.addEventListener('click', function(){
    var email = 'adriano.israel@live.com';
    function showToast(msg){ toast.textContent = msg; toast.classList.add('show'); setTimeout(function(){ toast.classList.remove('show'); }, 2200); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(email).then(function(){ showToast('E-mail copiado: ' + email); }).catch(function(){ showToast(email); });
    } else {
      var ta = document.createElement('textarea'); ta.value = email; document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); showToast('E-mail copiado: ' + email); } catch(e){ showToast(email); }
      document.body.removeChild(ta);
    }
  });
