# knullarmy.js — dragonPoint() (satır 631)

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

```javascript
function dragonPoint(cx, cy, cz, ang, h, wave)
{
    return { x: cx + Math.cos(ang) * 16, y: cy + h + wave, z: cz + Math.sin(ang) * 16 };
}
```
