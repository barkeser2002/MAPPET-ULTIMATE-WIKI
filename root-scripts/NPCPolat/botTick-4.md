# NPCPolat.js — botTick() (satır 3097)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](botTick-3.md) · [sonraki](botTick-5.md)

```javascript
    var vurTick = (n % VURUS_ARALIK === 0);

    if (hedef !== null)
    {
        // ---- SALDIRI: hedefin ETRAFINDA kendi yerine YÜRÜ, yakınken gerçek hasar ver ----
        var hpos = hedef.getPosition();
        var halkaSay = 8; // her halkada en fazla 8 bot

        for (var i = 0; i < bots.length; i++)
        {
            var bot = bots[i];
            var bp = pozlar[i];
            var d = mesafe(bp, hpos);

            if (ISINLAN_MESAFE > 0 && d > ISINLAN_MESAFE)
            {
                bot.setPosition(hpos.x, hpos.y, hpos.z);
                continue;
            }

            // Hedefin etrafında bu botun payına düşen nokta
            var ring = Math.floor(i / halkaSay);
            var aci = (i % halkaSay) * (2 * Math.PI / halkaSay) + ring * 0.4;
            var yaricap = 1.6 + ring * 1.1;
            var sx = hpos.x + Math.cos(aci) * yaricap;
            var sz = hpos.z + Math.sin(aci) * yaricap;
            var dSlot = Math.sqrt((bp.x - sx) * (bp.x - sx) + (bp.z - sz) * (bp.z - sz));

            if (dSlot > 0.8)
            {
                yuruNokta(bot, sx, hpos.y, sz, d > 10 ? YURUME_HIZ * 1.3 : YURUME_HIZ);
            }

            if (d <= VURUS_MESAFE && vurTick)
            {
                vur(bot, hedef);
            }
        }
    }
    else
    {
        // ---- TAKİP / KORUMA: oyuncunun ARKASINDA 4'lü sıralar halinde yerine geç ----
        var yx = -hz; // yan yön (yürüme yönüne dik)
        var yz = hx;
```
