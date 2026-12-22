# zamankontrol.js — donduAdimi() (satır 882)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function donduAdimi(c)
{
    if (!donduMu()) { ctlSet("dondu_dongu", false); return; }

    var simdiMs = simdi();
    var sahipAd = String(ctlGet("dondu_sahip", ""));
    var sahip = c.getServer().getPlayer(sahipAd);
    var bitis = ctlGet("dondu_bitis", 0);

    ctlSet("dondu_dongu_son", simdiMs);

    if (bitis > 0 && simdiMs >= bitis)
    {
        zamaniAc(c, sahip, false);
        ctlSet("dondu_dongu", false);

        return;
    }

    var dunya = c.getWorld();
    var merkez = { x: ctlGet("dondu_x", 0), y: ctlGet("dondu_y", 0), z: ctlGet("dondu_z", 0) };
    var yar = ctlGet("dondu_yar", YARICAP_VARSAYILAN);
    var kendim = sahip ? kendimiEtkile(sahip) : false;
    var yeniler = etraftakiler(c, dunya, merkez, yar, sahipAd, kendim, false);

    for (var i = 0; i < yeniler.length; i++)
    {
        var e = yeniler[i];

        if (!e.isLivingBase() && !hareketli(e)) continue;

        entityDondur(c, e);
    }

    if (bitis > 0)
    {
        var kalan = Math.ceil((bitis - simdiMs) / 1000);

        if (kalan !== ctlGet("dondu_son_sn", -1))
        {
            ctlSet("dondu_son_sn", kalan);

            var ps = liste(c.getServer().getAllPlayers());

            for (var p = 0; p < ps.length; p++)
            {
                try
                {
                    var q = ps[p].getPosition();
                    var dx = q.x - merkez.x, dy = q.y - merkez.y, dz = q.z - merkez.z;

                    if (Number(ps[p].getDimension()) === Number(ctlGet("dondu_dim", 0)) && Math.sqrt(dx * dx + dy * dy + dz * dz) <= yar + 1)
                    {
                        ps[p].sendActionBar("§6Zaman durdu §7- §e" + kalan + " sn");
                    }
                }
                catch (err2) {}
            }
        }
    }

    c.scheduleScript("zsDonduDongu", DONDU_DONGU_TICK);
}
```
