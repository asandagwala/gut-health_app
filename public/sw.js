/*
  The service worker: a small script the browser runs in the background.
  It shows reminder notifications, even when the app is closed.
*/

// A reminder arrived from our server.
self.addEventListener("push", (event) => {
  let data = { title: "belly.", body: "A small reminder to be kind to your gut today.", url: "/" };
  try {
    if (event.data) data = { ...data, ...event.data.json() };
  } catch {
    // If the message can't be read, show the default text above.
  }

  event.waitUntil(
    self.registration.showNotification(data.title, {
      body: data.body,
      icon: "/pwa-icon/192",
      badge: "/pwa-icon/96",
      data: { url: data.url },
    }),
  );
});

// The person tapped a notification: open the app, or focus it if it's already open.
self.addEventListener("notificationclick", (event) => {
  event.notification.close();

  // Only ever open pages on our own site, never an outside link.
  let path = "/";
  const wanted = event.notification.data && event.notification.data.url;
  if (typeof wanted === "string" && wanted.startsWith("/") && !wanted.startsWith("//")) path = wanted;

  event.waitUntil(
    self.clients.matchAll({ type: "window", includeUncontrolled: true }).then((windows) => {
      for (const client of windows) {
        if ("focus" in client) {
          client.navigate(path);
          return client.focus();
        }
      }
      return self.clients.openWindow(path);
    }),
  );
});
