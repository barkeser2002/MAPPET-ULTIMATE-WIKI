# klon_siluet.js — sound() (satır 483)

[← klon_siluet.js](index.md) · [← Master](../../wiki.md)

```javascript
function sound(p, id, vol, pitch)
{
    if (!TOGGLE_SOUND) return;

    try
    {
        var pos = p.getPosition();
        p.getWorld().playSound(id, pos.x, pos.y + 1, pos.z, vol, pitch);
    }
    catch (e) {}
}
```
