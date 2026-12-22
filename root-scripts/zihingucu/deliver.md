# zihingucu.js — deliver() (satır 1241)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function deliver(c, p, t, text)
{
    var from = nm(p);

    t.send("\u00a75\u00a7o[Zihin] \u00a7d\u00a7o" + from + "\u00a77\u00a7o: \u00a7f\u00a7o" + text);

    if (pcfg(t, "alerts") > 0) t.sendActionBar("\u00a75\u2726 \u00a7dZihin mesaj\u0131: \u00a7f" + from);

    inboxPush(nm(t), from, text);

    var tp = t.getPosition(), w = t.getWorld(), pp = p.getPosition();

    if (pcfg(t, "snd") > 0) snd(w, "minecraft:entity.vex.ambient", tp.x, tp.y, tp.z, 0.25, 1.9);

    if (pcfg(p, "glow") > 0)
    {
        var T = { ench: ptype("enchantmenttable") };

        w.spawnParticles(T.ench, true, tp.x, tp.y + 1.9, tp.z, 10, 0.3, 0.25, 0.3, 0.5);
        p.getWorld().spawnParticles(T.ench, true, pp.x, pp.y + 1.9, pp.z, 6, 0.3, 0.25, 0.3, 0.4);
    }
}
```
