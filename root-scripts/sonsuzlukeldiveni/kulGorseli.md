# sonsuzlukeldiveni.js — kulGorseli() (satır 907)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
// k\u00fcl olup y\u00fckselen par\u00e7ac\u0131klar
function kulGorseli(h, prog)
{
    var w = h.getWorld();
    var pos = h.getPosition();
    var hh = 1.8;

    try { hh = Number(h.getHeight()); } catch (err) { }

    var n = Math.round(6 + 14 * prog);

    for (var i = 0; i < n; i++)
    {
        var y = pos.y + rnd(0, hh) * (1 - prog * 0.4) + prog * 0.6;

        toz(w, pos.x + rnd(-0.35, 0.35), y, pos.z + rnd(-0.35, 0.35), i % 3 === 0 ? GRI : KUL);
    }

    par(w, "smoke", pos.x, pos.y + hh * 0.6, pos.z, 2, 0.25, 0.4, 0.25, 0.03);

    // y\u00fckselen k\u00fcller
    for (var k = 0; k < 4; k++) toz(w, pos.x + rnd(-0.5, 0.5), pos.y + hh + prog * 1.5 + rnd(0, 0.6), pos.z + rnd(-0.5, 0.5), KUL);
}
```
