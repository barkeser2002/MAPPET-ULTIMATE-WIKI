# lokipaket.js — ses() (satır 907)

[← lokipaket.js](index.md) · [← Master](../../wiki.md)

```javascript
function ses(world, ad, x, y, z, vol, perde)
{
    if (!SES) return;

    try { world.playSound(ad, x, y, z, vol, perde); }
    catch (err) {}
}
```
