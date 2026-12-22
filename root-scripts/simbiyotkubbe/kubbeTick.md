# simbiyotkubbe.js — kubbeTick() (satır 368)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

```javascript
function kubbeTick(c)
{
    var sonraki = 4;

    try { sonraki = dongu(c); }
    catch (err) { hataGoster(c, "tick", err); sonraki = 10; }

    if (sonraki > 0)
    {
        try { c.scheduleScript("kubbeTick", sonraki); } catch (e2) { }
    }
}
```
