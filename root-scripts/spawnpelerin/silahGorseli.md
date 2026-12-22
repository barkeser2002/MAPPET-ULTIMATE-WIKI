# spawnpelerin.js — silahGorseli() (satır 866)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
// silah formu: sa\u011f kol top
function silahGorseli(w, g, look, tt, ayar)
{
    var hx = g.x + g.r[0] * -0.38 + Number(look.x) * 0.35, hy = g.y + 1.2 + Number(look.y) * 0.25, hz = g.z + g.r[2] * -0.38 + Number(look.z) * 0.35;
    var d = birim([Number(look.x), Number(look.y), Number(look.z)]);

    for (var i = 0; i <= 7; i++)
    {
        var f = i / 7 * 0.9;

        toz(w, hx + d[0] * f, hy + d[1] * f, hz + d[2] * f, i % 3 === 0 ? KIRMIZI : CELIK);
    }

    toz(w, hx + d[0] * 0.95, hy + d[1] * 0.95, hz + d[2] * 0.95, YESIL);

    if (tt % 6 === 0) par(w, "smoke", hx + d[0] * 0.9, hy + d[1] * 0.9, hz + d[2] * 0.9, 1, 0.03, 0.03, 0.03, 0.0);
}
```
