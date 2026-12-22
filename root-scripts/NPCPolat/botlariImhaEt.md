# NPCPolat.js — botlariImhaEt() (satır 1687)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Tüm botları yok eder ve döngüyü durdurur
function botlariImhaEt(c)
{
    var player = c.getSubject();
    var bots = getBots(c);
    var sayi = 0;

    modBaslat(c, "dur", "");

    for (var i = 0; i < bots.length; i++)
    {
        try
        {
            bots[i].kill();
        }
        catch (err)
        {
            try { bots[i].getMinecraftEntity().func_70106_y(); } catch (err2) {} // setDead()
        }

        sayi++;
    }

    player.getStates().setString(KEY_BOTS, "");
    player.send("§c" + sayi + " bot imha edildi.");

    try { player.closeUI(); } catch (err) {}
}
```
