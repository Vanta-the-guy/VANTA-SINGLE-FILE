// Scramjet service worker.
// Keep this file at site root so the browser accepts the registration, but load the
// controller from the same GitHub jsDelivr location as the page itself.
importScripts("https://cdn.jsdelivr.net/gh/Vanta-the-guy/VANTA-SINGLE-FILE@main/controller/controller.sw.js");

addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  if (self.$scramjetController && self.$scramjetController.shouldRoute(event)) {
    event.respondWith(self.$scramjetController.route(event));
  }
});
