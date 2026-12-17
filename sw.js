/* 最小 service worker：只為了讓 Chrome 認定「可安裝」。
   不攔截、不快取任何請求（fetch 一律走網路），名片內容維持即時更新。 */
self.addEventListener('install', function(){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(){ /* 不呼叫 respondWith＝瀏覽器照常處理 */ });
