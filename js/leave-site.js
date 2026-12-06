(function () {
  var modal = document.getElementById('leave-modal');
  if (!modal) return;
  var pending = null;
  var stay = document.getElementById('leave-stay');
  var go = document.getElementById('leave-continue');
  function close() {
    modal.hidden = true;
    pending = null;
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-leave-site]');
    if (!a) return;
    e.preventDefault();
    pending = a.getAttribute('href');
    modal.hidden = false;
    if (stay) stay.focus();
  });
  if (stay) stay.addEventListener('click', close);
  if (go) go.addEventListener('click', function () {
    if (pending) window.location.href = pending;
    else close();
  });
  modal.addEventListener('click', function (e) {
    if (e.target === modal) close();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !modal.hidden) close();
  });
})();
