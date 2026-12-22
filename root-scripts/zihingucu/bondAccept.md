# zihingucu.js — bondAccept() (satır 571)

[← zihingucu.js](index.md) · [← Master](../../wiki.md)

```javascript
function bondAccept(c, p)
{
    var q = bondPending(p);

    if (!q) { p.send(CHAT + "\u00a7cBekleyen bir ba\u011f iste\u011fi yok."); return false; }

    var o = c.getServer().getPlayer(q.from);

    if (!o) { p.send(CHAT + "\u00a7c" + q.from + " \u00e7evrimd\u0131\u015f\u0131."); return false; }
    if (bondName(o).length > 0 || bondName(p).length > 0) { p.send(CHAT + "\u00a7cBa\u011f kurulamad\u0131."); return false; }

    o.getStates().setString("mz.bond", nm(p));
    p.getStates().setString("mz.bond", nm(o));
    jset("mz.breq." + nm(p), null);

    var pos = p.getPosition();

    snd(p.getWorld(), "minecraft:block.beacon.power_select", pos.x, pos.y, pos.z, 0.7, 1.4);

    o.sendTitle("\u00a76ZIHIN BA\u011eI");
    o.sendSubtitle("\u00a77" + nm(p) + " ile zihinleriniz birle\u015fti");
    p.sendTitle("\u00a76ZIHIN BA\u011eI");
    p.sendSubtitle("\u00a77" + nm(o) + " ile zihinleriniz birle\u015fti");

    ensureLoop(c, p);
    ensureLoop(c, o);

    staffNotify(c, "\u00a76" + nm(o) + " \u00a77\u21c4 \u00a76" + nm(p) + " \u00a77zihin ba\u011f\u0131 kurdu.");

    return true;
}
```
