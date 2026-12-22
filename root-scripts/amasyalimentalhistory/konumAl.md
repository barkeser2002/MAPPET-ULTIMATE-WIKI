# amasyalimentalhistory.js — konumAl() (satır 427)

[← amasyalimentalhistory.js](index.md) · [← Master](../../wiki.md)

```javascript
function konumAl(p)
{
    var pos = p.getPosition();

    return { x: Number(pos.x), y: Number(pos.y), z: Number(pos.z), d: Number(p.getDimension()) };
}
```
