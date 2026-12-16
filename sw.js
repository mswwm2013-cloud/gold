self.addEventListener('install', function() {
  self.skipWaiting();
});
self.addEventListener('activate', function(event) {
  event.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', function() {
  // 保持网络直连，不拦截缓存，彻底杜绝旧页面卡死与黑屏
});
