# skull.js — skullCenter() (satır 190)

[← skull.js](index.md) · [← Master](../../wiki.md)

```javascript
function skullCenter(F, i, size, e, bob)
{
    var S = FORM[i];

    return {
        x: F.px + F.rx * S.r * size - F.fx * S.b * size,
        y: F.py + S.u * size * e + bob * (i % 2 === 0 ? 0.12 : -0.12) - (1 - e) * 2.4,
        z: F.pz + F.rz * S.r * size - F.fz * S.b * size
    };
}
```
