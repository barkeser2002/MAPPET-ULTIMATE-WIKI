# TelekineziByPolat2.js — sesCal() (satır 111)

[← TelekineziByPolat2.js](index.md) · [← Master](../../wiki.md)

```javascript
function sesCal(world, ad, x, y, z, siddet, perde)
{
    if (!SES) return;

    try { world.playSound(ad, x, y, z, siddet, perde); } catch (err) {}
}
```
