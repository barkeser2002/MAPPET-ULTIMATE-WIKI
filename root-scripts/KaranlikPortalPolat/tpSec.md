# KaranlikPortalPolat.js — tpSec() (satır 877)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// "Portal Aç" butonuna basılınca: yazılan isim, yoksa listeden seçilen oyuncu
function tpSec(c, p, ctx)
{
    if (!oyuncuTpIzinli(c, p)) return;

    var data = ctx.getData();
    var yazilan = "";
    var secilen = "";

    try { yazilan = String(data.getString("oyuncu_ad")).trim(); } catch (err) {}

    try
    {
        if (data.has("oyuncu_liste")) secilen = String(data.getString("oyuncu_liste")).trim();
    }
    catch (err) {}

    var istenen = yazilan !== "" ? yazilan : secilen;

    if (istenen === "")
    {
        durumYaz(ctx, "Listeden bir oyuncu seç ya da ismini yaz.", false);

        return;
    }

    var sonuc = oyuncuBulIsim(c, istenen);

    if (sonuc === null)
    {
        durumYaz(ctx, "'" + istenen + "' çevrimiçi değil.", false);

        return;
    }

    if (sonuc.belirsiz)
    {
        durumYaz(ctx, "Birden fazla uyuyor: " + sonuc.belirsiz.join(", "), false);

        return;
    }

    if (sonuc.ad === String(p.getName()))
    {
        durumYaz(ctx, "Kendine ışınlanamazsın.", false);

        return;
    }

    p.closeUI();
    portalOyuncuAc(c, p, sonuc.ad);
}
```
