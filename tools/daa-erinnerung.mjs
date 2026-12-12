// Schickt die Erinnerung „Wort vum Daa“ an alle, deren Uhrzeit erreicht ist.
// Läuft als GitHub Action (.github/workflows/daa-erinnerung.yml).
import { createRequire } from "module";
const require = createRequire(import.meta.url);

const DB_URL = "https://duellieren-mit-schnitzeljagd-default-rtdb.europe-west1.firebasedatabase.app";
const START = Date.UTC(2026, 11, 6);                      // Tag 1 von „Wort vum Daa“ (wie in daa.html)
const ALLE_JETZT = process.env.ALLE_JETZT === "true";      // Test: sofort an alle

function stopp(text, err) {
  console.log("::error::" + text);
  if (err) console.log(String(err && err.stack || err));
  process.exit(1);
}

// 1. Secrets prüfen
const pub = (process.env.VAPID_PUBLIC || "").trim();
const priv = (process.env.VAPID_PRIVATE || "").trim();
const konto = (process.env.FIREBASE_SERVICE_ACCOUNT || "").trim();
if (!pub) stopp("Secret VAPID_PUBLIC fehlt oder ist leer.");
if (!priv) stopp("Secret VAPID_PRIVATE fehlt oder ist leer.");
if (!konto) stopp("Secret FIREBASE_SERVICE_ACCOUNT fehlt oder ist leer.");
if (!/^[A-Za-z0-9_-]{80,90}$/.test(pub)) stopp(`VAPID_PUBLIC sieht falsch aus (${pub.length} Zeichen, erwartet 87, nur Buchstaben/Ziffern/-/_).`);
if (!/^[A-Za-z0-9_-]{40,46}$/.test(priv)) stopp(`VAPID_PRIVATE sieht falsch aus (${priv.length} Zeichen, erwartet 43, nur Buchstaben/Ziffern/-/_).`);
let kontoJson;
try { kontoJson = JSON.parse(konto); } catch (e) { stopp("FIREBASE_SERVICE_ACCOUNT ist kein gültiges JSON – bitte den kompletten Inhalt der Datei von { bis } einfügen.", e.message); }
if (!kontoJson.private_key || !kontoJson.client_email) stopp("FIREBASE_SERVICE_ACCOUNT ist unvollständig (private_key oder client_email fehlt).");
console.log("✓ Secrets vorhanden (Dienstkonto: " + kontoJson.client_email + ")");

// 2. Bibliotheken laden
let webpush, admin;
try { webpush = require("web-push"); admin = require("firebase-admin"); }
catch (e) { stopp("Pakete web-push / firebase-admin konnten nicht geladen werden.", e); }

try { webpush.setVapidDetails("https://badischquiz.de", pub, priv); }
catch (e) { stopp("VAPID-Schlüssel werden nicht akzeptiert.", e.message); }
console.log("✓ VAPID-Schlüssel ok");

// 3. Datenbank lesen
let ref, alle;
try {
  admin.initializeApp({ credential: admin.credential.cert(kontoJson), databaseURL: DB_URL });
  ref = admin.database().ref("daaPush");
  alle = (await ref.get()).val() || {};
} catch (e) { stopp("Firebase-Datenbank konnte nicht gelesen werden.", e); }
console.log("✓ Datenbank gelesen: " + Object.keys(alle).length + " Anmeldung(en)");

// Uhrzeit und Spieltag in der Zeitzone des Spielers
function lokal(tz) {
  let p;
  try {
    p = Object.fromEntries(new Intl.DateTimeFormat("en-GB", { timeZone: tz || "Europe/Berlin", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", hourCycle: "h23" })
      .formatToParts(new Date()).map(x => [x.type, x.value]));
  } catch (e) { return lokal("Europe/Berlin"); }
  const tag = Math.max(1, Math.round((Date.UTC(+p.year, +p.month - 1, +p.day) - START) / 864e5) + 1);
  return { stunde: +p.hour, tag };
}

const SPRUECH = [
  "S'nei Wort vum Daa isch do – kriegsch alle vier?",
  "Vier neie Wörter warte uff di. Schaffsch's heit?",
  "Hesch scho gspielt? S'Wort vum Daa wardet.",
  "Mol gucke, ob du heit e echter Badener bisch!",
  "Kurz Zit? Vier Wörter, ä paar Sekunde – los geht's!"
];

let gesendet = 0, warten = 0, gespielt = 0, schonGeschickt = 0, entfernt = 0, fehler = 0;

for (const [id, e] of Object.entries(alle)) {
  const kurz = id.slice(0, 6);
  if (!e || !e.sub || !e.sub.endpoint) { await ref.child(id).remove(); entfernt++; continue; }
  const { stunde, tag } = lokal(e.tz);
  const h = Number.isFinite(+e.h) ? +e.h : 8;
  let grund = "";
  if (!ALLE_JETZT) {
    if ((e.p || 0) >= tag) { gespielt++; grund = "hat heute schon gespielt"; }
    else if ((e.s || 0) >= tag) { schonGeschickt++; grund = "heute schon erinnert"; }
    else if (stunde < h) { warten++; grund = `wartet bis ${h} Uhr (jetzt ${stunde} Uhr)`; }
  }
  if (grund) { console.log(`  ${kurz}: ${grund}`); continue; }
  const text = { title: "Wort vum Daa Nr. " + tag, body: SPRUECH[tag % SPRUECH.length], url: "/daa" };
  try {
    await webpush.sendNotification(e.sub, JSON.stringify(text), { TTL: 6 * 3600, urgency: "normal" });
    await ref.child(id).update({ s: tag });
    gesendet++;
    console.log(`  ${kurz}: ✓ gesendet (${h} Uhr gewünscht)`);
  } catch (err) {
    if (err.statusCode === 404 || err.statusCode === 410) { await ref.child(id).remove(); entfernt++; console.log(`  ${kurz}: abgemeldet/abgelaufen – entfernt`); }
    else { fehler++; console.log(`  ${kurz}: ✗ Fehler ${err.statusCode || ""} ${err.body || err.message}`); }
  }
}

console.log(`Ergebnis: gesendet ${gesendet} · wartet noch ${warten} · schon gespielt ${gespielt} · schon erinnert ${schonGeschickt} · entfernt ${entfernt} · Fehler ${fehler}`);
await admin.app().delete().catch(() => {});
process.exit(fehler && !gesendet ? 1 : 0);
