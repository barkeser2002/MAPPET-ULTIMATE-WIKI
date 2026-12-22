# KaranlikPortalPolat.js — resimKaydet() (satır 1403)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function resimKaydet(c, p, ctx)
{
    var u = "";

    try { u = String(ctx.getData().getString("resim_url")).trim(); } catch (err) {}

    if (!resimGecerli(u))
    {
        durumYaz(ctx, "Geçerli bir link yaz (http:// veya https:// ile başlamalı).", false);

        return;
    }

    p.getStates().setString(K_RESIM, u);
    p.send("§a[Portal] Portal resmin kaydedildi. Bir sonraki portalda görünecek.");
    resimEkraniAc(c, p);
}
```
