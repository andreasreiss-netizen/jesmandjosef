/* Service Worker für die tägliche Erinnerung von „Wort vum Daa“ */
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));

self.addEventListener("push", e => {
  let d = {};
  try { d = e.data ? e.data.json() : {}; } catch (err) { d = { body: e.data && e.data.text() }; }
  const title = d.title || "Wort vum Daa";
  e.waitUntil(self.registration.showNotification(title, {
    body: d.body || "S'nei Wort vum Daa isch do!",
    icon: "/assets/badischquiz-v2-192.png",
    tag: "wort-vum-daa",
    renotify: true,
    data: { url: d.url || "/daa" }
  }));
});

self.addEventListener("notificationclick", e => {
  e.notification.close();
  const url = new URL((e.notification.data && e.notification.data.url) || "/daa", self.location.origin).href;
  e.waitUntil((async () => {
    const list = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    for (const c of list) {
      if (c.url.includes("/daa") && "focus" in c) { try { await c.navigate(url); } catch (err) {} return c.focus(); }
    }
    return self.clients.openWindow(url);
  })());
});
