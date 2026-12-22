# uzaytasi.js — portalAdimi() (satır 1234)

[← uzaytasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function portalAdimi(c, D, simdiMs, t)
{
    var ks = anahtarlar(D.get("p"));

    for (var i = 0; i < ks.length; i++)
    {
        var d = D.get("p").get(ks[i]);
        var sahip = D.get("po").get(ks[i]);

        if (d === null || d === undefined) continue;

        if (d[11] > 0 && simdiMs >= d[11]) { portalKapat(c, ks[i]); continue; }

        var stil = sahipStil(c, sahip, d[15]);
        var uclar = d[13] === 1 ? 2 : 1;

        for (var taraf = 0; taraf < uclar; taraf++)
        {
            var dim = taraf === 0 ? d[1] : d[6];
            var w = dunyaAl(c, dim);
            var x = taraf === 0 ? d[2] : d[7], y = taraf === 0 ? d[3] : d[8], z = taraf === 0 ? d[4] : d[9];
            var yaw = taraf === 0 ? d[5] : d[10];
            var v = yonVek(yaw);
            var cy = y + d[12];

            if (t % 2 === 0) portalCiz(w, d, taraf, stil, t);

            var yakin = liste(w.getEntities(x, cy, z, d[12] + 1.5));

            for (var k = 0; k < yakin.length; k++)
            {
                var e = yakin[k];

                if (!e) continue;
                if (d[14] === 1 && !(e.isPlayer() && lc(e.getName()) === lc(sahip))) continue;

                var cd = D.get("pcd").get(String(e.getUniqueId()));

                if (cd !== null && cd !== undefined && cd > simdiMs) continue;
                if (!portalIcinde(e, x, y, z, v, d[12], cy)) continue;

                portalGecir(c, e, d, taraf, simdiMs);
            }
        }
    }

    // eski bekleme kayıtlarını temizle
    if (t % 100 === 0)
    {
        var cs = anahtarlar(D.get("pcd"));

        for (var j = 0; j < cs.length; j++)
        {
            var v2 = D.get("pcd").get(cs[j]);

            if (v2 !== null && v2 < simdiMs) D.get("pcd").remove(cs[j]);
        }
    }
}
```
