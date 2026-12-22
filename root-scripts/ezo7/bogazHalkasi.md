# ezo7.js — bogazHalkasi() (satır 960)

[← ezo7.js](index.md) · [← Master](../../wiki.md)

```javascript
function bogazHalkasi(w, p, tick) {
    var q = bogazKonumu(p);
    var radius = 0.32 + Math.sin(tick * 0.12) * 0.02;

    for (var i = 0; i < 26; i++) {
        var a = i * Math.PI * 2 / 26;

        toz(
            w,
            q.x + Math.cos(a) * radius,
            q.y + Math.sin(a * 2) * 0.04,
            q.z + Math.sin(a) * radius,
            i % 3 === 0 ? ACIK_YESIL : YESIL,
            1
        );
    }

    for (var j = 0; j < 18; j++) {
        var b = j * Math.PI * 2 / 18 - tick * 0.07;

        toz(
            w,
            q.x + Math.cos(b) * 0.40,
            q.y + 0.03 + Math.sin(b) * 0.035,
            q.z + Math.sin(b) * 0.40,
            KOYU_YESIL,
            1
        );
    }
}
```
