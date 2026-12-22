# skull.js — entityCenter() (satır 278)

[← skull.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- nisan / hasar
function entityCenter(e)
{
    var ep = e.getPosition();

    return { x: ep.x, y: ep.y + e.getHeight() * 0.55, z: ep.z };
}
```
