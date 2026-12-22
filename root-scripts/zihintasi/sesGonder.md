# zihintasi.js — sesGonder() (satır 616)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function sesGonder(c, p, h, m)
{
    var w = p.getWorld();
    var pos = h.getPosition();

    try
    {
        if (h.isPlayer())
        {
            h.sendTitleDurations(10, 70, 20);
            h.sendTitle(SS + "6" + SS + "o\u2026bir ses f\u0131s\u0131ld\u0131yor\u2026");
            h.sendSubtitle(SS + "e" + SS + "o" + m);
            h.send(SS + "6[Zihin] " + SS + "e" + SS + "o" + m);
        }
    }
    catch (err) { }

    par(w, "enchantmenttable", pos.x, pos.y + 1.9, pos.z, 18, 0.3, 0.3, 0.3, 0.6);
    ses(w, "minecraft:block.portal.ambient", pos.x, pos.y, pos.z, 0.4, 1.9);
    mesaj(p, "Zihin sesi " + h.getName() + " i\u00e7in g\u00f6nderildi.");
}
```
