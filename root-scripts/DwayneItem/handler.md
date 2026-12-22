# DwayneItem.js — handler() (satır 340)

[← DwayneItem.js](index.md) · [← Master](../../wiki.md)

```javascript
function handler(c)
{
    var p = c.getSubject();

    if (!p) return;

    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed()) return;

    var son = String(ctx.getLast());

    try
    {
        if (son === "iptal")
        {
            p.closeUI();
            bilgi(p, "§e[Envanter] İptal edildi, eşya seçilmedi.");
        }
        else if (son.indexOf("s_") === 0)
        {
            esyaSec(c, p, ctx, parseInt(son.substring(2), 10));
        }
    }
    catch (err)
    {
        mappet.getLogger().error("envanter_npc handler hata (" + son + "): " + err);
        bilgi(p, "§c[Envanter] Bir hata oluştu (sunucu loguna bakın).");
    }
}
```
