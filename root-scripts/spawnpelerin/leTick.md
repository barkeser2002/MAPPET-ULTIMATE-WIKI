# spawnpelerin.js — leTick() (satır 589)

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

```javascript
function leTick(c)
{
    var sonraki = AYAR.dongu;

    try { sonraki = dongu(c); }
    catch (err) { hataGoster(c, "tick", err); sonraki = 6; }

    if (sonraki > 0)
    {
        try { c.scheduleScript("leTick", sonraki); } catch (e2) { }
    }
}
```
