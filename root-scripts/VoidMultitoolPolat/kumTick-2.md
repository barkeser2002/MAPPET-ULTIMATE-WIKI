# VoidMultitoolPolat.js — kumTick() (satır 417)

[← VoidMultitoolPolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](kumTick.md)

```javascript
            if (yeni)
            {
                debug(player, "yeni kum bulundu: " + yeni.x + ", " + yeni.y + ", " + yeni.z);
                yeniKonumaIsinla(c, player, yeni.x, yeni.y, yeni.z);
            }
        }
    }
    catch (err)
    {
        hataYaz("kumTick", err);
    }

    c.scheduleScript(TICK_ARALIK, function (c2)
    {
        kumTick(c2, ad, kimlik, tarama);
    });
}
```
