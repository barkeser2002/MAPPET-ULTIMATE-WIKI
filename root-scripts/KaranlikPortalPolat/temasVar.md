# KaranlikPortalPolat.js — temasVar() (satır 443)

[← KaranlikPortalPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function temasVar(p, x, y, z)
{
    var pp = p.getPosition();
    var dx = pp.x - x;
    var dz = pp.z - z;

    if (dx * dx + dz * dz > TEMAS_YARICAP * TEMAS_YARICAP) return false;

    return pp.y <= y + TEMAS_DIKEY && pp.y + KAFA_UZUNLUK >= y - TEMAS_DIKEY;
}
```
