# ceo_poster.js — roket() (satır 539)

[← ceo_poster.js](index.md) · [← Master](../../wiki.md)

```javascript
function roket(c, p)
{
    var name = p.getName();
    var hedefY = p.getPosition().y + UCUS_BLOK;
    var sayac = 0;

    ses(p, "minecraft:entity.firework.launch", 1.5, 0.6);
    ses(p, "minecraft:entity.chicken.hurt", 1.0, 0.5);

    function loop(ctx)
    {
        var pl = ctx.getServer().getPlayer(name);
        if (!pl) return;
        var q = pl.getPosition();
        var dy = Math.min(UCUS_HIZ, hedefY - q.y);

        // yukari + kendi etrafinda donme
        komut(ctx, "tp " + name + " ~ ~" + dy.toFixed(2) + " ~ ~40 ~");

        parca(pl, "flame", q.x, q.y, q.z, 10, 0.2, 0.6, 0.2, 0.02);
        parca(pl, "largesmoke", q.x, q.y - 0.5, q.z, 6, 0.25, 0.5, 0.25, 0.01);
        parca(pl, "cloud", q.x, q.y - 1.0, q.z, 3, 0.2, 0.2, 0.2, 0.02);

        if (sayac % 4 === 0) ses(pl, "minecraft:entity.chicken.ambient", 1.0, 0.8 + Math.random() * 0.8);
        if (sayac % 6 === 0)
        {
            var a = "§c§lA" + new Array(2 + Math.floor(sayac / 6)).join("A") + "!";
            komut(ctx, "title " + name + " times 0 10 5");
            komut(ctx, "title " + name + " title " + JSON.stringify({ text: a }));
        }
        sayac++;

        if (q.y + dy < hedefY - 0.01) { ctx.scheduleScript(1, loop); return; }

        parca(pl, "hugeexplosion", q.x, hedefY, q.z, 1, 0, 0, 0, 0);
        parca(pl, "fireworksSpark", q.x, hedefY, q.z, 150, 1.0, 1.0, 1.0, 0.3);
        ses(pl, "minecraft:entity.generic.explode", 1.2, 1.0);
        ses(pl, "minecraft:entity.villager.no", 1.0, 1.0);
        baslik(ctx, pl, "§f§lHoscakal o/", "§7Bir dahaki sefere Evet de");
    }

    c.scheduleScript(1, loop);
}
```
