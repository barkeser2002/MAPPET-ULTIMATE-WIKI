# ceo_poster.js — kaybet() (satır 516)

[← ceo_poster.js](index.md) · [← Master](../../wiki.md)

```javascript
// =====================================================================
//  HAYIR: wah wah wah + tavuklu firildak roket
// =====================================================================
function kaybet(c, p)
{
    var name = p.getName();
    baslik(c, p, "§c§lKENDIN KAYBETTIN", "§7wah wah wahhh...");
    p.send("§c§lKendin kaybettin.");

    // huzunlu trompet: azalan bas notalar
    melodi(c, name, [
        [1, "minecraft:block.note.bass", 0.9], [9, "minecraft:block.note.bass", 0.84],
        [17, "minecraft:block.note.bass", 0.79], [25, "minecraft:block.note.bass", 0.7],
        [29, "minecraft:block.note.bass", 0.67], [33, "minecraft:block.note.bass", 0.7],
        [37, "minecraft:block.note.bass", 0.67]
    ]);

    // trompetten sonra roket
    c.scheduleScript(46, function (cx)
    {
        var pl = cx.getServer().getPlayer(name);
        if (!pl) return;
        roket(cx, pl);
    });
}
```
