/* Page-specific rendering. Each block runs only if its target exists on the current page. */
TV.serviceCard = function (s, full) {
  return '<div class="card rv"><div class="ico"><svg viewBox="0 0 24 24">' + TV.icons[s[0]] + '</svg></div><h3>' + s[1] + '</h3><p>' + s[2] + '</p>' +
    (full ? '<ul>' + s[3].map(function (x) { return '<li>' + x + '</li>'; }).join('') + '</ul>' : '') +
    '<a class="link" href="contact.html">Ask about this <span>→</span></a></div>';
};

(function () {
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  /* Services page */
  if ($('#allSvc')) $('#allSvc').innerHTML = TV.services.map(function (s) { return TV.serviceCard(s, true); }).join('');

  /* Case studies page */
  if ($('#wgrid')) {
    $('#wgrid').innerHTML = TV.works.map(function (w) {
      return '<div class="card rv" data-c="' + w[0] + '"><div class="thumb">' +
        '<i style="width:' + w[5][0][2] + 'px;height:' + w[5][0][2] + 'px;left:' + w[5][0][0] + 'px;top:' + w[5][0][1] + 'px"></i>' +
        '<i style="width:' + w[5][1][2] + 'px;height:' + w[5][1][2] + 'px;left:' + w[5][1][0] + 'px;top:' + w[5][1][1] + 'px;opacity:.35"></i></div>' +
        '<h3>' + w[1] + '</h3><p>' + w[2] + '</p><div class="metric">' +
        w[3].map(function (m) { return '<div><b>' + m[0] + '</b><small>' + m[1] + '</small></div>'; }).join('') + '</div>' +
        w[4].map(function (t) { return '<span class="tag">' + t + '</span>'; }).join('') + '</div>';
    }).join('');
    $$('#wtabs .tab').forEach(function (b) {
      b.onclick = function () {
        $$('#wtabs .tab').forEach(function (x) { x.classList.remove('on'); });
        b.classList.add('on');
        $$('#wgrid .card').forEach(function (c) { c.classList.toggle('hide', b.dataset.f !== 'all' && c.dataset.c !== b.dataset.f); });
      };
    });
  }

  /* Insights page */
  if ($('#blog')) {
    $('#blog').innerHTML = TV.posts.map(function (p, i) {
      return '<article class="card rv"><div class="thumb" style="height:130px"><i style="width:' + (50 + i * 12) + 'px;height:' + (50 + i * 12) + 'px;left:' + (30 + i * 30) + 'px;top:' + (20 + (i % 3) * 25) + 'px"></i></div>' +
        '<span class="tag" style="margin-top:0">' + p[0] + '</span><h3 style="margin-top:12px">' + p[1] + '</h3><p>' + p[2] + '</p>' +
        '<a class="link" href="insights.html">Read article <span>→</span></a></article>';
    }).join('');
  }

  /* Careers page */
  if ($('#jobs')) {
    $('#jobs').innerHTML = TV.jobs.map(function (j) {
      return '<div class="card rv job"><div><h3>' + j[0] + '</h3><p>' + j[1] + '</p></div><a class="btn ghost" href="contact.html?role=' + encodeURIComponent(j[0]) + '">Apply</a></div>';
    }).join('');
  }

  /* Contact page: contact details, service list, prefill from links (?service= or ?role=) */
  if ($('#cf')) {
    var C = TV.company;
    $('#c-address').textContent = C.address; $('#c-email').textContent = C.email;
    $('#c-phone').textContent = C.phone; $('#c-hours').textContent = C.hours;
    $('#f-svc').innerHTML = TV.services.map(function (s) { return '<option>' + s[1] + '</option>'; }).join('');
    var q = new URLSearchParams(location.search);
    if (q.get('role')) { $('#f-msg').value = 'I would like to apply for: ' + q.get('role') + '.'; }
    $('#cf').addEventListener('submit', function (e) {
      e.preventDefault();
      var n = $('#f-name').value.trim(), m = $('#f-mail').value.trim(), o = $('#ok');
      o.style.display = 'block';
      if (!n || !/^\S+@\S+\.\S+$/.test(m)) {
        o.style.cssText = 'display:block;background:#fdecee;border-color:#f0b8bf;color:#b8142a';
        o.textContent = 'Please enter your name and a valid email address.';
        return;
      }
      o.style.cssText = 'display:block';
      o.textContent = 'Thanks, ' + n + '. This form does not send messages yet; it needs to be connected to your email or CRM.';
    });
  }
})();
