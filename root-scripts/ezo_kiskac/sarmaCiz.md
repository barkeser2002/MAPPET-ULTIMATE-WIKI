# ezo_kiskac.js — sarmaCiz() (satır 489)

[← ezo_kiskac.js](index.md) · [← Master](../../wiki.md)

```javascript
function sarmaCiz(w, L, hh, cov, t, lift) {
    var covH = cov * hh * 1.05, taban = L.y + lift;
    for (var yy = 0.05; yy <= covH; yy += 0.25) {
        var r = profil(yy / hh) + 0.06;
        for (var k = 0; k < 6; k++) {
            var a = Math.random() * Math.PI * 2;
            yesil(w, L.x + Math.cos(a) * r, taban + yy, L.z + Math.sin(a) * r, 1, 0.04);
        }
    }
    for (var s = 0; s < 3; s++) {
        for (var y2 = 0; y2 <= covH; y2 += 0.1) {
            var a2 = t * 0.22 + y2 * 7 + s * 2.094, r2 = profil(y2 / hh) + 0.12;
            yesil(w, L.x + Math.cos(a2) * r2, taban + y2, L.z + Math.sin(a2) * r2, 1, 0.0);
        }
    }
    var kr = profil(covH / hh) + 0.1;
    for (var e = 0; e < 14; e++) {
        var ea = (e / 14) * Math.PI * 2 + t * 0.3;
        yesil(w, L.x + Math.cos(ea) * kr, taban + covH, L.z + Math.sin(ea) * kr, 1, 0.02);
    }
    for (var f = 0; f < 5; f++) {
        yesil(w, L.x + (Math.random() - 0.5) * 0.7, taban + Math.random() * covH, L.z + (Math.random() - 0.5) * 0.7, 1, 0.0);
    }
}
```
