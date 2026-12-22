# trol.js — ozelMesaj() (satır 561)

[← trol.js](index.md) · [← Master](../../wiki.md)

```javascript
function ozelMesaj(c, p, ctx, titleMi)
{
    var q = hedefAl(c, p, ctx);

    if (!q) return;

    var metin = "";

    try { metin = String(ctx.getData().getString("ozel_metin")).trim(); } catch (err) {}

    if (metin === "")
    {
        durumYaz(ctx, "Önce bir mesaj yaz.", false);

        return;
    }

    var ad = String(q.getName());

    if (titleMi) titleGonder(c, ad, metin, "white");
    else         q.send("§f" + metin);

    durumYaz(ctx, ad + " oyuncusuna gönderildi.", true);
}
```
