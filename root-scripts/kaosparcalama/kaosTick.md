# kaosparcalama.js — kaosTick() (satır 578)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
function kaosTick(c)
{
    var sonraki = AYAR.dongu;

    try { sonraki = dongu(c); }
    catch (err) { hataGoster(c, "tick", err); sonraki = 6; }

    if (sonraki > 0)
    {
        try { c.scheduleScript("kaosTick", sonraki); } catch (e2) { }
    }
}
```
