# ezo9.js — iskeletGoster() (satır 524)

[← ezo9.js](index.md) · [← Master](../../wiki.md)

```javascript
function iskeletGoster(w, morph, sure, x, y, z, yaw, pitch) {
    if (!morph || !w) return;
    try {
        w.displayMorph(morph, sure, x, y, z, yaw, pitch, CONFIG.iskeletBoyut, null);
    } catch (e) {}
}
```
