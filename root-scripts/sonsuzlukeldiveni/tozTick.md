# sonsuzlukeldiveni.js — tozTick() (satır 485)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
function tozTick(c)
{
    var sonraki = AYAR.dongu;

    try { sonraki = dongu(c); }
    catch (err) { hataGoster(c, "tick", err); sonraki = 6; }

    if (sonraki > 0)
    {
        try { c.scheduleScript("tozTick", sonraki); } catch (e2) { }
    }
}
```
