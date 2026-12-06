# doom.js — ustVek() (satır 263)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
// Sag x bakis = yukari
function ustVek(l, s)
{
    return { x: s.y * l.z - s.z * l.y, y: s.z * l.x - s.x * l.z, z: s.x * l.y - s.y * l.x };
}
```
