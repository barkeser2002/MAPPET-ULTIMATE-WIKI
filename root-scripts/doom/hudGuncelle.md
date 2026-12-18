# doom.js — hudGuncelle() (satır 1076)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function hudGuncelle(p, r)
{
    if (r.hudAcik)
    {
        try
        {
            if (r.hudGrafik)
            {
                hudCubuk(p, r, 0, r.tech / CFG.techMax);
                hudCubuk(p, r, 1, r.magic / CFG.magicMax);
            }

            var metin = r.hudGrafik ? hudMetinGrafik(r) : hudMetin(r);

            if (metin === r.hudSon) return;

            r.hudSon = metin;
            p.changeHUDMorph(r.hudSahne, CFG.hudIndex, hudNbt(metin, r.hudGrafik));
        }
        catch (err) { hataYaz("hud", err); r.hudAcik = false; }

        return;
    }

    // Yedek: aksiyon cubugu (3 saniyede soner, saniyede bir yenilenir)
    if (r.t < r.cubukT) return;

    r.cubukT = r.t + 20;

    var acik = [];

    for (var i = 0; i < YET.length; i++) if (yetAktif(r, YET[i].id)) acik.push(YET[i].kisa);

    bildir(p, "\u00a7bTech \u00a7f" + Math.floor(r.tech) + " \u00a78| \u00a7aMagic \u00a7f" + Math.floor(r.magic)
        + (acik.length ? " \u00a78| \u00a7e" + acik.join(", ") : ""));
}
```
