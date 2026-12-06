# dovus.js — olaylariKur() (satır 528)

[← dovus.js](index.md) · [← Master](../../wiki.md)

Parça 1/9 · [sonraki](olaylariKur-2.md)

```javascript
function olaylariKur() {
    var EV = [];
    function ev(t, f) { EV.push({ t: t, f: f }); }

    ev(0, function (S, c) {
        baslik(S, c, "§c§l⚔ DÖVÜŞ ⚔", "§7" + S.E.ad + " §8vs §7" + S.T.ad, 8, 40, 12);
        ses(S, "entity.wither.ambient", S.O.x, S.O.y, S.O.z, 0.9, 0.6);
        ses(S, "ambient.cave", S.O.x, S.O.y, S.O.z, 1, 0.7);
    });
    ev(30, function (S, c) { mesajHerkes(S, c, S.T.ad, "Bugün seni yeneceğim, " + S.E.ad + "!", "red"); ses(S, "entity.wolf.growl", S.T.pos.x, S.T.pos.y, S.T.pos.z, 0.8, 0.8); });
    ev(48, function (S, c) { var f = yumruk(S.T, 0.9, 1.3); ses(S, "entity.player.attack.sweep", f.x, f.y, f.z, 1, 0.8); });
    ev(50, function (S, c) {
        var a = yumruk(S.T, 0.9, 1.3), b = yumruk(S.E, 0.2, 1.4);
        cizgi(S.w, "sweepAttack", a.x - S.T.fwd.x * 0.8, a.y, a.z - S.T.fwd.z * 0.8, a.x, a.y, a.z, 0.4);
        ses(S, "entity.player.attack.sweep", a.x, a.y, a.z, 1, 1.0);
    });
    // Yakalama
    ev(51, function (S, c) {
        var m = { x: (S.E.pos.x + S.T.pos.x) / 2, y: S.E.pos.y + 1.3, z: (S.E.pos.z + S.T.pos.z) / 2 };
        darbe(S, m.x, m.y, m.z, 1, S.u.x, S.u.z);
        ses(S, "item.shield.block", m.x, m.y, m.z, 1.2, 0.9);
        ses(S, "entity.player.attack.nodamage", m.x, m.y, m.z, 1, 0.8);
        sarsintiVer(S, 4, 0.5);
    });
    ev(60, function (S, c) { mesajHerkes(S, c, S.E.ad, "Bu kadar mı?", "gold"); });
```
