# kaosparcalama.js — toparlandi() (satır 1094)

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

```javascript
function toparlandi(w, rec, h)
{
    par(w, "endRod", rec.x, rec.gy + 0.8, rec.z, 50, 0.5, 0.8, 0.5, 0.2);
    par(w, "explode", rec.x, rec.gy + 0.8, rec.z, 1, 0, 0, 0, 0.0);

    for (var i = 0; i < 40; i++) toz(w, rec.x + rnd(-0.5, 0.5), rec.gy + rnd(0, 1.9), rec.z + rnd(-0.5, 0.5), i % 2 ? PEMBE : KIRMIZI);

    ses(w, "minecraft:entity.player.levelup", rec.x, rec.gy, rec.z, 0.8, 0.6);
}
```
