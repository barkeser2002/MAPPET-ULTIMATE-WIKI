# trol.js — hedefSec() (satır 335)

[← trol.js](index.md) · [← Master](../../wiki.md)

```javascript
function hedefSec(c, p, ctx)
{
    var data = ctx.getData();
    var yazilan = "";
    var secilen = "";

    try { yazilan = String(data.getString("hedef_ad")).trim(); } catch (err) {}

    try
    {
        if (data.has("hedef_liste")) secilen = String(data.getString("hedef_liste")).trim();
    }
    catch (err) {}

    var istenen = yazilan !== "" ? yazilan : secilen;

    if (istenen === "")
    {
        durumYaz(ctx, "Listeden bir oyuncu seç ya da ismini yaz.", false);

        return;
    }

    var sonuc = oyuncuBul(c, istenen);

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

    p.getStates().setString(K_HEDEF, sonuc.ad);

    if (stOku(p, K_SEKME) === "") p.getStates().setString(K_SEKME, SEKMELER[0].id);

    panelAc(c, p);
}
```
