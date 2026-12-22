# mask.js — power() (satır 1348)

[← mask.js](index.md) · [← Master](../../wiki.md)

```javascript
// GUI acmadan gucu kullanmak icin (tusa baglanabilir)
function power(c)
{
    var p = c.getPlayer();

    if (!p) return;

    var r = doStun(c, p);

    say(p, r.ok ? "light_purple" : "red", r.text);
    sfx(p, r.ok ? "minecraft:entity.player.levelup" : "minecraft:entity.villager.no", 1.0);
}
```
