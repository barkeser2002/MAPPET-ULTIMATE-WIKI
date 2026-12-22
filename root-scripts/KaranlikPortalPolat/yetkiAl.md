# KaranlikPortalPolat.js — yetkiAl() (satır 1290)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function yetkiAl(c, p, ctx)
{
    if (!sahipMi(c, p)) return;

    var isim = yetkiHedefIsmi(ctx);

    if (!gecerliIsim(isim))
    {
        durumYaz(ctx, "Yetkisi alınacak oyuncunun ismini yaz ya da listeden seç.", false);

        return;
    }

    var l = yetkiListesi(c);
    var yeni = l.filter(function (r) { return r.ad.toLowerCase() !== isim.toLowerCase(); });

    if (yeni.length === l.length)
    {
        durumYaz(ctx, "'" + isim + "' menüden yetki verilenlerde yok.", false);

        return;
    }

    yetkiYaz(c, yeni);
    p.send("§e[Portal] " + isim + " oyuncusunun yetkisi alındı.");

    var hedef = c.getServer().getPlayer(isim);

    if (hedef) hedef.send("§c[Portal] §fPortal yetkin alındı.");

    yetkiEkraniAc(c, p);
}
```
