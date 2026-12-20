/* Fügt auf jeder Seite einen dezenten Impressum-Link am Seitenende ein. */
(function () {
  if (document.getElementById('impressum-footer')) return;
  var f = document.createElement('div');
  f.id = 'impressum-footer';
  f.style.cssText = 'text-align:center;font:13px/1.4 system-ui,sans-serif;padding:14px 10px 22px;opacity:.75;';
  var a = document.createElement('a');
  a.href = '/impressum.html';
  a.textContent = 'Impressum';
  a.style.cssText = 'color:inherit;text-decoration:underline;';
  f.appendChild(a);
  (document.body || document.documentElement).appendChild(f);
})();
