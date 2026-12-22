# guctasi.js — stepNova() (satır 725)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](stepNova.md)

```javascript
    pl.removePotion(mappet.getPotion("slowness"));
    w.spawnParticles(ptype("hugeexplosion"), true, p.x, p.y + 1, p.z, 3, 1.5, 1.0, 1.5, 0);
    w.spawnParticles(ptype(PURPLE), true, p.x, p.y + 1, p.z, 120, 2.0, 1.5, 2.0, 0.3);
    fxAdd(uid, "shell", p.x, p.y + 1, p.z, 24, R);
    fxAdd(uid, "ring", p.x, p.y + 0.3, p.z, 24, R);
    snd(w, "minecraft:entity.generic.explode", p.x, p.y, p.z, 4.0, 0.5);
    snd(w, "minecraft:entity.lightning.thunder", p.x, p.y, p.z, 4.0, 0.6);
    snd(w, "minecraft:entity.generic.explode", p.x, p.y, p.z, 4.0, 0.8);

    if (cf.arazi)
    {
        try
        {
            w.explode(pl, p.x, p.y, p.z, 5, false, true);

            for (i = 0; i < 6; i++)
            {
                var a2 = i * Math.PI / 3;

                w.explode(pl, p.x + Math.cos(a2) * R * 0.5, p.y, p.z + Math.sin(a2) * R * 0.5, 4, false, true);
            }
        }
        catch (e2) {}
    }

    abar(pl, mappet.style("light_purple", "bold") + "NOVA!  " + hits + " varl\u0131k savruldu.");
    P.nv = null;
}
```
