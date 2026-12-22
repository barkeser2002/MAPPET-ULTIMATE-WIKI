# Örnek: Labirent

[← Arayüz ve mini oyunlar](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 3/6 · [önceki](labirent-2.md) · [sonraki](labirent-4.md)

## Kod (devam)

```javascript
// Derinlik öncelikli kazma: duvarla başla, iki kare atlayarak yol aç, tıkanınca geri dön.
// Her satır bir yazıdır: "#" duvar, "." yol.
function uret()
{
    var d = [], x, y, yigin = [[1, 1]], yonler = [[2, 0], [-2, 0], [0, 2], [0, -2]];

    for (y = 0; y < BOY; y++)
    {
        d.push([]);

        for (x = 0; x < EN; x++) d[y].push("#");
    }

    d[1][1] = ".";

    while (yigin.length > 0)
    {
        var k = yigin[yigin.length - 1], acik = [];

        for (var i = 0; i < 4; i++)
        {
            x = k[0] + yonler[i][0];
            y = k[1] + yonler[i][1];

            if (x > 0 && y > 0 && x < EN - 1 && y < BOY - 1 && d[y][x] === "#") acik.push([x, y]);
        }

        if (acik.length === 0) { yigin.pop(); continue; }

        var sec = acik[Math.floor(Math.random() * acik.length)];

        d[(k[1] + sec[1]) / 2][(k[0] + sec[0]) / 2] = ".";           // aradaki duvarı kaldır
        d[sec[1]][sec[0]] = ".";
        yigin.push(sec);
    }

    for (y = 0; y < BOY; y++) d[y] = d[y].join("");

    return d;
}

function gorunur(s, x, y) { return SIS === 0 || s.bitti || Math.max(Math.abs(x - s.x), Math.abs(y - s.y)) <= SIS; }
```
