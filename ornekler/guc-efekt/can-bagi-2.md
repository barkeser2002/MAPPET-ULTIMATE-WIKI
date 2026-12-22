# Örnek: Can bağı

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](can-bagi.md) · [sonraki](can-bagi-3.md)

```javascript
function main(c)
{
    var p = oyuncu(c);

    if (!p || !tekTik(p)) return;

    var ad = String(p.getName());

    if (ORTAK[ad])
    {
        if (p.isSneaking()) kopar(c, ad, "§cBağ koparıldı");
        else p.sendActionBar("§7Bağlı olduğun: §f" + ORTAK[ad] + " §8(koparmak için eğil)");

        return;
    }

    var iz = p.rayTrace(8), hedef = iz && iz.isEntity() ? iz.getEntity() : null;

    if (!hedef || !hedef.isPlayer())
    {
        p.sendActionBar("§cBir oyuncuya yakından bak");
        return;
    }

    var oAd = String(hedef.getName()), gelen = TEKLIF[oAd];

    if (ORTAK[oAd])
    {
        p.sendActionBar("§c" + oAd + " zaten bağlı");
        return;
    }

    if (gelen && gelen.kime === ad && Date.now() - gelen.zaman < AYAR.teklif * 1000)
    {
        bagla(c, p, hedef, ad, oAd);
        return;
    }

    TEKLIF[ad] = { kime: oAd, zaman: Date.now() };
    p.send("§7" + oAd + " adlı oyuncuya can bağı teklif ettin.");
    hedef.send("§c" + ad + " §7seninle canını bağlamak istiyor. Kabul için aynı eşyayla ona tıkla.");
}

function bagla(c, p, hedef, ad, oAd)
{
    delete TEKLIF[ad];
    delete TEKLIF[oAd];

    ORTAK[ad] = oAd;
    ORTAK[oAd] = ad;

    p.sendTitle("§cBağlandınız");
    hedef.sendTitle("§cBağlandınız");
    ses(p.getWorld(), "entity.experience_orb.pickup", p.getPosition(), 1, 0.5);
    ip(c, ad, oAd, 0);
}

function kopar(c, ad, mesaj)
{
    var oAd = ORTAK[ad];

    delete ORTAK[ad];
    delete ORTAK[oAd];

    [ad, oAd].forEach(function (a)
    {
        var o = c.getServer().getPlayer(a);

        if (o) o.send(mesaj);
    });
}
```
