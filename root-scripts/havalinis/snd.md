# havalinis.js — snd() (satır 37)

[← havalinis.js](index.md) · [← Master](../../wiki.md)

```javascript
function snd(world, ev, x, y, z, v, p) {
    try { world.playSound(ev, x, y, z, v, p); } catch (e) {}
}
```
