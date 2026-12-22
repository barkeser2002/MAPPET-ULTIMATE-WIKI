# trol.js — hedefAl() (satır 531)

[← trol.js](index.md) · [← Master](../../wiki.md)

```javascript
// Hedef oyuncuyu (çevrimiçi mi diye) alır; yoksa durum yazısı verir
function hedefAl(c, p, ctx)
{
    var ad = stOku(p, K_HEDEF);
    var q = ad === "" ? null : c.getServer().getPlayer(ad);

    if (!q)
    {
        durumYaz(ctx, (ad === "" ? "Hedef seçilmedi." : ad + " çevrimdışı."), false);

        return null;
    }

    return q;
}
```
