/* Fügt auf jeder Seite einen dezenten Link-Block (Impressum, Datenschutz) am Seitenende ein. */
(function () {
  if (document.getElementById('impressum-footer')) return;
  var f = document.createElement('div');
  f.id = 'impressum-footer';
  f.style.cssText = 'text-align:center;font:13px/1.4 system-ui,sans-serif;padding:14px 10px 22px;opacity:.75;';
  [['Impressum', '/impressum.html'], ['Datenschutz', '/datenschutz.html']].forEach(function (l, i) {
    if (i) f.appendChild(document.createTextNode(' · '));
    var a = document.createElement('a');
    a.href = l[1];
    a.textContent = l[0];
    a.style.cssText = 'color:inherit;text-decoration:underline;';
    f.appendChild(a);
  });
  (document.body || document.documentElement).appendChild(f);
})();
