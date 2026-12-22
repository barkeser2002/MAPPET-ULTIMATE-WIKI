# NPCPolat.js — botTick() (satır 3097)

[← NPCPolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/5 · [önceki](botTick.md) · [sonraki](botTick-3.md)

```javascript
    // Oyuncu hedefi UUID ile bulunamazsa ismiyle tekrar dene
    if (hedef === null && mod === "saldir")
    {
        try
        {
            var adayAd = String(states.getString(KEY_HEDEFAD));
            var aday = adayAd.length > 0 ? oyuncuBul(c, adayAd) : null;

            if (aday !== null && aday !== undefined && aday.getHp() > 0) hedef = aday;
        }
        catch (err) {}
    }
    var sayac = Number(c.getValue("hsayac"));

    if (isNaN(sayac)) sayac = 0;

    // Botların bu döngüdeki konumları (hem hareket hem ayırma için)
    var pozlar = [];

    for (var pi = 0; pi < bots.length; pi++)
    {
        pozlar.push(bots[pi].getPosition());
    }

    // Listeye sonradan eklenen kişiye saldırma
    if (hedef !== null && korunuyor(player, hedef))
    {
        hedef = null;
        states.setString(KEY_HEDEF, "");
    }

    // ---- Yürüyüş yönünü takip et (botlar bunun ARKASINA geçer) ----
    var hx = Number(c.getValue("hx"));
    var hz = Number(c.getValue("hz"));

    if (isNaN(hx)) hx = 0;
    if (isNaN(hz)) hz = 1;

    var px = c.getValue("px");

    if (px !== null && px !== undefined)
    {
        var ddx = pos.x - Number(px);
        var ddz = pos.z - Number(c.getValue("pz"));
        var dl = Math.sqrt(ddx * ddx + ddz * ddz);

        if (dl > 0.08 && dl < 20)
        {
            hx = hx * 0.7 + (ddx / dl) * 0.3;
            hz = hz * 0.7 + (ddz / dl) * 0.3;

            var hl = Math.sqrt(hx * hx + hz * hz);

            if (hl > 0.01)
            {
                hx /= hl;
                hz /= hl;
            }
        }
    }
```
