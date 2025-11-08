self.addEventListener("push", (event) => {
  if (event.data) {
    const data = event.data.json();
    event.waitUntil(
      self.registration.showNotification(data.title, {
        body: data.body,
        icon: data.icon || "/assets/img/logo_sqaure.png",
        badge: "/assets/img/logo_sqaure.png",
        data: {
          url: data.url || "https://manage.innovilla.in/bubble", // default fallback
        },
      })
    );
  }
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  event.waitUntil(clients.openWindow(event.notification.data.url));
});
