(function () {
  var btn = document.querySelector('.nav-toggle');
  var nav = document.getElementById('main-nav');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      btn.textContent = open ? 'Close' : 'Menu';
    });
  }
})();

// Quote forms without a Web3Forms key: send nothing and say so clearly.
document.querySelectorAll('form[data-unconnected]').forEach(function (form) {
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var s = form.querySelector('.form-status');
    s.textContent = 'Nothing was sent. This preview form is not connected yet.';
    s.classList.add('show');
  });
});
