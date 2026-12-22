# ezo_kiskac.js — kavraCiz() (satır 470)

[← ezo_kiskac.js](index.md) · [← Master](../../wiki.md)

```javascript
function kavraCiz(w, L, hh, yon, gk, t) {
    var rr = lerp(1.35, 0.5, easeOut(gk)), cy = L.y + hh * 0.55;
    for (var i = 0; i < 18; i++) {
        var a = (i / 18) * Math.PI * 2 + t * 0.05;
        yesil(w, L.x + Math.cos(a) * rr, cy, L.z + Math.sin(a) * rr, 1, 0.03);
    }
    for (var f = 0; f < 4; f++) {
        var fa = yon + (f - 1.5) * 0.48;
        for (var k = -4; k <= 4; k++) {
            var rk = rr + 0.04 + (1 - easeOut(gk)) * 0.14 * Math.abs(k) * 0.4;
            yesil(w, L.x + Math.cos(fa) * rk, cy + k * 0.09, L.z + Math.sin(fa) * rk, 1, 0.0);
        }
    }
    for (var q = 0; q < 6; q++) {
        var ta = yon + Math.PI;
        yesil(w, L.x + Math.cos(ta) * (rr + 0.03), cy + 0.25 - q * 0.08, L.z + Math.sin(ta) * (rr + 0.03), 1, 0.0);
    }
}
```
