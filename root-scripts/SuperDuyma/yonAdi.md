# SuperDuyma.js — yonAdi() (satır 127)

[← SuperDuyma.js](index.md) · [← Master](../../wiki.md)

```javascript
// Dinleyiciden bakinca konusanin yonu (dx, dz = konusan - dinleyici)
function yonAdi(dx, dz) {
    var ang = Math.atan2(dx, -dz) * 180 / Math.PI; // kuzeyden saat yonunde (-z kuzey, +x dogu)
    if (ang < 0) ang += 360;
    return YONLER[Math.round(ang / 45) % 8];
}
```
