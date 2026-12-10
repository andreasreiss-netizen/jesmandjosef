// Schickt jede Stunde die Erinnerung „Wort vum Daa“ an alle, deren Uhrzeit erreicht ist.
// Läuft als GitHub Action (.github/workflows/daa-erinnerung.yml).
import webpush from "web-push";
import admin from "firebase-admin";

const DB_URL = "https://duellieren-mit-schnitzeljagd-default-rtdb.europe-west1.firebasedatabase.app";
const START = Date.UTC(2026, 11, 6);           // Tag 1 von „Wort vum Daa“ (wie in daa.html)
const ALLE_JETZT = process.env.ALLE_JETZT === "true";   // Test: sofort an alle

const { VAPID_PUBLIC, VAPID_PRIVATE, FIREBASE_SERVICE_ACCOUNT } = process.env;
if (!VAPID_PUBLIC || !VAPID_PRIVATE || !FIREBASE_SERVICE_ACCOUNT) {
  console.error("Es fehlen Secrets: VAPID_PUBLIC, VAPID_PRIVATE oder FIREBASE_SERVICE_ACCOUNT.");
  process.exit(1);
}
webpush.setVapidDetails("https://badischquiz.de", VAPID_PUBLIC, VAPID_PRIVATE);
admin.initializeApp({ credential: admin.credential.cert(JSON.parse(FIREBASE_SERVICE_ACCOUNT)), databaseURL: DB_URL });
const ref = admin.database().ref("daaPush");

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

const alle = (await ref.get()).val() || {};
let gesendet = 0, uebersprunge = 0, entfernt = 0;

for (const [id, e] of Object.entries(alle)) {
  if (!e || !e.sub || !e.sub.endpoint) { await ref.child(id).remove(); entfernt++; continue; }
  const { stunde, tag } = lokal(e.tz);
  const faellig = ALLE_JETZT || (stunde >= (e.h ?? 8) && (e.s || 0) < tag && (e.p || 0) < tag);
  if (!faellig) { uebersprunge++; continue; }
  const text = { title: "Wort vum Daa Nr. " + tag, body: SPRUECH[tag % SPRUECH.length], url: "/daa" };
  try {
    await webpush.sendNotification(e.sub, JSON.stringify(text), { TTL: 6 * 3600, urgency: "normal" });
    await ref.child(id).update({ s: tag });
    gesendet++;
  } catch (err) {
    if (err.statusCode === 404 || err.statusCode === 410) { await ref.child(id).remove(); entfernt++; }
    else console.error("Fehler bei", id.slice(0, 6), err.statusCode || "", err.body || err.message);
  }
}
console.log(`Angemeldet: ${Object.keys(alle).length} · gesendet: ${gesendet} · noch nicht dran: ${uebersprunge} · abgelaufen entfernt: ${entfernt}`);
process.exit(0);
