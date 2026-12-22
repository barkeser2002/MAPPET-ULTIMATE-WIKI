# ceo_poster.js — odulVer() (satır 306)

[← ceo_poster.js](index.md) · [← Master](../../wiki.md)

```javascript
function odulVer(c, pl, o, sid)
{
    var name = pl.getName();
    try { pl.giveItem(odulEsyasi(o), true, true); }
    catch (e) { pl.send("§cOdul verilemedi (" + o.ad + "): " + e); }

    baslik(c, pl, o.ad, o.mesaj);
    ses(pl, o.ses, 1.0, 1.0);
    pl.send(o.ad + " §7» " + o.mesaj);

    if (o.ozel === "ceo")
    {
        patlama(pl);
        hologram(pl);
        c.scheduleScript(BEKLE_TICK, function (c2)
        {
            var pl2 = c2.getServer().getPlayer(name);
            if (!pl2) return;
            pl2.closeUI();
            openSoru(c2, pl2, sid);
        });
        return;
    }

    // odule ozel komik efekt
    var q = pl.getPosition();
    if (o.ozel === "kaybolma")
    {
        parca(pl, "portal", q.x, q.y + 1, q.z, 120, 0.6, 1.0, 0.6, 0.8);
        parca(pl, "largesmoke", q.x, q.y + 1, q.z, 40, 0.4, 0.8, 0.4, 0.02);
    }
    else if (o.renk === 0xffeb4b4b)
    {
        patlama(pl);
    }
    else if (o.kisa.indexOf("Hiçlik") >= 0 || o.kisa.indexOf("Çorap") >= 0)
    {
        parca(pl, "largesmoke", q.x, q.y + 2, q.z, 20, 0.3, 0.2, 0.3, 0.01);
        melodi(c, name, [[1, "minecraft:block.note.bass", 0.8], [8, "minecraft:block.note.bass", 0.7], [15, "minecraft:block.note.bass", 0.6]]);
    }
    else
    {
        parca(pl, "happyVillager", q.x, q.y + 1, q.z, 30, 0.8, 0.8, 0.8, 0);
        parca(pl, "fireworksSpark", q.x, q.y + 2, q.z, 40, 0.5, 0.5, 0.5, 0.15);
        ses(pl, "minecraft:entity.player.levelup", 0.8, 1.2);
    }

    c.scheduleScript(BEKLE_TICK, function (c2)
    {
        var pl2 = c2.getServer().getPlayer(name);
        if (pl2) pl2.closeUI();
    });
}
```
