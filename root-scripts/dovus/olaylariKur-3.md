# dovus.js — olaylariKur() (satır 528)

[← dovus.js](index.md) · [← Master](../../wiki.md)

Parça 3/9 · [önceki](olaylariKur-2.md) · [sonraki](olaylariKur-4.md)

```javascript
    // Uçan tekme
    ev(108, function (S, c) {
        var f = ayak(S.T);
        yereVurus(S, f.x, f.y, f.z, 1);
        ses(S, "entity.player.attack.sweep", f.x, f.y + 1, f.z, 1.2, 0.7);
        ses(S, "entity.generic.small_fall", f.x, f.y, f.z, 1, 0.8);
    });
    ev(114, function (S, c) {
        var m = merkez(S.E);
        darbe(S, m.x, m.y, m.z, 3, S.u.x, S.u.z);
        ses(S, "entity.player.attack.knockback", m.x, m.y, m.z, 1.5, 0.8);
        ses(S, "entity.generic.explode", m.x, m.y, m.z, 1.0, 1.1);
        ses(S, "entity.player.attack.crit", m.x, m.y, m.z, 1.2, 0.7);
        ses(S, "entity.player.hurt", S.E.pos.x, S.E.pos.y, S.E.pos.z, 1, 0.8);
        sarsintiVer(S, 8, 1.0);
        hasarUygula(S, S.E);
        actionbar(S, c, "§c§l✦ DEVASA TEKME ✦");
    });
    ev(118, function (S, c) { var f = ayak(S.T); yereVurus(S, f.x, f.y, f.z, 1); ses(S, "entity.generic.small_fall", f.x, f.y, f.z, 1, 0.7); });
    ev(121, function (S, c) { ses(S, "item.elytra.flying", S.E.pos.x, S.E.pos.y + 1, S.E.pos.z, 0.8, 1.2); });
    ev(125, function (S, c) {
        var f = ayak(S.E);
        yereVurus(S, f.x, f.y, f.z, 2);
        ses(S, "entity.generic.big_fall", f.x, f.y, f.z, 1.3, 0.8);
        ses(S, "block.gravel.break", f.x, f.y, f.z, 1.2, 0.6);
        ses(S, "block.anvil.land", f.x, f.y, f.z, 0.8, 0.5);
        sarsintiVer(S, 8, 0.7);
    });
    ev(130, function (S, c) {
        mesajHerkes(S, c, S.T.ad, "Hepsi bu mu?", "red");
        ses(S, "entity.enderdragon.growl", S.T.pos.x, S.T.pos.y, S.T.pos.z, 0.7, 1.5);
    });
    ev(168, function (S, c) { ses(S, "entity.wither.ambient", S.T.pos.x, S.T.pos.y, S.T.pos.z, 1.0, 0.5); });
```
