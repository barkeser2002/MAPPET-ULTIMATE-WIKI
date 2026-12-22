# trol.js — handler() (satır 494)

[← trol.js](index.md) · [← Master](../../wiki.md)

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

    if (!yetkiliMi(p)) return;

    var son = String(ctx.getLast());

    try
    {
        if (son === "hedef_sec")        { hedefSec(c, p, ctx); }
        else if (son === "yenile")      { hedefEkraniAc(c, p); }
        else if (son === "hedef_degis") { hedefEkraniAc(c, p); }
        else if (son === "kapat")       { p.closeUI(); }
        else if (son === "temizle")     { temizle(c, p, ctx); }
        else if (son.indexOf("sek_") === 0)
        {
            p.getStates().setString(K_SEKME, son.substring(4));
            panelAc(c, p);
        }
        else if (son === "ozel_title" || son === "ozel_chat") { ozelMesaj(c, p, ctx, son === "ozel_title"); }
        else if (son.indexOf("t_") === 0) { trolUygula(c, p, ctx, son.substring(2)); }
    }
    catch (err)
    {
        mappet.getLogger().error("trol paneli hata (" + son + "): " + err);
        durumYaz(ctx, "Bir hata oluştu (sunucu loguna bakın).", false);
    }
}
```
