# zihintasi.js — gTut() (satır 562)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---- 4) TELEK\u0130NEZ\u0130 / 5) YANILSAMA
function gTut(c, p, st, ayar, mod, sureSn)
{
    var hd = hedefAl(p, ayar.rng, ayar);

    if (hd.err !== "") return hedefYoksa(p, hd);

    var h = hd.h;
    var rec = tutEkle(c, p, h, mod, sureSn);

    if (rec === null) return false;

    var pos = h.getPosition();
    var w = p.getWorld();

    if (mod === "tasi")
    {
        try { h.lockPosition(pos.x, pos.y, pos.z); } catch (err) { }

        ses(w, "minecraft:entity.shulker.teleport", pos.x, pos.y, pos.z, 0.8, 0.6);
        par(w, "endRod", pos.x, pos.y + 1, pos.z, 20, 0.5, 0.6, 0.5, 0.1);

        if (ayar.notify && h.isPlayer())
        {
            try { h.sendTitleDurations(5, 40, 15); h.sendTitle(SS + "d" + SS + "lHAVADASIN"); h.sendSubtitle(SS + "7Zihinsel bir g\u00fc\u00e7 seni kald\u0131rd\u0131"); } catch (e2) { }
        }

        mesaj(p, h.getName() + " havaya kald\u0131r\u0131ld\u0131. Tekrar kullan = F\u0131rlat, Shift = B\u0131rak.");
    }
    else
    {
        mesaj(p, h.getName() + " yan\u0131lsama g\u00f6r\u00fcyor.");
    }

    loopBaslat(c, p);

    return true;
}
```
