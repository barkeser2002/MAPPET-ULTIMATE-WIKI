# TelekinesiLal.js — targetAuraFx() (satır 525)

[← TelekinesiLal.js](index.md) · [← Master](../../wiki.md)

```javascript
function targetAuraFx(w, x, y, z, tick) {
    var spin = tick * 0.22;

    for (var i = 0; i < 4; i++) {
        var a = spin + i * Math.PI * 0.5;
        var px = x + Math.cos(a) * 0.58;
        var py = y + 0.65 + Math.sin(spin + i) * 0.24;
        var pz = z + Math.sin(a) * 0.58;
        fx(w, "spellWitch", px, py, pz, 1, 0.015, 0.015, 0.015, 0.01);
    }

    fx(w, "critMagic", x, y + 1.0, z, 3, 0.18, 0.38, 0.18, 0.012);
}
```
