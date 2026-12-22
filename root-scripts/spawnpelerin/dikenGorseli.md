# spawnpelerin.js — dikenGorseli() (satır 777)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
// diken formu: omuz, sırt ve ön kollardan dikenler
function dikenGorseli(w, g, tt, ayar)
{
    var nok = [[-0.3, 1.5, -0.1], [0.3, 1.5, -0.1], [-0.42, 1.0, 0], [0.42, 1.0, 0], [0, 1.7, -0.2], [-0.15, 0.7, -0.15], [0.15, 0.7, -0.15]];

    for (var i = 0; i < nok.length; i++)
    {
        var n0 = nok[i];
        var bx = g.x + g.r[0] * n0[0] + g.f[0] * n0[2], bz = g.z + g.r[2] * n0[0] + g.f[2] * n0[2], by = g.y + n0[1];
        var dx = g.r[0] * n0[0] * 1.6 - g.f[0] * 0.5, dz = g.r[2] * n0[0] * 1.6 - g.f[2] * 0.5, dy = 0.55 + (i % 3) * 0.1;
        var boy = 0.55 + Math.sin(tt * 0.1 + i) * 0.06;

        for (var k = 0; k <= 4; k++)
        {
            var f = k / 4 * boy / 0.55;

            toz(w, bx + dx * f, by + dy * f, bz + dz * f, k === 4 ? BEYAZ : (k % 2 ? KIRMIZI : KARA));
        }
    }
}
```
