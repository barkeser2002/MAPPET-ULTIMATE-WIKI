# amasyalimentalhistory.js — mhBakSonuc() (satır 1119)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
// Panelden "Baktığım Kişi": panel kapanır, 3 sn sonra bağlanır
function mhBakSonuc(c)
{
    try
    {
        var op0 = c.getSubject();

        if (op0 === null || op0 === undefined) return;

        var op = c.getServer().getPlayer(String(op0.getName()));

        if (op === null || op === undefined) return;

        var h = null;

        try
        {
            var r = op.rayTrace(AYAR.bagKurmaMenzil);

            if (r.isEntity() && r.getEntity().isPlayer()) h = r.getEntity();
        }
        catch (e1) {}

        var e = h === null ? "Yakında bakılan bir oyuncu bulunamadı." : bagla(c, op, h, AYAR.bagKurmaMenzil + 2);

        PS(op).setString("mh_msg", e === "" ? "§aBağlantı kuruldu: " + h.getName() : "§c" + e);
        PS(op).setString("mh_tab", "bag");
        arayuzAc(c);
    }
    catch (err) { hataGoster(c, "baksonuc", err); }
}
```
