# zihintasi.js — zihinTick() (satır 766)

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function zihinTick(c)
{
    var sonraki = AYAR.dongu;

    try { sonraki = dongu(c); }
    catch (err) { hataGoster(c, "tick", err); sonraki = 6; }

    if (sonraki > 0)
    {
        try { c.scheduleScript("zihinTick", sonraki); } catch (e2) { }
    }
}
```
