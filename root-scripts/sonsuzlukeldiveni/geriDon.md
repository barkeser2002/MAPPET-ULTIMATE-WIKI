# sonsuzlukeldiveni.js — geriDon() (satır 1042)

[← sonsuzlukeldiveni.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  GER\u0130 GET\u0130RME
// ---------------------------------------------------------------------
function geriDon(c, h, kayit)
{
    var w = h.getWorld();

    try { h.setGameMode(kayit.gm0); } catch (err) { }

    try { h.setPosition(kayit.x, kayit.y, kayit.z); } catch (e2) { }

    efektVer(h, "resistance", 100, 4);

    var pos = h.getPosition();

    par(w, "endRod", pos.x, pos.y + 1, pos.z, 60, 0.5, 0.9, 0.5, 0.2);

    for (var i = 0; i < 40; i++) toz(w, pos.x + rnd(-0.5, 0.5), pos.y + rnd(0, 2), pos.z + rnd(-0.5, 0.5), TASLAR[i % 6].c);

    ses(w, "minecraft:entity.player.levelup", pos.x, pos.y, pos.z, 0.9, 1.1);

    try { h.sendTitleDurations(5, 60, 20); h.sendTitle(SS + "a" + SS + "lGER\u0130 D\u00d6ND\u00dcN"); h.sendSubtitle(SS + "7Toz tekrar bir araya geldi"); } catch (e3) { }
}
```
