# NPCPolat.js — botTick() (satır 3097)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](botTick-4.md)

```javascript
        for (var i = 0; i < bots.length; i++)
        {
            var bot = bots[i];
            var bp = pozlar[i];
            var s = dizilim(i, bots.length);
            var derin = ARKA_MESAFE + s.satir * ARALIK;
            var sx = pos.x - hx * derin + yx * s.lat;
            var sz = pos.z - hz * derin + yz * s.lat;
            var dPlayer = mesafe(bp, pos);

            if (ISINLAN_MESAFE > 0 && dPlayer > ISINLAN_MESAFE)
            {
                bot.setPosition(sx, pos.y, sz);
                continue;
            }

            var dk = Math.sqrt((bp.x - sx) * (bp.x - sx) + (bp.z - sz) * (bp.z - sz));

            if (dk > BOT_DURMA)
            {
                var hiz = YURUME_HIZ;

                if (dPlayer > 6) hiz = YURUME_HIZ * 1.4;
                if (dPlayer > 15) hiz = YURUME_HIZ * 1.8;

                yuruNokta(bot, sx, pos.y, sz, hiz);
            }
        }
    }

    // Yakınlaşan botları birbirinden ayır (iç içe girmesinler)
    ayir(bots, pozlar);

    c.scheduleScript("botTick", TICK_ARALIK);
}
```
