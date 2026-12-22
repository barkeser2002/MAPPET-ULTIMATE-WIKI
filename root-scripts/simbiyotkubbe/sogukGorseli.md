# simbiyotkubbe.js — sogukGorseli() (satır 775)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

```javascript
function sogukGorseli(p, fx)
{
    var pos = p.getPosition();
    var n = [0, 3, 6, 10][fx];

    par(p, "snowshovel", pos.x, pos.y + 2.2, pos.z, n, 4, 1.5, 4, 0.01);

    // nefes buhar\u0131
    try
    {
        var look = p.getLook();

        if (Math.random() < 0.35) par(p, "cloud", pos.x + look.x * 0.35, pos.y + p.getEyeHeight() - 0.1, pos.z + look.z * 0.35, 2, 0.04, 0.02, 0.04, 0.015);
    }
    catch (err) { }
}
```
