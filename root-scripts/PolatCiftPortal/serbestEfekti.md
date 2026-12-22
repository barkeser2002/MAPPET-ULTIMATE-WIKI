# PolatCiftPortal.js — serbestEfekti() (satır 454)

[← PolatCiftPortal.js](index.md) · [← Master](../../wiki.md)

```javascript
// SERBEST BIRAKMA EFEKTİ (döngü durunca)
function serbestEfekti(q)
{
    if (!PARTIKUL) return;

    try
    {
        var world = q.getWorld();
        var pos = q.getPosition();

        par(world, "totem", pos.x, pos.y + 1.0, pos.z, 50, 0.4, 0.7, 0.4, 0.4);
        par(world, "endRod", pos.x, pos.y + 1.0, pos.z, 30, 0.4, 0.6, 0.4, 0.15);
        sesCal(world, "entity.player.levelup", pos.x, pos.y, pos.z, 0.6, 1.2);
    }
    catch (err) {}
}
```
