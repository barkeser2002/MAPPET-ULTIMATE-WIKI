# asdasdasdad.js — isYurut() (satır 316)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

Parça 1/7 · [sonraki](isYurut-2.md)

```javascript
// =====================================================================
//  v1.3 — TICK İŞLEYİCİ (YENİ TÜRLER DAHİL)
// =====================================================================
function isYurut(c, h, j, n) {
    var t = j.t;

    // ---------- ESKİ TÜRLER ----------
    if (t === "kalp") {
        var ph = j.i % 4;
        if (ph === 0) ses(c, h, "block.note.basedrum", 1.0, 0.5, 0, 0);
        else if (ph === 1) ses(c, h, "block.note.basedrum", 0.7, 0.45, 0, 0);
    }
    else if (t === "adim") {
        if (j.i % 2 === 0) {
            var gecen = (n - j.bas) / 1000;
            var m = Math.max(1.5, 9 - gecen * 0.6);
            sesRastgele(c, h, (j.i % 4 === 0 ? "block.gravel.step" : "block.stone.step"), 0.9, 0.7 + Math.random() * 0.3, m);
        }
    }
    else if (t === "fisilti") {
        if (Math.random() < 0.06) {
            var s = FISILTI_SESLERI[Math.floor(Math.random() * FISILTI_SESLERI.length)];
            sesRastgele(c, h, s[0], s[1], s[2], 6 + Math.random() * 8);
        }
    }
    else if (t === "flas") {
        if (j.i % 6 === 0 && Math.random() < 0.75) efektVer(h, "blindness", 10 + Math.floor(Math.random() * 10), 0);
    }
```
