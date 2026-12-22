# guctasi.js — castSlam() (satır 553)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](castSlam.md)

```javascript
    w.spawnParticles(ptype("largeexplode"), true, p.x, p.y + 0.5, p.z, 6, R * 0.3, 0.3, R * 0.3, 0);
    w.spawnParticles(ptype(PURPLE), true, p.x, p.y + 0.4, p.z, 90, R * 0.3, 0.5, R * 0.3, 0.1);
    w.spawnParticles(ptype("largesmoke"), true, p.x, p.y + 0.4, p.z, 50, R * 0.3, 0.4, R * 0.3, 0.05);
    fxAdd(uid, "ring", p.x, p.y + 0.3, p.z, 14, R);
    fxAdd(uid, "crack", p.x, p.y + 0.1, p.z, 12, R);
    snd(w, "minecraft:entity.generic.explode", p.x, p.y, p.z, 2.0, 0.55);
    snd(w, "minecraft:block.anvil.land", p.x, p.y, p.z, 1.5, 0.5);

    if (cf.arazi)
    {
        try { w.explode(pl, p.x, p.y, p.z, 3.5, false, true); } catch (e2) {}
    }

    try { pl.swingArm(); } catch (e3) {}

    cdSet(uid, "sl", 4);
    ensureTick(c);

    return res(true, "Yer Par\u00e7alama: " + hits + " varl\u0131k havaya f\u0131rlad\u0131!");
}
```
