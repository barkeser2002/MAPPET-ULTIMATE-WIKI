# NPCPolat.js — rahatTick() (satır 3419)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](rahatTick.md)

```javascript
            yuruNokta(bot, sx, ay, sz, hiz);
        }
        else
        {
            // Yerine geldi: dur ve komutana dön
            yolu_temizle(bot);

            try { bot.setRotations(0, yaw, yaw); } catch (err) {}
        }
    }

    // Hepsi yerinde ya da süre doldu -> cevap ver ve bitir
    if (hepsiYerinde || n >= RAHAT_BEKLEME_MAX)
    {
        for (var k = 0; k < bots.length; k++)
        {
            yolu_temizle(bots[k]);

            try { bots[k].setRotations(0, yaw, yaw); } catch (err) {}
        }

        rahatEmredersiniz(c, bots);

        return;
    }

    // Yolda birbirine girmesinler
    ayir(bots, pozlar);

    c.scheduleScript("rahatTick", RAHAT_TICK);
}
```
