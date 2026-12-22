# knullarmy.js — darkness() (satır 712)

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  KARANLIK ÇÖKMESİ
// ---------------------------------------------------------------------
function darkness(c, s, a)
{
    var name = s.getName();

    if (a.cdDark > 0) return "[cHazır değil: " + secs(a.cdDark) + " sn";

    a.cdDark = DARK_CD;

    var sp = s.getPosition();
    var list = players(c);
    var hit = 0;

    burst(s, 2.2, 40, C_RED);
    snd(s, "entity.wither.spawn", 0.5, 0.5, 30);
    snd(s, "entity.enderdragon.growl", 0.8, 0.5, 40);

    for (var i = 0; i < list.length; i++)
    {
        var e = list[i];
        var n = e.getName();

        if (n === name || a.allies[n]) continue;
        if (e.getDimension() !== s.getDimension()) continue;
        if (dist2(e.getPosition(), sp) > DARK_RANGE * DARK_RANGE) continue;

        c.executeCommand("effect " + n + " blindness 5 0 true");
        c.executeCommand("effect " + n + " slowness 5 1 true");
        c.executeCommand("effect " + n + " nausea 4 0 true");
        e.executeCommand('title @s actionbar {"text":"Işık söndü... karanlık geliyor.","color":"dark_red","bold":true}');
        hit++;
    }

    // ordu güçlenir
    c.executeCommand("effect @e[tag=kown_" + name + "] strength 12 1 true");
    c.executeCommand("effect @e[tag=kown_" + name + "] speed 12 1 true");

    return "[4Karanlık Çökmesi! (" + hit + " kişi körleşti, ordu güçlendi)";
}
```
