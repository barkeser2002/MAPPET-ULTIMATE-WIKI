# mask.js — sfx() (satır 115)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
function sfx(p, id, pitch)
{
    var pos = p.getPosition();

    p.playSound(id, pos.x, pos.y, pos.z, 1.0, pitch);
}
```
