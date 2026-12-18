# doom.js — panelHandler() (satır 5697)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function panelHandler(c)
{
    var p = c.getSubject();

    if (!p || !p.isPlayer()) return;

    var r = rtAl(p);
    var ctx = p.getUIContext();

    if (!ctx || ctx.isClosed())
    {
        r.panel = false;

        return;
    }

    try
    {
        var son = String(ctx.getLast());

        if (son === "kapat")
        {
            r.panel = false;
            p.closeUI();

            return;
        }

        if (son === "mod")
        {
            modDegistir(c, p);
            ctx.get("mod").label(modAcik(p) && donguCanli(r) ? "Modu kapat" : "Modu ac");
        }
        else if (son === "hud")
        {
            hudDegistir(p, r);
            ctx.get("hud").label(hudIstek(p) ? "HUD: acik" : "HUD: kapali");
        }
        else if (son.charAt(0) === "k")
        {
            var i = parseInt(son.substring(1), 10);

            if (!isNaN(i) && i >= 0 && i < CUBUK.length)
            {
                r.secili = i;

                // Yetenek cubugu aciksa karta tiklamak o yetenegi ortaya alir
                if (r.cubukAcik)
                {
                    r.cubukSec = i;
                    cubukKur(p, r, false);
                    secimHudGuncelle(p, r, true);
                }

                panelKartlar(ctx.get("kartlar"), r);
                panelDetay(ctx.get("detay"), r);
            }
        }

        panelDurum(ctx.get("durum"), p, r);
    }
    catch (err) { hataYaz("panel", err); }
}
```
