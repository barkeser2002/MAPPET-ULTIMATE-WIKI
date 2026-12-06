# dovus.js — olaylariKur() (satır 528)

[← dovus.js](index.md) · [← Master](../../wiki.md)

Parça 4/9 · [önceki](olaylariKur-3.md) · [sonraki](olaylariKur-5.md)

```javascript
    // Ezme -> Ezoic yuvarlanır
    ev(174, function (S, c) {
        var hedef = { x: S.O.x, y: S.E.pos.y, z: S.O.z };
        var px = S.O.x + S.u.x * (-3.4 * S.kB), pz = S.O.z + S.u.z * (-3.4 * S.kB);
        yereVurus(S, px, S.E.pos.y, pz, 3);
        ses(S, "entity.generic.explode", px, S.E.pos.y, pz, 1.4, 0.7);
        ses(S, "block.stone.break", px, S.E.pos.y, pz, 1.5, 0.5);
        ses(S, "block.anvil.land", px, S.E.pos.y, pz, 1.2, 0.5);
        sarsintiVer(S, 10, 0.9);
        actionbar(S, c, "§4§l☠ EZME HAMLESİ ☠");
    });
    ev(186, function (S, c) {
        mesajHerkes(S, c, S.E.ad, "Bitti mi sandın?", "gold");
        ses(S, "entity.bat.takeoff", S.E.pos.x, S.E.pos.y, S.E.pos.z, 1.2, 0.7);
        ses(S, "entity.wither.spawn", S.E.pos.x, S.E.pos.y, S.E.pos.z, 0.5, 1.8);
    });
    ev(190, function (S, c) {
        var f = ayak(S.E);
        yereVurus(S, f.x, f.y, f.z, 2);
        ses(S, "block.anvil.land", f.x, f.y, f.z, 1.2, 1.4);
        ses(S, "entity.firework.large_blast", f.x, f.y, f.z, 1.2, 0.8);
        sarsintiVer(S, 6, 0.6);
        actionbar(S, c, "§c§l🔥 " + S.E.ad.toUpperCase() + " AYAĞA KALKTI 🔥");
    });
    ev(200, function (S, c) { ses(S, "entity.player.attack.sweep", S.E.pos.x, S.E.pos.y + 1, S.E.pos.z, 1, 1.4); });
    // Kombo 1: karına yumruk
    ev(204, function (S, c) {
        var m = merkez(S.T);
        darbe(S, m.x, m.y, m.z, 2, S.u.x, S.u.z);
        ses(S, "entity.player.attack.strong", m.x, m.y, m.z, 1.4, 0.9);
        ses(S, "entity.player.hurt", m.x, m.y, m.z, 1, 0.6);
        ses(S, "entity.generic.explode", m.x, m.y, m.z, 0.6, 1.5);
        sarsintiVer(S, 5, 0.6); hasarUygula(S, S.T);
        actionbar(S, c, "§e§lCOMBO x1");
    });
```
