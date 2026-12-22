# kaosparcalama.js — kutuCiz() (satır 265)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
// merkezi (cx,cy,cz), boyutu s olan, (yaw,pitch,roll) d\u00f6nm\u00fc\u015f kutuyu k\u0131z\u0131l par\u00e7ac\u0131kla \u00e7izer
function kutuCiz(w, cx, cy, cz, s, yaw, pitch, roll, adim, dolgu, olcek)
{
    var hx = s[0] * 0.5 * olcek, hy = s[1] * 0.5 * olcek, hz = s[2] * 0.5 * olcek;
    var k = [], i;

    for (i = 0; i < 8; i++)
    {
        k.push(dondur([(i & 4) ? hx : -hx, (i & 2) ? hy : -hy, (i & 1) ? hz : -hz], yaw, pitch, roll));
    }

    for (i = 0; i < KENAR.length; i++)
    {
        var a = k[KENAR[i][0]], b = k[KENAR[i][1]];
        var dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2];
        var L = Math.sqrt(dx * dx + dy * dy + dz * dz);
        var n = Math.max(1, Math.round(L / adim));

        for (var j = 0; j <= n; j++)
        {
            var f = j / n;

            toz(w, cx + a[0] + dx * f, cy + a[1] + dy * f, cz + a[2] + dz * f, (j + i) % 5 === 0 ? PEMBE : KIRMIZI);
        }
    }

    // i\u00e7 dolgu (koyu k\u0131rm\u0131z\u0131 enerji)
    for (i = 0; i < dolgu; i++)
    {
        var p = dondur([rnd(-hx, hx), rnd(-hy, hy), rnd(-hz, hz)], yaw, pitch, roll);

        toz(w, cx + p[0], cy + p[1], cz + p[2], KOYU);
    }
}
```
