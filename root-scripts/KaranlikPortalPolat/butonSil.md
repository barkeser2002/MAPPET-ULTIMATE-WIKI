# KaranlikPortalPolat.js — butonSil() (satır 1592)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function butonSil(c, p, ctx)
{
    var ad = String(ctx.getData().getString("ad")).trim();

    if (ad === "")
    {
        durumYaz(ctx, "Silinecek butonun ismini yaz.", false);
        return;
    }

    // Önce kendi kişisel butonlarından sil
    var benim = kisiselButonlar(p);
    var yeniBenim = benim.filter(function (b) { return b.ad.toLowerCase() !== ad.toLowerCase(); });

    if (yeniBenim.length !== benim.length)
    {
        kisiselYaz(p, yeniBenim);
        p.send("§e[Portal] '" + ad + "' silindi.");
        menuAc(c, p);

        return;
    }

    // Yetkiliyse genel butonlardan da silebilir
    if (duzenleyebilirMi(c, p))
    {
        var liste = ozelButonlar(c);
        var yeni = liste.filter(function (b) { return b.ad.toLowerCase() !== ad.toLowerCase(); });

        if (yeni.length !== liste.length)
        {
            ozelYaz(c, yeni);
            p.send("§e[Portal] '" + ad + "' genel butonu silindi.");
            menuAc(c, p);

            return;
        }
    }

    durumYaz(ctx, "'" + ad + "' adında kendi butonun yok (hazır butonlar silinemez).", false);
}
```
