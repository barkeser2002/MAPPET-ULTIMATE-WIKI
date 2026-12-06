# dovus.js — olaylariKur() (satır 528)

[← dovus.js](index.md) · [← Master](../../wiki.md)

Parça 8/9 · [önceki](olaylariKur-7.md) · [sonraki](olaylariKur-9.md)

```javascript
    // K.O.
    ev(343, function (S, c) {
        var m = { x: S.T.pos.x, y: S.T.pos.y + 1.7, z: S.T.pos.z };
        darbe(S, m.x, m.y, m.z, 4, S.u.x, S.u.z);
        for (var r = 1; r <= 3; r++) halkaDik(S.w, "fireworksSpark", m.x, m.y, m.z, r * 1.4, 30 + r * 8, S.u.x, S.u.z);
        yereVurus(S, S.T.pos.x, S.T.pos.y, S.T.pos.z, 3);
        ses(S, "entity.generic.explode", m.x, m.y, m.z, 2.0, 0.6);
        ses(S, "entity.generic.explode", m.x, m.y, m.z, 1.6, 0.9);
        ses(S, "entity.lightning.thunder", m.x, m.y, m.z, 2.0, 0.7);
        ses(S, "entity.firework.large_blast", m.x, m.y, m.z, 1.6, 0.6);
        ses(S, "entity.player.attack.knockback", m.x, m.y, m.z, 1.8, 0.5);
        ses(S, "entity.enderdragon.growl", m.x, m.y, m.z, 1.0, 0.8);
        sarsintiVer(S, 14, 1.8); hasarUygula(S, S.T);
        baslik(S, c, "§4§lK.O.", "", 0, 22, 10);
    });
    ev(363, function (S, c) {
        var f = ayak(S.T);
        yereVurus(S, f.x, f.y, f.z, 4);
        ses(S, "entity.generic.big_fall", f.x, f.y, f.z, 1.8, 0.5);
        ses(S, "entity.generic.explode", f.x, f.y, f.z, 1.6, 0.7);
        ses(S, "block.anvil.land", f.x, f.y, f.z, 1.2, 0.4);
        ses(S, "block.stone.break", f.x, f.y, f.z, 1.6, 0.4);
        ses(S, "entity.player.hurt", f.x, f.y, f.z, 1, 0.5);
        sarsintiVer(S, 14, 1.4);
        iksir(S.T.p, "blindness", 100, 0);
        iksir(S.T.p, "slowness", CONFIG.bayilmaTick + 100, 6);
    });
    ev(372, function (S, c) { ses(S, "entity.player.levelup", S.E.pos.x, S.E.pos.y, S.E.pos.z, 0.8, 0.6); });
```
