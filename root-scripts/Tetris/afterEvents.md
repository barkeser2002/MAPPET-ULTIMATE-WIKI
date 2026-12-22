# Tetris.js — afterEvents() (satır 868)

[← Tetris.js](index.md) · [← Master](../../wiki.md)

```javascript
// satir silme / seviye / bitis seslerini cal
function afterEvents(p, s, ev)
{
    if (ev.locked && !ev.clear) sfx(p, "minecraft:block.note.hat", 0.6, 0.8);

    if (ev.clear) sfx(p, ev.lines === 4 ? "minecraft:entity.generic.explode" : "minecraft:block.note.pling", 0.7, 1.4);

    if (ev.lines) sfx(p, "minecraft:entity.experience_orb.pickup", 0.8, 0.8 + ev.lines * 0.2);

    if (ev.levelUp) sfx(p, "minecraft:entity.player.levelup", 0.9, 1.0);

    if (ev.over) sfx(p, "minecraft:entity.villager.death", 1.0, 0.9);
}
```
