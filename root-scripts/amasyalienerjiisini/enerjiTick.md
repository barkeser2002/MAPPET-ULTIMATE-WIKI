# amasyalienerjiisini.js — enerjiTick() (satır 532)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
function enerjiTick(c)
{
    var sonraki = AYAR.dongu;

    try { sonraki = dongu(c); }
    catch (err) { hataGoster(c, "tick", err); sonraki = 6; }

    if (sonraki > 0)
    {
        try { c.scheduleScript("enerjiTick", sonraki); } catch (e2) { }
    }
}
```
