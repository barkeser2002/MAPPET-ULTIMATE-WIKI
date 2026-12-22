# zihintasi.js — hedefSerbest() (satır 683)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function hedefSerbest(c, p, rec, hafif)
{
    var h = null;

    try { h = c.getServer().getEntity(rec.u); } catch (err) { h = null; }

    if (h === null || h === undefined) return;

    try { h.unlockPosition(); h.unlockRotation(); } catch (e2) { }

    if (rec.m === "yanil")
    {
        efektAl(h, "nausea");
        efektAl(h, "blindness");
    }

    var pos = h.getPosition();

    par(p.getWorld(), "endRod", pos.x, pos.y + 1, pos.z, 14, 0.4, 0.5, 0.4, 0.1);

    if (h.isPlayer() && hafif)
    {
        try { h.sendTitleDurations(5, 30, 15); h.sendTitle(SS + "a" + SS + "lSERBESTS\u0130N"); } catch (e3) { }
    }
}
```
