# KaranlikPortalPolat.js — butonKaydet() (satır 1493)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](butonKaydet-2.md)

```javascript
function butonKaydet(c, p, ctx)
{
    var ad = String(ctx.getData().getString("ad")).replace(/[\r\n\[]+/g, " ").trim();
    var komut = String(ctx.getData().getString("komut")).replace(/[\r\n]+/g, " ").trim();
    var genel = false;

    if (duzenleyebilirMi(c, p))
    {
        try { genel = !!ctx.getData().getBoolean("genel"); } catch (err) {}
    }

    if (ad === "")
    {
        durumYaz(ctx, "Buton ismi boş olamaz.", false);
        return;
    }

    if (komut === "")
    {
        durumYaz(ctx, "Komut boş olamaz.", false);
        return;
    }

    for (var i = 0; i < VARSAYILAN.length; i++)
    {
        if (VARSAYILAN[i].ad.toLowerCase() === ad.toLowerCase())
        {
            durumYaz(ctx, "Bu isim hazır butonlarda var, başka isim seç.", false);
            return;
        }
    }

    var genelListe = ozelButonlar(c);

    for (var g = 0; g < genelListe.length; g++)
    {
        if (genelListe[g].ad.toLowerCase() === ad.toLowerCase() && !genel)
        {
            durumYaz(ctx, "Bu isimde genel bir buton var, başka isim seç.", false);
            return;
        }
    }

    var benim = kisiselButonlar(p);

    if (genel)
    {
        // GENEL buton: herkese görünür, sunucu yetkisiyle çalışır (sadece yetkililer)
        var bulundu = -1;

        for (var j = 0; j < genelListe.length; j++)
        {
            if (genelListe[j].ad.toLowerCase() === ad.toLowerCase()) bulundu = j;
        }

        if (bulundu === -1 && VARSAYILAN.length + genelListe.length >= MAKS_BUTON)
        {
            durumYaz(ctx, "En fazla " + MAKS_BUTON + " buton olabilir. Önce birini sil.", false);
            return;
        }
```
