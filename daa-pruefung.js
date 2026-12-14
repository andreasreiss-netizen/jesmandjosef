/* daa-pruefung.js – prüft beim Öffnen von „Wort vum Daa“, ob die Erinnerung
   auf diesem Gerät wirklich angemeldet ist. Ändert nichts am Spiel selbst. */
(function () {
  "use strict";
  var KEY = "jj-daa-push";

  function lies() {
    try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { return null; }
  }
  function istIOS() {
    return /iPad|iPhone|iPod/.test(navigator.userAgent) ||
      (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  }
  function istHomescreen() {
    return (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) ||
      window.navigator.standalone === true;
  }

  // Sucht die Karte „Derf i di erinnere?“ der Seite (Frage nach der Erinnerung).
  function frageKarte() {
    var kandidaten = document.querySelectorAll("h1,h2,h3,h4,strong,b,p,div");
    for (var i = 0; i < kandidaten.length; i++) {
      var k = kandidaten[i];
      if (k.children.length === 0 && /Derf i di erinnere/.test(k.textContent)) {
        var el = k;
        while (el.parentElement && el.parentElement !== document.body &&
               !/Nei, danke/.test(el.textContent)) el = el.parentElement;
        return el;
      }
    }
    return null;
  }

  function hinweis(titel, text, knopf, ziel) {
    if (document.getElementById("jj-pruef")) return;
    var ende = ziel || document.getElementById("end");
    var box = document.createElement("div");
    box.id = "jj-pruef";
    box.setAttribute("role", "alert");
    box.style.cssText = [
      "max-width:520px", "margin:18px auto 0", "padding:14px 16px", "text-align:left",
      "background:#FFF8E1", "color:#222", "border:2px solid #F5C400",
      "border-radius:14px", "box-shadow:0 6px 24px rgba(0,0,0,.18)",
      "font:15px/1.4 system-ui,-apple-system,sans-serif"
    ].join(";");
    // Ohne Endbildschirm (sollte nicht vorkommen) unten am Rand einblenden.
    if (!ende) box.style.cssText += ";position:fixed;left:12px;right:12px;bottom:12px;z-index:9999";

    var h = document.createElement("strong");
    h.textContent = titel;
    h.style.cssText = "display:block;margin-bottom:4px;font-size:16px";
    var p = document.createElement("div");
    p.textContent = text;

    var zeile = document.createElement("div");
    zeile.style.cssText = "display:flex;gap:8px;margin-top:10px;justify-content:flex-end";

    var zu = document.createElement("button");
    zu.type = "button";
    zu.textContent = "Schließe";
    zu.style.cssText = "padding:8px 12px;border-radius:10px;border:1px solid #ccc;background:#fff;font:inherit";
    zu.onclick = function () { box.remove(); };
    zeile.appendChild(zu);

    if (knopf) {
      var b = document.createElement("button");
      b.type = "button";
      b.textContent = knopf.text;
      b.style.cssText = "padding:8px 12px;border-radius:10px;border:0;background:#C8102E;color:#fff;font:inherit;font-weight:600";
      b.onclick = knopf.tun;
      zeile.appendChild(b);
    }

    box.appendChild(h);
    box.appendChild(p);
    box.appendChild(zeile);
    (ende || document.body).appendChild(box);
  }

  // Gerät war angemeldet, ist es aber nicht mehr: alte Einstellung löschen,
  // damit die Seite beim nächsten Mal wieder die Frage nach der Erinnerung zeigt.
  function neuAnmelden() {
    try { localStorage.removeItem(KEY); } catch (e) {}
    location.reload();
  }

  async function pruefe() {
    var cfg = lies();
    var eingeschaltet = !!(cfg && cfg.id && cfg.h != null && !cfg.nei);
    var kannPush = "serviceWorker" in navigator && "PushManager" in window && "Notification" in window;

    // iPhone/iPad im normalen Safari: dort gehen Erinnerungen grundsätzlich nicht.
    // Die Frage der Seite ausblenden (sie würde nur zu „Hoppla“ führen) und
    // stattdessen erklären, wie's übers Symbol geht.
    if (istIOS() && !istHomescreen()) {
      var karte = frageKarte();
      if (karte) {
        for (var i = 0; i < karte.children.length; i++) karte.children[i].style.display = "none";
      }
      hinweis(
        "Erinnerung nur übers Symbol",
        "Uffem iPhone un iPad kummt d'Erinnerung nur, wenn du „Wort vum Daa“ übers Symbol uffem Home-Bildschirm uffmachsch. " +
        "So gehts: In Safari uff Teile tippe → „Zum Home-Bildschirm“ → dann übers neie Symbol spiele un d'Erinnerung aaschalte.",
        null,
        karte
      );
      if (karte) {
        var b = document.getElementById("jj-pruef");
        if (b) { b.style.margin = "0"; b.style.boxShadow = "none"; }
      }
      return;
    }

    if (!eingeschaltet || !kannPush) return;

    var ok = Notification.permission === "granted";
    if (ok) {
      try {
        var reg = await navigator.serviceWorker.getRegistration("/daa");
        var sub = reg && reg.pushManager ? await reg.pushManager.getSubscription() : null;
        ok = !!sub;
      } catch (e) {
        ok = false;
      }
    }

    if (!ok) {
      var gesperrt = Notification.permission === "denied";
      hinweis(
        "Erinnerung isch nit aktiv",
        gesperrt
          ? "Uff dem Grät sin Mitteilunge für „Wort vum Daa“ gsperrt. Schalt sie in de Iistellunge unter Mitteilunge wieder aa un meld dich dann nei aa."
          : "Die Seite hät gmeint, d'Erinnerung wär aa – uff dem Grät isch sie aber nit aagmeldet. Tipp uff „Nei aamelde“ un schalt sie nomol aa.",
        { text: "Nei aamelde", tun: neuAnmelden }
      );
    }
  }

  // Erst prüfen, wenn das Rätsel fertig ist – nicht mitten im Spiel.
  var geprueft = false;
  function amEnde() {
    if (geprueft) return;
    geprueft = true;
    setTimeout(pruefe, 600);
  }
  document.addEventListener("daa-fertig", amEnde);

  // Heute schon gespielt: Endbildschirm ist beim Laden schon sichtbar.
  function schonFertig() {
    var ende = document.getElementById("end");
    if (ende && !ende.hidden) amEnde();
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", schonFertig);
  } else {
    schonFertig();
  }
})();
