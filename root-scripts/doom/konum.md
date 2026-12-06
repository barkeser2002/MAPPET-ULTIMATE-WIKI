# doom.js — konum() (satır 211)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function konum(e)
{
    var q = e.getPosition();

    return { x: Number(q.x), y: Number(q.y), z: Number(q.z) };
}
```
