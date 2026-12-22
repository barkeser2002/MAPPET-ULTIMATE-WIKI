# ezo_kiskac.js — goster() (satır 122)

[← ezo_kiskac.js](index.md) · [← Master](../../wiki.md)

```javascript
function goster(w, m, sure, x, y, z, yaw, pitch) {
    if (!m) return;
    try { w.displayMorph(m, sure, x, y, z, yaw, pitch, CONFIG.boyut, null); } catch (e) {}
}
```
