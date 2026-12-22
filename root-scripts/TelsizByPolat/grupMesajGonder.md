# TelsizByPolat.js — grupMesajGonder() (satır 952)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function grupMesajGonder(c, p, ctx, gid, metin)
{
    var benim = p.getName();

    if (!grupUyesiMi(c, gid, benim))
    {
        p.send("§c[Grup] Artık bu grubun üyesi değilsin.");
        anaEkranAc(c, p);
        return;
    }

    var satirlar = satirEkle(c, grupMesajAnahtar(gid), benim, metin);

    ctx.get("mesajlar").label(sohbetYazisi(c, satirlar, benim));
    kutuyuTemizle(ctx);

    var uyeler = grupUyeleri(c, gid);

    for (var i = 0; i < uyeler.length; i++)
    {
        if (uyeler[i] === benim)
        {
            continue;
        }

        var alici = c.getServer().getPlayer(uyeler[i]);

        if (!alici)
        {
            continue;
        }

        var canli = false;

        try
        {
            var ad = alici.getStates();
            var actx = alici.getUIContext();

            if (actx && ad.getNumber("wp_acik") === 1 && String(ad.getString("wp_tur")) === "grup"
                && String(ad.getString("wp_karsi")) === String(gid) && actx.get("mesajlar"))
            {
                actx.get("mesajlar").label(sohbetYazisi(c, satirlar, uyeler[i]));
                actx.sendToPlayer();
                canli = true;
            }
        }
        catch (e)
        {
            mappet.getLogger().error("numara_mesaj grup canli guncelleme hata: " + e);
        }

        if (!canli)
        {
            alici.send("§a[" + grupAdi(c, uyeler[i], gid) + "] §f" + etiket(c, benim) + "§a: §f" + metin);
        }
    }
}
```
