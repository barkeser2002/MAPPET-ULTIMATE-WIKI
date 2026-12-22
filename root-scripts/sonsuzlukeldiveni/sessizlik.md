# sonsuzlukeldiveni.js — sessizlik() (satır 965)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---- 4) SESS\u0130ZL\u0130K
function sessizlik(c, ps, seq)
{
    var ayarK = 0, i;

    for (i = 0; i < seq.kur.length; i++) ayarK++;

    var mobN = 0;

    for (i = 0; i < seq.mobs.length; i++) mobN++;

    var survivors = [];

    for (i = 0; i < ps.length; i++)
    {
        var tozdaMi = false;

        for (var j = 0; j < seq.kur.length; j++) if (seq.kur[j].n === ps[i].getName()) tozdaMi = true;

        if (!tozdaMi) survivors.push(ps[i]);
    }

    baslikHerkese(survivors, SS + "c" + SS + "lEVREN\u0130N YARISI YOK OLDU", SS + "7" + ayarK + " ki\u015fi ve " + mobN + " canl\u0131 toza kar\u0131\u015ft\u0131.", 10, 100, 40);
    sesHerkese(survivors, "minecraft:ambient.cave", 0.8, 0.5);

    for (i = 0; i < survivors.length; i++) { try { survivors[i].send(SS + "6\u2620 " + SS + "7Evrenin yar\u0131s\u0131 toza kar\u0131\u015ft\u0131. " + SS + "e" + ayarK + SS + "7 ki\u015fi ve " + SS + "e" + mobN + SS + "7 canl\u0131."); } catch (err) { } }
}
```
