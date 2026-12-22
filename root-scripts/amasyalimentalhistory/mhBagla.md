# amasyalimentalhistory.js — mhBagla() (satır 1150)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function mhBagla(c)
{
    try
    {
        var op = c.getSubject();

        if (op === null || op === undefined || !op.isPlayer()) return;

        var h = null;

        try
        {
            var r = op.rayTrace(AYAR.bagKurmaMenzil);

            if (r.isEntity() && r.getEntity().isPlayer()) h = r.getEntity();
        }
        catch (e1) {}

        var e = h === null ? "Yakında bakılan bir oyuncu bulunamadı." : bagla(c, op, h, AYAR.bagKurmaMenzil + 2);

        bilgi(op, e === "" ? "Bağlantı kuruldu: " + h.getName() : e);
    }
    catch (err) { hataGoster(c, "bagla", err); }
}
```
