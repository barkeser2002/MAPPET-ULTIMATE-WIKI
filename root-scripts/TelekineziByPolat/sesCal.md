# TelekineziByPolat.js — sesCal() (satır 60)

[← TelekineziByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function sesCal(world, ad, x, y, z, siddet, perde)
{
    if (!SES) return;

    try { world.playSound(ad, x, y, z, siddet, perde); } catch (err) {}
}
```
