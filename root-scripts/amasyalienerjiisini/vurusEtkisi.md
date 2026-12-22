# amasyalienerjiisini.js — vurusEtkisi() (satır 859)

[← amasyalienerjiisini.js](index.md) · [← Master](../../wiki.md)

```javascript
// patlama noktas\u0131ndan uzak ve hafif yukar\u0131 it
function vurusEtkisi(e, p, guc)
{
    try
    {
        var a = e.getPosition(), b = p.getPosition();
        var dx = a.x - b.x, dz = a.z - b.z;
        var l = Math.sqrt(dx * dx + dz * dz) || 1;

        e.addMotion(dx / l * guc, 0.25, dz / l * guc);
    }
    catch (err) { }
}
```
