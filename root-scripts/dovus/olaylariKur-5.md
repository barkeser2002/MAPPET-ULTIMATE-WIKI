# dovus.js — olaylariKur() (satır 528)

[← dovus.js](index.md) · [← Master](../../wiki.md)

Parça 5/9 · [önceki](olaylariKur-4.md) · [sonraki](olaylariKur-6.md)

```javascript
    // Kombo 2: kroşe
    ev(212, function (S, c) {
        var m = { x: S.T.pos.x, y: S.T.pos.y + 1.7, z: S.T.pos.z };
        darbe(S, m.x, m.y, m.z, 2, S.u.x, S.u.z);
        ses(S, "entity.player.attack.crit", m.x, m.y, m.z, 1.4, 0.8);
        ses(S, "entity.player.hurt", m.x, m.y, m.z, 1, 0.5);
        ses(S, "entity.generic.explode", m.x, m.y, m.z, 0.6, 1.3);
        sarsintiVer(S, 6, 0.7); hasarUygula(S, S.T);
        actionbar(S, c, "§6§lCOMBO x2");
    });
    ev(216, function (S, c) { ses(S, "entity.wither.shoot", S.E.pos.x, S.E.pos.y + 1, S.E.pos.z, 0.8, 0.5); });
    // Kombo 3: uppercut
    ev(222, function (S, c) {
        var m = { x: S.T.pos.x, y: S.T.pos.y + 1.6, z: S.T.pos.z };
        darbe(S, m.x, m.y, m.z, 3, S.u.x, S.u.z);
        for (var h = 0; h < 6; h += 0.7) fx(S.w, "crit", m.x, m.y + h, m.z, 4, 0.3, 0, 0.3, 0.2);
        ses(S, "entity.generic.explode", m.x, m.y, m.z, 1.3, 1.0);
        ses(S, "entity.firework.blast", m.x, m.y, m.z, 1.4, 0.8);
        ses(S, "entity.player.attack.knockback", m.x, m.y, m.z, 1.5, 0.7);
        ses(S, "entity.lightning.impact", m.x, m.y, m.z, 0.6, 1.4);
        sarsintiVer(S, 8, 1.0); hasarUygula(S, S.T);
        actionbar(S, c, "§c§lCOMBO x3 — UPPERCUT");
    });
    ev(229, function (S, c) {
        var f = ayak(S.E);
        yereVurus(S, f.x, f.y, f.z, 2);
        ses(S, "entity.bat.takeoff", f.x, f.y, f.z, 1.2, 0.6);
        ses(S, "entity.enderdragon.flap", f.x, f.y + 1, f.z, 1.2, 1.2);
    });
    ev(231, function (S, c) { ses(S, "entity.player.attack.sweep", S.E.pos.x, S.E.pos.y, S.E.pos.z, 1.4, 0.6); });
```
