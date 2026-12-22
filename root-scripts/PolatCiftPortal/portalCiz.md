# PolatCiftPortal.js — portalCiz() (satır 204)

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

```javascript
function portalCiz(world, x, y, z, donus, url)
{
    var spin = donus % 360;
    var ry = 0, rz = 0;

    if (DONUS_EKSENI === "z") rz = spin;
    else                      ry = spin;

    world.displayMorph(buildMorph(YATIKLIK, ry, rz, url), FRAME_TICKS + 2, x, y, z, YAW_FIX, 0, RANGE, null);
}
```
