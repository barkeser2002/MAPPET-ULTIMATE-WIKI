# KaranlikPortalPolat.js — yetkiVer() (satır 1221)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function yetkiVer(c, p, ctx)
{
    if (!sahipMi(c, p)) return;

    var isim = yetkiHedefIsmi(ctx);

    if (!gecerliIsim(isim))
    {
        durumYaz(ctx, "Geçerli bir oyuncu ismi yaz ya da listeden seç.", false);

        return;
    }

    var duzenle = false;
    var tp = false;

    try { duzenle = !!ctx.getData().getBoolean("t_duzenle"); } catch (err) {}
    try { tp = !!ctx.getData().getBoolean("t_tp"); } catch (err) {}

    if (!duzenle && !tp)
    {
        durumYaz(ctx, "En az bir yetkiyi işaretle.", false);

        return;
    }

    if (isim.toLowerCase() === String(p.getName()).toLowerCase())
    {
        durumYaz(ctx, "Sen zaten sahipsin.", false);

        return;
    }

    var l = yetkiListesi(c);
    var bulundu = -1;

    for (var i = 0; i < l.length; i++)
    {
        if (l[i].ad.toLowerCase() === isim.toLowerCase()) bulundu = i;
    }

    if (bulundu === -1 && l.length >= MAKS_YETKILI)
    {
        durumYaz(ctx, "En fazla " + MAKS_YETKILI + " kişiye yetki verilebilir.", false);

        return;
    }

    var kayit = { ad: isim, duzenle: duzenle, tp: tp };

    if (bulundu === -1) l.push(kayit);
    else                l[bulundu] = kayit;

    yetkiYaz(c, l);

    var yeniler = [];

    if (duzenle) yeniler.push("Düzenle");
    if (tp) yeniler.push("Işınlanma");

    p.send("§a[Portal] " + isim + " için yetki verildi: " + yeniler.join(", "));

    var hedef = c.getServer().getPlayer(isim);

    if (hedef) hedef.send("§a[Portal] §fSana portal yetkisi verildi: " + yeniler.join(", "));

    yetkiEkraniAc(c, p);   // liste güncel görünsün
}
```
