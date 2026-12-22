# athenarpmerkezi2.js — sound() (satır 197)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
function sound(p, id, pitch)
{
    var pos = p.getPosition();

    p.playSound(id, pos.x, pos.y, pos.z, 1.0, pitch);
}
```
