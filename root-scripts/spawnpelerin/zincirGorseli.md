# spawnpelerin.js — zincirGorseli() (satır 760)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
// zincir formu: kolda sark\u0131yor zincirler
function zincirGorseli(w, g, tt, ayar)
{
    for (var side = -1; side <= 1; side += 2)
    {
        var hx = g.x + g.r[0] * 0.38 * side, hz = g.z + g.r[2] * 0.38 * side, hy = g.y + 1.1;

        for (var i = 1; i <= 7; i++)
        {
            var f = i / 7;
            var sal = Math.sin(tt * 0.13 + f * 3 + side) * 0.1 * f;

            toz(w, hx + sal + g.f[0] * f * 0.3, hy - f * 0.95 + Math.sin(f * Math.PI) * 0.05, hz + sal + g.f[2] * f * 0.3, i % 2 ? CELIK : KIRMIZI);
        }
    }
}
```
