# KaranlikPortalPolat.js — handler() (satır 1431)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  TIKLAMALAR
// ---------------------------------------------------
function handler(c)
{
    var p = c.getSubject();

    if (!p) return;

    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast());

    try
    {
        if (son.indexOf("h_") === 0)    { hedefSec(c, p, parseInt(son.substring(2), 10)); }
        else if (son === "duzenle")     { duzenleBas(c, p); }
        else if (son === "kaydet")      { butonKaydet(c, p, ctx); }
        else if (son === "sil")         { butonSil(c, p, ctx); }
        else if (son === "geri")        { menuAc(c, p); }
        else if (son === "tp_menu")     { tpEkraniAc(c, p); }
        else if (son === "tp_yenile")   { tpEkraniAc(c, p); }
        else if (son === "tp_ac")       { tpSec(c, p, ctx); }
        else if (son === "resim")       { resimEkraniAc(c, p); }
        else if (son === "resim_kaydet")  { resimKaydet(c, p, ctx); }
        else if (son === "resim_sifirla") { resimSifirla(c, p); }
        else if (son === "yetkiler")    { yetkiEkraniAc(c, p); }
        else if (son === "yetki_ver")   { yetkiVer(c, p, ctx); }
        else if (son === "yetki_al")    { yetkiAl(c, p, ctx); }
    }
    catch (err)
    {
        mappet.getLogger().error("portal handler hata (" + son + "): " + err);
        p.send("§c[Portal] Bir hata oluştu (sunucu loguna bakın).");
    }
}
```
