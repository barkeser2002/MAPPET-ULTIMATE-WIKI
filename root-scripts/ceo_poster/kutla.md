# ceo_poster.js — kutla() (satır 480)

[← ceo_poster.js](index.md) · [← Master](../../wiki.md)

```javascript
function kutla(c, pl)
{
    var name = pl.getName();
    baslik(c, pl, "§6§lTEBRIKLER!", "§eArtik CEO'yu taniyorsun");
    patlama(pl);
    hologram(pl);
    ses(pl, "minecraft:entity.villager.yes", 1.0, 1.0);

    // fanfar: do-mi-sol-DO
    melodi(c, name, [
        [1, "minecraft:block.note.harp", 0.7], [4, "minecraft:block.note.harp", 0.9],
        [7, "minecraft:block.note.harp", 1.05], [10, "minecraft:block.note.harp", 1.4],
        [10, "minecraft:block.note.bell", 1.4], [16, "minecraft:block.note.pling", 1.4]
    ]);

    // konfeti yagmuru
    var n = 0;
    function konfeti(cx)
    {
        var p2 = cx.getServer().getPlayer(name);
        if (!p2) return;
        var q = p2.getPosition();
        parca(p2, "heart", q.x, q.y + 2.5, q.z, 3, 1.2, 0.3, 1.2, 0);
        parca(p2, "note", q.x, q.y + 2.8, q.z, 4, 1.4, 0.4, 1.4, 1);
        parca(p2, "fireworksSpark", q.x, q.y + 3.0, q.z, 10, 1.5, 0.3, 1.5, 0.02);
        parca(p2, "happyVillager", q.x, q.y + 1.0, q.z, 6, 1.0, 0.8, 1.0, 0);
        if (n % 10 === 0) ses(p2, "minecraft:entity.firework.twinkle", 0.8, 1.0 + Math.random() * 0.5);
        n++;
        if (n < 60) cx.scheduleScript(2, konfeti);
    }
    c.scheduleScript(2, konfeti);
}
```
