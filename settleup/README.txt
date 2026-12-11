SettleUp PWA — deployment

Upload all files and the icons folder together to a static HTTPS website. Keep the same origin (scheme, hostname, port) as your existing app to retain access to its IndexedDB, subject to browser storage isolation. The previous SettleUp.html route is included alongside index.html. No server-side code required.

Android: open index.html in Chrome, use Install SettleUp if offered, otherwise Chrome menu > Install app / Add to Home screen.
iPhone: open in Safari, Share > Add to Home Screen > Open as Web App (if offered) > Add.

Offline: visit online once, allow service worker installation to complete, then reopen and verify with airplane mode. Cache contains only app assets, not trip records. Data remains in browser IndexedDB. iPhone installed web apps may have separate storage from Safari; do not assume migration or sync. Back up important records before changing deployment or installing. Current UI hides encrypted export/import as requested previously. No automatic cross-device sync or local encryption is added.

Updates: upload the full package; change the cache version in sw.js on later releases. Close all app tabs/windows and reopen when new worker is installed. Do not clear website data to update. Test on actual devices before relying on offline use. This package has not been deployed.
