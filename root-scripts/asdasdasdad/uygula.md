# asdasdasdad.js — uygula() (satır 696)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
function uygula(c, op, h, ef, y) {
    if (h === null || h === undefined) return "Oyuncu çevrimdışı.";
    if (AYAR.korumali.indexOf(lc(h.getName())) >= 0) return h.getName() + " korumalı.";
    try { ef.f(c, op, h, y); }
    catch (err) { return "Efekt hatası: " + kisalt(String(err && err.message ? err.message : err), 60); }
    kayitEkle(c, op.getName(), h.getName(), ef.ad + " (" + YOG_AD[y] + ")");
    return "";
}
```
