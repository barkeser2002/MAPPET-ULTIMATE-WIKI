# itaatamasyali.js — animTick() (satır 518)

[← itaatamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function animTick(c)
{
    var sonraki = 1;

    try { sonraki = dongu(c); }
    catch (err)
    {
        try { c.getSubject().send(SS + "c[Itaat hatas\u0131] " + SS + "f" + String(err && err.message ? err.message : err)); } catch (e2) {}

        sonraki = 6;
    }

    if (sonraki > 0)
    {
        try { c.scheduleScript("animTick", sonraki); } catch (e3) {}
    }
}
```
