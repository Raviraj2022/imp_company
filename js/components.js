/* Shared header, footer, mobile menu, scroll reveal and counters. Loaded on every page. */
(function () {
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var C = TV.company, current = document.body.getAttribute('data-page') || 'home';

  var logo = function (extra) {
    return '<a class="logo" href="index.html" ' + (extra || '') + ' aria-label="' + C.name + ' home"><i></i><span>Techie<b>Venture</b></span></a>';
  };

  /* Header */
  var links = TV.pages.map(function (p) {
    return '<li><a class="l' + (p[0] === current ? ' on' : '') + '" href="' + p[1] + '">' + p[2] + '</a></li>';
  }).join('');
  var hdr = $('#site-header');
  if (hdr) {
    hdr.innerHTML =
      '<header><div class="wrap nav">' + logo() +
      '<nav id="nav" aria-label="Main"><ul>' + links + '</ul></nav>' +
      '<a class="btn" href="contact.html">Get a quote</a>' +
      '<button class="burger" id="burger" aria-label="Open menu" aria-expanded="false">☰</button></div></header>';
    $('#burger').onclick = function () {
      var o = $('#nav').classList.toggle('open');
      this.setAttribute('aria-expanded', o);
    };
  }

  /* Footer */
  var ftr = $('#site-footer');
  if (ftr) {
    var fl = function (arr) { return arr.map(function (a) { return '<li><a href="' + a[0] + '">' + a[1] + '</a></li>'; }).join(''); };
    ftr.innerHTML =
      '<footer><div class="wrap"><div class="fg">' +
      '<div>' + logo('style="color:#fff"') + '<p style="margin-top:14px;font-size:14.5px;max-width:300px">Software, cloud and security services for growing businesses.</p></div>' +
      '<div><h4>Company</h4><ul>' + fl([['about.html', 'About'], ['case-studies.html', 'Case Studies'], ['careers.html', 'Careers'], ['insights.html', 'Insights']]) + '</ul></div>' +
      '<div><h4>Services</h4><ul>' + fl([['services.html', 'Software development'], ['services.html', 'Cloud and DevOps'], ['services.html', 'Cybersecurity'], ['services.html', 'Managed IT']]) + '</ul></div>' +
      '<div><h4>Contact</h4><ul><li>' + C.email + '</li><li>' + C.phone + '</li><li>Pune, India</li><li><a href="contact.html">Send a message</a></li></ul></div>' +
      '</div><div class="copy"><span>© 2026 ' + C.name + '. All rights reserved.</span><span>Privacy Policy · Terms of Service</span></div></div></footer>';
  }

  /* Scroll reveal and counters */
  document.documentElement.classList.add('js');
  function countUp(el) {
    var n = +el.dataset.n, s = el.dataset.s || '', t0 = null;
    function f(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / 1400, 1);
      el.textContent = Math.round(n * (1 - Math.pow(1 - p, 3))) + s;
      if (p < 1) requestAnimationFrame(f);
    }
    requestAnimationFrame(f);
  }
  function startCount(c) { if (!c.dataset.done) { c.dataset.done = 1; countUp(c); } }

  if (!('IntersectionObserver' in window)) {
    $$('.rv').forEach(function (e) { e.classList.add('in'); });
    $$('[data-n]').forEach(function (e) { e.textContent = e.dataset.n + (e.dataset.s || ''); });
  } else {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add('in');
          var c = $('[data-n]', e.target);
          if (c) startCount(c);
          io.unobserve(e.target);
        }
      });
    }, { threshold: .15 });
    $$('.rv').forEach(function (e) { io.observe(e); });
    /* Safety net: nothing stays hidden if the observer never fires */
    setTimeout(function () {
      $$('.rv').forEach(function (e) { e.classList.add('in'); });
      $$('[data-n]').forEach(startCount);
    }, 2500);
  }
})();
