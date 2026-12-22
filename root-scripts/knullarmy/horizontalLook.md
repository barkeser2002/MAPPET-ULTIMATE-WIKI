# knullarmy.js — horizontalLook() (satır 210)

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

```javascript
function horizontalLook(e)
{
    var look = e.getLook();
    var hl = Math.sqrt(look.x * look.x + look.z * look.z);

    if (hl < 0.001) return { x: 0, z: 1 };

    return { x: look.x / hl, z: look.z / hl };
}
```
