# sez.js — yagmur() (satır 285)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  SAHNE DEKORU — YAĞMUR, MAKİNE, BEDENLER, DOOM
// =====================================================================
function yagmur(S, w, yog) {
    var k = S.cam;
    for (var i = 0; i < yog; i++) fx(w, "dripWater", k.x + rnd(-16, 16), k.y + rnd(-2, 12), k.z + rnd(-16, 16), 1, 0, 0, 0, 0);
}
```
