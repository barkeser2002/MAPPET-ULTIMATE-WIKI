# kaosparcalama.js — carpma() (satır 774)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
// yere \u00e7arpma: k\u0131z\u0131l \u015fok dalgas\u0131, yere yap\u0131\u015fma
function carpma(w, rec, h)
{
    var i;

    ses(w, "minecraft:entity.generic.explode", rec.x, rec.gy, rec.z, 1.0, 0.5);
    ses(w, "minecraft:entity.iron_golem.death", rec.x, rec.gy, rec.z, 1.0, 0.6);
    par(w, "explode", rec.x, rec.gy + 0.3, rec.z, 4, 1.2, 0.2, 1.2, 0.0);

    for (var r = 1; r <= 6; r++)
    {
        for (i = 0; i < 36; i++)
        {
            var a = i * Math.PI / 18;

            toz(w, rec.x + Math.cos(a) * r * 0.9, rec.gy + 0.1, rec.z + Math.sin(a) * r * 0.9, r % 2 ? KIRMIZI : PEMBE);
        }
    }

    // yere yap\u0131\u015f: yatma pozu + kilit
    try
    {
        h.lockPosition(rec.x, rec.gy, rec.z);
        h.lockRotation(rec.yaw, 0, rec.yaw);

        if (!h.isPlayer()) h.setPosition(rec.x, rec.gy, rec.z);
    }
    catch (e2) { }

    if (rec.poz) yatisPozu(h);

    if (rec.notify && h.isPlayer())
    {
        try { h.sendTitleDurations(5, 60, 20); h.sendTitle(SS + "4" + SS + "lPAR\u00c7ALANDIN"); h.sendSubtitle(SS + "8Yere yap\u0131\u015ft\u0131n..."); } catch (e3) { }
    }
}
```
