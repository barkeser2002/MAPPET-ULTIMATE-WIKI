# KaranlikPortalPolat.js — yetkiHedefIsmi() (satır 1204)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Yazılan isim, yoksa listeden seçilen oyuncu
function yetkiHedefIsmi(ctx)
{
    var data = ctx.getData();
    var yazilan = "";
    var secilen = "";

    try { yazilan = String(data.getString("yetki_ad")).trim(); } catch (err) {}

    try
    {
        if (data.has("yetki_liste")) secilen = String(data.getString("yetki_liste")).trim();
    }
    catch (err) {}

    return yazilan !== "" ? yazilan : secilen;
}
```
