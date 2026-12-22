# spawnpelerin.js — pelerinGorseli() (satır 736)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
function pelerinGorseli(w, g, tt, ayar)
{
    var col = [0, 4, 6, 8][ayar.fx];
    var row = [0, 5, 7, 9][ayar.fx];

    for (var u = 0; u < col; u++)
    {
        var uu = col === 1 ? 0.5 : u / (col - 1);

        for (var v = 0; v < row; v++)
        {
            var vv = v / (row - 1);
            var sway = Math.sin(tt * 0.12 + vv * 2.4 + uu * 2) * 0.14 * vv + Math.sin(tt * 0.05) * 0.06 * vv;
            var geri = 0.2 + vv * 0.55 + sway;
            var y = g.y + 1.55 - vv * 1.4;
            var x = g.x + g.r[0] * (uu - 0.5) * (0.7 + vv * 0.5) - g.f[0] * geri;
            var z = g.z + g.r[2] * (uu - 0.5) * (0.7 + vv * 0.5) - g.f[2] * geri;

            toz(w, x, y, z, (u === 0 || u === col - 1 || v === row - 1) ? KARA : (v % 2 ? KIRMIZI : KOYU));
        }
    }
}
```
