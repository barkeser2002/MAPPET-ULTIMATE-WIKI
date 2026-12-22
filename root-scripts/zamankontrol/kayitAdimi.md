# zamankontrol.js — kayitAdimi() (satır 557)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function kayitAdimi(c)
{
    if (!kayitAktifMi()) { ctlSet("kayit_dongu", false); return; }

    var simdiMs = simdi();
    var sahip = c.getServer().getPlayer(String(ctlGet("kayit_sahip", "")));

    ctlSet("kayit_son", simdiMs);

    if (sahip === null || sahip === undefined)
    {
        // operatör çevrimdışı: bir süre bekle, dönmezse kaydı bırak
        var off = ctlGet("kayit_off", 0) + 1;

        ctlSet("kayit_off", off);

        if (off > 60) { ctlSet("kayit_aktif", false); ctlSet("kayit_dongu", false); return; }

        c.scheduleScript("zsKayit", 20);

        return;
    }

    ctlSet("kayit_off", 0);

    var dunya = sahip.getWorld();
    var pos = sahip.getPosition();
    var l = liste(dunya.getEntities(pos.x, pos.y, pos.z, yaricapOku(sahip)));

    for (var i = 0; i < l.length; i++)
    {
        var e = l[i];

        if (e && (e.isPlayer() || e.isNpc())) kareYaz(e, simdiMs);
    }

    // uzun süredir görülmeyenlerin geçmişini temizle
    var temizleSayac = ctlGet("kayit_temizle", 0) + 1;

    ctlSet("kayit_temizle", temizleSayac);

    if (temizleSayac % 200 === 0)
    {
        var D = depo();
        var ks = anahtarlar(D.get("h"));

        for (var k = 0; k < ks.length; k++)
        {
            var meta = D.get("h").get(ks[k]);

            if (meta !== null && simdiMs - meta[2] > 120000 && !D.get("geri").containsKey(ks[k]))
            {
                D.get("h").remove(ks[k]);
                D.get("d").remove(ks[k]);
                D.get("m").remove(ks[k]);
            }
        }
    }

    c.scheduleScript("zsKayit", KAYIT_ARALIGI_TICK);
}
```
