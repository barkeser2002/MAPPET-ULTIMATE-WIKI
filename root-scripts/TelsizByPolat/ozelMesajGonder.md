# TelsizByPolat.js — ozelMesajGonder() (satır 810)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function ozelMesajGonder(c, p, ctx, partner, metin)
{
    var benim = p.getName();
    var satirlar = satirEkle(c, ozelAnahtar(benim, partner), benim, metin);

    sohbetListesineEkle(c, benim, partner);
    sohbetListesineEkle(c, partner, benim);

    ctx.get("mesajlar").label(sohbetYazisi(c, satirlar, benim));
    kutuyuTemizle(ctx);

    var alici = c.getServer().getPlayer(partner);

    if (!alici)
    {
        return; // çevrimdışı: mesaj kayıtlı, açınca görecek
    }

    var canli = false;

    try
    {
        var ad = alici.getStates();
        var actx = alici.getUIContext();

        if (actx && ad.getNumber("wp_acik") === 1 && String(ad.getString("wp_tur")) === "ozel"
            && String(ad.getString("wp_karsi")) === benim && actx.get("mesajlar"))
        {
            actx.get("mesajlar").label(sohbetYazisi(c, satirlar, partner));
            actx.sendToPlayer();
            canli = true;
        }
    }
    catch (e)
    {
        mappet.getLogger().error("numara_mesaj canli guncelleme hata: " + e);
    }

    if (!canli)
    {
        alici.send("§a[Mesaj] §f" + etiket(c, benim) + " §asana yazdı: §f" + metin + " §7(Sohbetlerim'den cevap verebilirsin)");
    }
}
```
