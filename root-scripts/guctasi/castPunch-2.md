# guctasi.js — castPunch() (satır 381)

[← guctasi.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](castPunch.md)

```javascript
    w.spawnParticles(ptype("largeexplode"), true, cx, cy, cz, 1, 0, 0, 0, 0);
    w.spawnParticles(ptype(PURPLE), true, cx, cy, cz, 40, 0.5, 0.5, 0.5, 0.12);
    fxAdd(uid, "ring", cx, cy - 0.5, cz, 8, 6);
    snd(w, "minecraft:entity.generic.explode", cx, cy, cz, 1.4, 0.7);
    snd(w, "minecraft:entity.irongolem.hurt", cx, cy, cz, 1.2, 0.5);

    if (cf.arazi && a.kind === "block" && a.dist <= 7)
    {
        try { w.explode(pl, a.x, a.y, a.z, 2.5, false, true); } catch (e2) {}
    }

    try { pl.swingArm(); } catch (e3) {}

    cdSet(uid, "pn", 1);
    ensureTick(c);

    return res(true, hits > 0 ? "G\u00fc\u00e7 Yumru\u011fu: " + hits + " hedef savruldu!" : "G\u00fc\u00e7 Yumru\u011fu: \u015fok dalgas\u0131 g\u00f6nderildi.");
}
```
