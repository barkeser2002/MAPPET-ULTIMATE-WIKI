# NPCPolat.js — enYakinSaldirgan() (satır 859)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Sana vuran kişiyi tahmin eder: yakındaki en yakın oyuncu (yoksa en yakın canlı)
function enYakinSaldirgan(c, player, pos, bots)
{
    var liste = c.getWorld().getEntities(pos.x, pos.y + 1, pos.z, 10);
    var oyuncu = null;
    var od = 9999;
    var diger = null;
    var dd = 9999;

    for each (var e in liste)
    {
        if (e.isSame(player)) continue;
        if (!e.isLivingBase()) continue;
        if (isBot(e.getUniqueId(), bots)) continue;
        if (korunuyor(player, e)) continue;

        var m = mesafe(e.getPosition(), pos);

        if (e.isPlayer())
        {
            if (m < od)
            {
                od = m;
                oyuncu = e;
            }
        }
        else if (m < 6 && m < dd)
        {
            dd = m;
            diger = e;
        }
    }

    return oyuncu !== null ? oyuncu : diger;
}
```
