# NPCPolat.js — ayir() (satır 650)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](ayir-2.md)

```javascript
// Birbirine SEP_MESAFE'den fazla yaklaşan botları birbirinden uzaklaştırır
// (1 blokluk hücre ızgarasıyla hızlı: 100 bot için bile hafif)
function ayir(bots, pozlar)
{
    var hucre = {};
    var i;

    for (i = 0; i < bots.length; i++)
    {
        var key = Math.floor(pozlar[i].x) + "," + Math.floor(pozlar[i].z);

        if (hucre[key] === undefined) hucre[key] = [];

        hucre[key].push(i);
    }

    for (i = 0; i < bots.length; i++)
    {
        var p = pozlar[i];
        var cx = Math.floor(p.x);
        var cz = Math.floor(p.z);
        var fx = 0;
        var fz = 0;

        for (var gx = -1; gx <= 1; gx++)
        {
            for (var gz = -1; gz <= 1; gz++)
            {
                var liste = hucre[(cx + gx) + "," + (cz + gz)];

                if (liste === undefined) continue;

                for (var l = 0; l < liste.length; l++)
                {
                    var j = liste[l];

                    if (j === i) continue;

                    var q = pozlar[j];

                    // Farklı yükseklikteki botlar birbirini itmesin
                    if (Math.abs(p.y - q.y) > 1.5) continue;

                    var dx = p.x - q.x;
                    var dz = p.z - q.z;
                    var d = Math.sqrt(dx * dx + dz * dz);

                    if (d >= SEP_MESAFE) continue;

                    // Tam üst üste duranları farklı yöne it
                    if (d < 0.01)
                    {
                        dx = (i % 2 === 0 ? 1 : -1) * 0.1;
                        dz = ((i % 3) - 1) * 0.1 + 0.05;
                        d = Math.sqrt(dx * dx + dz * dz);
                    }
```
