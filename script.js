// Highlight the current page in the navigation
(function () {
  var section = document.body.dataset.section;
  var target = section === 'home' ? 'index.html' : section + '.html';
  document.querySelectorAll('nav a').forEach(function (a) {
    var active = a.getAttribute('href') === target;
    a.classList.toggle('active', active);
    if (active) a.setAttribute('aria-current', 'page');
  });
})();

// Photo lightbox
var box = document.getElementById('lightbox');
var zoom = document.getElementById('zoom');
var previous;

function closeBox() {
  box.hidden = true;
  zoom.removeAttribute('src');
  if (previous) previous.focus();
}

document.addEventListener('click', function (e) {
  var p = e.target.closest('[data-light]');
  if (p) {
    previous = p;
    zoom.src = p.dataset.light;
    var img = p.querySelector('img');
    zoom.alt = img ? img.alt : '';
    box.hidden = false;
    box.querySelector('button').focus();
  }
  if (e.target === box || e.target.closest('.close')) closeBox();
});

document.addEventListener('keydown', function (e) {
  if (e.key === 'Escape' && !box.hidden) closeBox();
});

// Featured lesson carousel (home page only)
(function () {
  var featured = document.getElementById('featured');
  var data = document.getElementById('featured-data');
  if (!featured || !data) return;
  var slides = JSON.parse(data.textContent);
  var index = 0;
  var prev = document.getElementById('prev');
  var next = document.getElementById('next');

  function show() {
    featured.innerHTML = slides[index];
    document.getElementById('dots').textContent = (index + 1) + ' / ' + slides.length;
    prev.disabled = index === 0;
    next.disabled = index === slides.length - 1;
  }

  prev.onclick = function () { if (index > 0) { index--; show(); } };
  next.onclick = function () { if (index < slides.length - 1) { index++; show(); } };
  show();
})();
