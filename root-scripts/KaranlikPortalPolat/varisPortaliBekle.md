# KaranlikPortalPolat.js — varisPortaliBekle() (satır 460)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  VARIŞ PORTALI (işlevsiz, sadece görsel)
//  Işınlanma komutu çalışınca oyuncu uzaklaşana kadar (ya da boyut değişene
//  kadar) bekler; vardığı yerde aynı portalı SADECE GÖRÜNTÜ olarak açar.
//  Bu portalda komut yoktur ve temas kontrol edilmez: hiçbir yere ışınlamaz.
// ---------------------------------------------------
function varisPortaliBekle(c, ad, ox, oy, oz, boyut, deneme)
{
    c.scheduleScript(VARIS_BEKLEME_TICK, function (ctx) {
        var q = ctx.getServer().getPlayer(ad);

        if (!q) return;

        var pp = q.getPosition();
        var dx = pp.x - ox;
        var dy = pp.y - oy;
        var dz = pp.z - oz;
        var uzaklik = Math.sqrt(dx * dx + dy * dy + dz * dz);
        var yeniBoyut = boyutAl(q);
        var boyutDegisti = (boyut !== null && yeniBoyut !== null && yeniBoyut !== boyut);

        if (uzaklik > VARIS_UZAKLIK || boyutDegisti)
        {
            if (DEBUG) q.send("§e[portal] varis portali aciliyor");

            // Varış portalı açılır + süzülerek iniş (portal komutsuz: sadece görüntü)
            if (boyutDegisti)
            {
                // Başka boyut: oyuncu konuma birkaç tick sonra taşınıyor, onu bekle
                ctx.scheduleScript(OYUNCU_TP_BEKLE + 3, function (c2) { varisAnimasyonu(c2, ad); });
            }
            else
            {
                varisAnimasyonu(ctx, ad);
            }

            return;
        }

        // Henüz ışınlanmadı (warp gecikmeli olabilir): tekrar bak
        if (deneme < VARIS_MAKS_DENEME) varisPortaliBekle(ctx, ad, ox, oy, oz, boyut, deneme + 1);
    });
}
```
