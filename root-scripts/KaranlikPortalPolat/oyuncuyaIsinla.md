# KaranlikPortalPolat.js — oyuncuyaIsinla() (satır 723)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// p oyuncusunu hedefAd oyuncusunun şu anki konumuna ışınlar.
// Dönüş: false = ışınlanamadı (hedef çevrimdışı vb.), true = ışınlandı
function oyuncuyaIsinla(c, p, hedefAd)
{
    var ben = String(p.getName());
    var t = c.getServer().getPlayer(hedefAd);

    if (!t)
    {
        p.send("§c[Portal] '" + hedefAd + "' artık çevrimiçi değil, ışınlanamadın.");

        return false;
    }

    if (String(t.getName()) === ben)
    {
        p.send("§c[Portal] Kendine ışınlanamazsın.");

        return false;
    }

    var tp = t.getPosition();
    var benimBoyut = boyutNo(p);
    var hedefBoyut = boyutNo(t);

    if (benimBoyut !== null && hedefBoyut !== null && benimBoyut !== hedefBoyut)
    {
        // Başka boyut: önce boyutu değiştir, biraz sonra hedefin o anki konumuna git
        p.setDimension(hedefBoyut);

        c.scheduleScript(OYUNCU_TP_BEKLE, function (ctx) {
            var q = ctx.getServer().getPlayer(ben);
            var h = ctx.getServer().getPlayer(hedefAd);

            if (!q || !h) return;

            var hp = h.getPosition();

            q.setPosition(hp.x, hp.y, hp.z);
        });
    }
    else
    {
        p.setPosition(tp.x, tp.y, tp.z);
    }

    p.send("§a[Portal] " + String(t.getName()) + " oyuncusuna ışınlandın.");

    if (OYUNCU_TP_BILDIR) t.send("§e[Portal] §f" + ben + " §esana ışınlandı.");

    return true;
}
```
