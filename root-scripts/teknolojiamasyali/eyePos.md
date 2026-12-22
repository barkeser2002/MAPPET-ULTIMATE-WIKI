# teknolojiamasyali.js — eyePos() (satır 121)

[← teknolojiamasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function eyePos(s)
{
    var p = s.getPosition();

    return { x: p.x, y: p.y + (s.isSneaking() ? 1.27 : 1.62), z: p.z };
}
```
