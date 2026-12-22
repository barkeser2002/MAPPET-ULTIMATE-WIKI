# zihintasi.js — gOkuma() (satır 478)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---- 2) OKUMA
function gOkuma(c, p, st, ayar)
{
    var hd = hedefAl(p, ayar.rng, ayar);

    if (hd.err !== "") return hedefYoksa(p, hd);

    var h = hd.h;
    var d = okuma(h);
    var w = p.getWorld();
    var pos = h.getPosition();

    par(w, "enchantmenttable", pos.x, pos.y + 1.8, pos.z, 30, 0.5, 0.4, 0.5, 0.8);
    ses(w, "minecraft:block.portal.ambient", pos.x, pos.y, pos.z, 0.5, 1.8);

    try
    {
        p.send(SS + "e\u2726 " + SS + "6ZH\u0130N OKUNDU: " + SS + "f" + d.n + SS + "7  (" + d.t + ")");
        p.send(SS + "7Can: " + SS + "c" + Math.ceil(d.hp) + "/" + Math.ceil(d.mhp) + SS + "7  Elinde: " + SS + "f" + trunc(d.el, 18) + SS + "7  Z\u0131rh: " + SS + "f" + d.zirh + "/4"
            + (d.food >= 0 ? SS + "7  A\u00e7l\u0131k: " + SS + "6" + d.food + "/20" : ""));
        p.send(SS + "7Konum: " + SS + "b" + d.x + ", " + d.y + ", " + d.z);

        for (var i = 0; i < d.dus.length && i < 3; i++) p.send(SS + "e" + SS + "o" + d.dus[i]);
    }
    catch (err) { }

    if (ayar.notify && h.isPlayer() && Math.random() < 0.5)
    {
        try { h.sendActionBar(SS + "8Zihnine bir \u00fcrperti \u00e7\u00f6kt\u00fc..."); } catch (e2) { }
    }

    return true;
}
```
