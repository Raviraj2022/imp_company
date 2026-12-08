/* Home page: services preview, tech ticker, testimonials, hero network animation */
(function () {
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  $('#homeSvc').innerHTML = TV.services.map(function (s) { return TV.serviceCard(s, false); }).join('');
  var items = TV.stack.concat(TV.stack);
  $('#track').innerHTML = items.map(function (t) { return '<span>' + t + '</span>'; }).join('');

  /* Testimonials */
  var qs = TV.quotes, qi = 0, box = $('#qs');
  $('#qdots').innerHTML = qs.map(function (_, i) { return '<button aria-label="Show testimonial ' + (i + 1) + '" data-i="' + i + '"></button>'; }).join('');
  function paint(i) {
    box.innerHTML = '<p class="quote">“' + qs[i][0] + '”</p><p class="who">' + qs[i][1] + '</p>';
    $$('#qdots button').forEach(function (d, k) { d.classList.toggle('on', k === i); });
  }
  function show(i) { qi = i; box.style.opacity = 0; setTimeout(function () { paint(i); box.style.opacity = 1; }, 250); }
  box.style.transition = 'opacity .3s';
  paint(0);
  $$('#qdots button').forEach(function (d) { d.onclick = function () { show(+d.dataset.i); }; });
  setInterval(function () { show((qi + 1) % qs.length); }, 6000);

  /* Hero network canvas */
  var c = $('#net'), x = c.getContext('2d'), W = 0, H = 0, pts = [], m = { x: -999, y: -999 };
  function size() {
    var r = c.getBoundingClientRect(); W = c.width = r.width; H = c.height = r.height; pts = [];
    var n = Math.min(70, Math.floor(W / 16));
    for (var i = 0; i < n; i++) pts.push({ x: Math.random() * W, y: Math.random() * H, vx: (Math.random() - .5) * .4, vy: (Math.random() - .5) * .4 });
  }
  c.parentNode.addEventListener('mousemove', function (e) { var r = c.getBoundingClientRect(); m.x = e.clientX - r.left; m.y = e.clientY - r.top; });
  window.addEventListener('resize', function () { W = 0; });
  function draw() {
    if (!W) size();
    x.clearRect(0, 0, W, H);
    for (var i = 0; i < pts.length; i++) {
      var p = pts[i]; p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > W) p.vx *= -1;
      if (p.y < 0 || p.y > H) p.vy *= -1;
      x.beginPath(); x.arc(p.x, p.y, 2.2, 0, 6.3);
      x.fillStyle = i % 5 === 0 ? 'rgba(224,36,59,.8)' : 'rgba(93,100,110,.45)'; x.fill();
      for (var j = i + 1; j < pts.length; j++) {
        var q = pts[j], d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < 120) { x.strokeStyle = 'rgba(93,100,110,' + (.18 * (1 - d / 120)) + ')'; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(q.x, q.y); x.stroke(); }
      }
      var dm = Math.hypot(p.x - m.x, p.y - m.y);
      if (dm < 150) { x.strokeStyle = 'rgba(224,36,59,' + (.45 * (1 - dm / 150)) + ')'; x.beginPath(); x.moveTo(p.x, p.y); x.lineTo(m.x, m.y); x.stroke(); }
    }
    requestAnimationFrame(draw);
  }
  draw();
})();
