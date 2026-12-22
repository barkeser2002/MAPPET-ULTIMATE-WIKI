# simbiyotkubbe.js — toz() (satır 141)

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

```javascript
// renkli toz (reddust): n=0 oldu\u011fu i\u00e7in dx,dy,dz = RGB (0..1)
function toz(p, x, y, z, r, g, b)
{
    par(p, "reddust", x, y, z, 0, Math.max(0.001, r), Math.max(0.001, g), Math.max(0.001, b), 1.0);
}
```
