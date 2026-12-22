# KaranlikKollar.js — sesCal() (satır 173)

[← KaranlikKollar.js](index.md) · [← Master](../../wiki.md)

```javascript
function sesCal(world, ad, x, y, z, siddet, perde)
{
    if (!SES) return;

    try { world.playSound(ad, x, y, z, siddet, perde); } catch (err) {}
}
```
