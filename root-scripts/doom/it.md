# doom.js — it() (satır 1630)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Varligi m noktasindan disari iter
function it(e, m, guc, yukari)
{
    try
    {
        var q = govde(e);
        var dx = q.x - m.x, dz = q.z - m.z;
        var u = Math.sqrt(dx * dx + dz * dz);

        if (u < 0.05)
        {
            var a = rnd(0, 6.2832);

            dx = Math.cos(a); dz = Math.sin(a); u = 1;
        }

        e.addMotion(dx / u * guc, yukari, dz / u * guc);
    }
    catch (err) {}
}
```
