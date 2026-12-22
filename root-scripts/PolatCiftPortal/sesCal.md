# PolatCiftPortal.js — sesCal() (satır 255)

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

```javascript
function sesCal(world, ad, x, y, z, siddet, perde)
{
    if (!SES) return;

    try { world.playSound(ad, x, y, z, siddet, perde); } catch (err) {}
}
```
