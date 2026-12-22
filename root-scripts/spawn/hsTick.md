# spawn.js — hsTick() (satır 574)

[← spawn.js](index.md) · [← Master](../../wiki.md)

```javascript
function hsTick(c)
{
    var sonraki = AYAR.dongu;

    try { sonraki = dongu(c); }
    catch (err) { hataGoster(c, "tick", err); sonraki = 6; }

    if (sonraki > 0)
    {
        try { c.scheduleScript("hsTick", sonraki); } catch (e2) { }
    }
}
```
