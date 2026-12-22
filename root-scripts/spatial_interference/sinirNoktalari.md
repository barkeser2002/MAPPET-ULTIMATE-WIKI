# spatial_interference.js — sinirNoktalari() (satır 1523)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
// Bölge sınırını sadece bu oyuncuya parçacıkla gösterir
function sinirNoktalari(z)
{
    var pts = [];
    var a, i;

    if (z.sek === "kutu")
    {
        var kenarlar = [
            [z.hx, z.hy, z.hz, 0], [z.hx, z.hy, z.hz, 1], [z.hx, z.hy, z.hz, 2]
        ];
        var sx = [-1, 1];

        for (var ax = 0; ax < 3; ax++)
        {
            var uzun = ax === 0 ? z.hx : (ax === 1 ? z.hy : z.hz);
            var adim = Math.max(1, Math.ceil(uzun * 2 / 18));

            for (var s1 = 0; s1 < 2; s1++)
            {
                for (var s2 = 0; s2 < 2; s2++)
                {
                    for (var t = -uzun; t <= uzun; t += adim)
                    {
                        if (ax === 0) pts.push([t, sx[s1] * z.hy, sx[s2] * z.hz]);
                        else if (ax === 1) pts.push([sx[s1] * z.hx, t, sx[s2] * z.hz]);
                        else pts.push([sx[s1] * z.hx, sx[s2] * z.hy, t]);
                    }
                }
            }
        }

        return pts;
    }

    for (a = 0; a < 360; a += 10)
    {
        var rad = a * Math.PI / 180;

        pts.push([Math.cos(rad) * z.r, 0, Math.sin(rad) * z.r]);
        pts.push([Math.cos(rad) * z.r, Math.sin(rad) * z.r, 0]);
        pts.push([0, Math.cos(rad) * z.r, Math.sin(rad) * z.r]);
    }

    return pts;
}
```
