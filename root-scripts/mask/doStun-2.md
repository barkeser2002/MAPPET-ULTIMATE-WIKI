# mask.js — doStun() (satır 324)

[← mask.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](doStun.md)

```javascript
        w.spawnParticles(mappet.getParticleType("magicCrit"), true, bp.x, bp.y + 1, bp.z, 60, 0.5, 0.9, 0.5, 0.2);
        w.spawnParticles(mappet.getParticleType("witchMagic"), true, bp.x, bp.y + 1, bp.z, 40, 0.4, 0.8, 0.4, 0.1);
    }
    catch (e) {}

    sfx(best, "minecraft:entity.lightning.thunder", 1.2);
    sfx(p, "minecraft:entity.evocation_illager.cast_spell", 1.0);
    titleTo(best, "\u00c7ARPILDIN!", "G\u00f6r\u00fcnmeyen bir g\u00fc\u00e7 seni fel\u00e7 etti...");
    best.sendActionBar(mappet.style("dark_red", "bold") + "Hareket edemiyorsun! (" + cf.stun + " sn)");

    mappet.set(NS + "st." + gUid, nowMs() + cf.stun * 1000);
    mappet.set(cdKey, nowMs() + cf.cd * 1000);
    logAdd(st, "stun", String(p.getName()), String(best.getName()), cf.stun + " sn");

    c.setValue("gmName", String(best.getName()));
    c.scheduleScript("stunEnd", ticks);

    return res(true, String(best.getName()) + " " + cf.stun + " saniyeli\u011fine \u00e7arp\u0131ld\u0131!");
}
```
