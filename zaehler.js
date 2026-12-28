/* Besucherzähler für badischquiz.de – anonym, ohne Cookies, ohne Namen oder IP-Adressen.
   Zählt pro Tag und Seite: a = Aufrufe, b = Besucher (Geräte), g = fertige Runden „Wort vum Daa“.
   Krimis: unter „seite--stufe“ steht in g, wie viele Geräte eine Stufe erreicht haben (jedes Gerät je Stufe einmal). */
(() => {
  let aus = false;
  try { aus = localStorage.getItem("jj-nicht-zaehlen") === "1"; } catch (e) {}
  if (aus) return;
  const DB = "https://duellieren-mit-schnitzeljagd-default-rtdb.europe-west1.firebasedatabase.app/zaehler/";
  let seite = location.pathname.toLowerCase().replace(/index\.html$/, "").replace(/\.html$/, "")
    .replace(/^\/+|\/+$/g, "").replace(/\//g, "-") || "index";
  if (!/^[a-z0-9_-]{1,40}$/.test(seite)) seite = "andere";
  const d = new Date(), z = n => String(n).padStart(2, "0");
  const tag = d.getFullYear() + "-" + z(d.getMonth() + 1) + "-" + z(d.getDate());
  let s = {};
  try { s = JSON.parse(localStorage.getItem("jj-zaehler") || "{}"); } catch (e) {}
  if (s.t !== tag) s = { t: tag, p: {} };
  const plus = { ".sv": { increment: 1 } }, u = {};
  u[seite + "/a"] = plus;
  u["_alle/a"] = plus;
  if (!s.p[seite]) { u[seite + "/b"] = plus; s.p[seite] = 1; }
  if (!s.alle) { u["_alle/b"] = plus; s.alle = 1; }
  const merk = () => { try { localStorage.setItem("jj-zaehler", JSON.stringify(s)); } catch (e) {} };
  merk();
  fetch(DB + tag + ".json", { method: "PATCH", body: JSON.stringify(u), keepalive: true }).catch(() => {});
  document.addEventListener("daa-fertig", () => {
    if (s.g) return;
    s.g = 1; merk();
    fetch(DB + tag + "/daa/g.json", { method: "PUT", body: JSON.stringify(plus), keepalive: true }).catch(() => {});
  });
  /* Krimis: wie weit wird gespielt? Ohne Netz (z. B. im Wald) wird die Meldung später nachgeholt. */
  let st = {};
  try { st = JSON.parse(localStorage.getItem("jj-stufen") || "{}"); } catch (e) {}
  const stMerk = () => { try { localStorage.setItem("jj-stufen", JSON.stringify(st)); } catch (e) {} };
  const unterwegs = {};
  const melde = k => {
    if (unterwegs[k]) return;
    unterwegs[k] = 1;
    fetch(DB + tag + "/" + k + "/g.json", { method: "PUT", body: JSON.stringify(plus), keepalive: true })
      .then(r => { if (r.ok) { st[k] = 1; stMerk(); } }).catch(() => {}).then(() => { delete unterwegs[k]; });
  };
  const nachholen = () => Object.keys(st).forEach(k => { if (!st[k]) melde(k); });
  document.addEventListener("jj-stufe", e => {
    const k = seite + "--" + e.detail;
    if (k in st || !/^[a-z0-9-]{1,12}$/.test(e.detail)) return;
    st[k] = 0; stMerk(); melde(k);
  });
  addEventListener("online", nachholen);
  nachholen();
})();
