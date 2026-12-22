# NPCPolat.js — komutCalistir() (satır 974)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](komutCalistir.md)

```javascript
        if (korunuyor(player, hedef))
        {
            player.send("§c'" + isim + "' Saldırmayacaklar listesinde! Önce listeden çıkar.");

            return;
        }

        modBaslat(c, "saldir", hedef.getUniqueId());
        player.getStates().setString(KEY_HEDEFAD, String(hedef.getName()));
        player.send("§c" + bots.length + " bot " + hedef.getName() + " kişisine koşuyor!");
    }
    else if (komut === "koruma")
    {
        modBaslat(c, "koruma", "");
        player.send("§aKoruma modu açık: botlar arkanda, sana vuranın ve senin vurduğun kişinin üstüne koşup saldıracak.");
    }
    else if (komut === "asker")
    {
        askerYoklama(c, bots);
    }
    else if (komut === "rahat")
    {
        rahatBaslat(c, bots);
    }
}
```
