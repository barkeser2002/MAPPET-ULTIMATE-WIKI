# uzaytasi.js — kafesAdimi() (satır 1370)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](kafesAdimi-2.md)

```javascript
function kafesAdimi(c, D, simdiMs, t)
{
    var ks = anahtarlar(D.get("kf"));

    for (var i = 0; i < ks.length; i++)
    {
        var d = D.get("kf").get(ks[i]);
        var sahip = D.get("kfo").get(ks[i]);

        if (d === null || d === undefined) continue;

        if (simdiMs >= d[6]) { kafesBitir(c, ks[i]); continue; }

        var w = dunyaAl(c, d[1]);
        var cx = d[2], cy = d[3], cz = d[4], r = d[5];
        var k;

        // küre parçacıkları
        for (k = 0; k < 14; k++)
        {
            var th = Math.random() * 2 * Math.PI;
            var ph = Math.acos(2 * Math.random() - 1);

            parcacik(w, "endRod", cx + r * Math.sin(ph) * Math.cos(th), cy + r * Math.cos(ph), cz + r * Math.sin(ph) * Math.sin(th), 1, 0, 0, 0, 0);
        }

        if (d[7] === 0)
        {
            // HAPSET: üyeler dışarı çıkamaz
            var us = anahtarlar(D.get("kfu"));

            for (var m = 0; m < us.length; m++)
            {
                var anahtar = String(us[m]);

                if (anahtar.indexOf(ks[i] + ":") !== 0) continue;

                var e = varlikBul(c, anahtar.substring(ks[i].length + 1));

                if (e === null || Number(e.getDimension()) !== Number(d[1])) continue;

                var q = e.getPosition();
                var dx = q.x - cx, dy = (q.y + 0.9) - cy, dz = q.z - cz;
                var uz = Math.sqrt(dx * dx + dy * dy + dz * dz);

                if (uz > r - 0.8)
                {
                    var f = (r - 1.6) / uz;
```
