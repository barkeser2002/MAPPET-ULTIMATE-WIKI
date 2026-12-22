# amasyalimentalhistory.js — etkinSeviye() (satır 261)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
// Makine seviyesi - zihin kalkanı = denekte okunabilen en yüksek gizlilik (en az 1)
function etkinSeviye(c, hedefAd, cap) { return Math.max(1, Math.min(cap || 3, 3, makineSeviyesi(c) - kalkanSeviyesi(hedefAd))); }
```
