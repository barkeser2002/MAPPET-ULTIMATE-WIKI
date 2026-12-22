# sonsuzlukeldiveni.js — kulBulutu() (satır 698)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
// toz olanlarin yerinde kalan kul bulutlari
function kulBulutu(ws, seq)
{
    var w0 = null, d;

    for (d in ws) { if (ws.hasOwnProperty(d)) { w0 = ws[d]; break; } }

    if (w0 === null) return;

    var n = Math.min(seq.kul.length, 24);

    for (var i = 0; i < n; i++)
    {
        var k = seq.kul[i];

        par(w0, "smoke", k.x, k.y + 1.4, k.z, 2, 0.5, 0.9, 0.5, 0.01);
        toz(w0, k.x + rnd(-0.7, 0.7), k.y + rnd(0.3, 2.6), k.z + rnd(-0.7, 0.7), KUL);
    }
}
```
