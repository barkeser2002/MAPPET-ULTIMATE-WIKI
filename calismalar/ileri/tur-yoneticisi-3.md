# Çalışma İ9: Tur yöneticisi (durum makinesi)

[← İleri](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](tur-yoneticisi-2.md) · [sonraki](tur-yoneticisi-4.md)

```javascript
var ASAMA = {
    bekle: function (c, t)
    {
        if (t.oyuncular.length >= EN_AZ) gec(c, t, "sayim");
    },
    sayim: function (c, t)
    {
        if (t.oyuncular.length < EN_AZ) { herkese(c, t, "§eOyuncu yetersiz."); gec(c, t, "bekle"); }
        else if (t.kalan === 0) gec(c, t, "oyun");
        else herkese(c, t, "§e" + t.kalan);
    },
    oyun: function (c, t)
    {
        if (t.oyuncular.length <= 1 || t.kalan === 0) gec(c, t, "bitis");
        else herkese(c, t, "§7Kalan §f" + t.oyuncular.length + " §7oyuncu, §f" + t.kalan + " sn");
    },
    bitis: function (c, t)
    {
        if (t.kalan === 0) { t.oyuncular = []; gec(c, t, "bekle"); }
    }
};

function gec(c, t, yeni)
{
    t.asama = yeni;
    t.kalan = SURE[yeni] || 0;

    if (yeni === "oyun")
    {
        t.oyuncular.forEach(function (ad)
        {
            var p = c.getServer().getPlayer(ad);

            p.setPosition(ARENA.x, ARENA.y, ARENA.z);
            p.setHp(p.getMaxHp());
            p.sendTitle("§cBaşla!");
        });
    }

    if (yeni === "bitis")
    {
        c.send(t.oyuncular.length === 1 ? "§6" + t.oyuncular[0] + " §ekazandı!" : "§7Tur berabere bitti.");
    }
}

function herkese(c, t, yazi)
{
    t.oyuncular.forEach(function (ad)
    {
        var p = c.getServer().getPlayer(ad);

        if (p) p.sendActionBar(yazi);
    });
}

// player_death tetikleyicisi
function olum(c)
{
    var p = c.getSubject(), t = tur();

    if (!p || t.asama !== "oyun") return;

    var i = t.oyuncular.indexOf(String(p.getName()));

    if (i !== -1) t.oyuncular.splice(i, 1);
}
```
