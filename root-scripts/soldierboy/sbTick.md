# soldierboy.js — sbTick() (satır 639)

[← soldierboy.js](index.md) · [← Master](../../wiki.md)

```javascript
function sbTick(c)
{
    var sonraki = AYAR.dongu;

    try { sonraki = dongu(c); }
    catch (err) { hataGoster(c, "tick", err); sonraki = 6; }

    if (sonraki > 0)
    {
        try { c.scheduleScript("sbTick", sonraki); } catch (e2) { }
    }
}
```
