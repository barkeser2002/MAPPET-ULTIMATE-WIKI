# uzaytasi.js — guvenliMi() (satır 343)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// Ayak (x,y,z) güvenli mi: ayak ve kafa bloğu boş
function guvenliMi(w, x, y, z) { return !engelli(w, x, y, z) && !engelli(w, x, y + 1, z); }
```
