# PolatCiftPortal.js — toz() (satır 250)

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

```javascript
// Renkli toz (reddust): n = 0 iken (dx,dy,dz) = (R,G,B) rengi olur
function toz(world, renk, x, y, z)
{
    par(world, "reddust", x, y, z, 0, renk[0], renk[1], renk[2], 1);
}
```
