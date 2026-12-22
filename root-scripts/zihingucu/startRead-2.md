# zihingucu.js — startRead() (satır 1050)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](startRead.md)

```javascript
    if (t.isPlayer()) readersAdd(t, p, worldTime(p) + dur, worldTime(p));

    var w = p.getWorld();

    if (pcfg(p, "snd") > 0) snd(w, "minecraft:block.enchantment_table.use", pp.x, pp.y, pp.z, 0.6, 0.7);

    var T = { ench: ptype("enchantmenttable") };

    w.spawnParticles(T.ench, true, pp.x, pp.y + 1.9, pp.z, 14, 0.35, 0.3, 0.35, 0.6);

    p.sendTitle("\u00a7d" + tname.toUpperCase());
    p.sendSubtitle(partial ? "\u00a78Zihin bulan\u0131k okunuyor..." : "\u00a77Zihni okunuyor...");
    p.send(CHAT + "\u00a7d" + tname + " \u00a7fzihnini okumaya ba\u015flad\u0131n. \u00a78(" + Math.round(dur / 20) + " sn)" + (partial ? " \u00a78Kalkan\u0131 deldin ama okuma bulan\u0131k." : ""));

    if (t.isPlayer()) staffNotify(c, "\u00a7d" + name + " \u00a77\u2192 \u00a7d" + tname + " \u00a77zihin okuyor" + (decoy ? " (yan\u0131lsama)" : ""));

    return true;
}
```
