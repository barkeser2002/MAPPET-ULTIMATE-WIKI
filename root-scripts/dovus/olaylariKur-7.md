# dovus.js — olaylariKur() (satır 528)

[← dovus.js](index.md) · [← Master](../../wiki.md)

Parça 7/9 · [önceki](olaylariKur-6.md) · [sonraki](olaylariKur-8.md)

```javascript
    // Hedef çakılır
    ev(246, function (S, c) {
        var f = ayak(S.T);
        yereVurus(S, f.x, f.y, f.z, 4);
        ses(S, "entity.generic.big_fall", f.x, f.y, f.z, 1.6, 0.6);
        ses(S, "entity.generic.explode", f.x, f.y, f.z, 1.6, 0.6);
        ses(S, "block.stone.break", f.x, f.y, f.z, 1.6, 0.5);
        ses(S, "entity.lightning.impact", f.x, f.y, f.z, 1.2, 0.6);
        sarsintiVer(S, 12, 1.4);
    });
    ev(262, function (S, c) { ses(S, "entity.wolf.hurt", S.T.pos.x, S.T.pos.y, S.T.pos.z, 1, 0.6); });
    ev(270, function (S, c) { mesajHerkes(S, c, S.T.ad, "Bu... bitmedi...", "red"); ses(S, "entity.wither.ambient", S.T.pos.x, S.T.pos.y, S.T.pos.z, 0.8, 0.5); });
    ev(280, function (S, c) { ses(S, "entity.wolf.hurt", S.T.pos.x, S.T.pos.y, S.T.pos.z, 1, 0.5); });
    ev(300, function (S, c) { mesajHerkes(S, c, S.E.ad, "Evet. Şimdi bitti.", "gold"); ses(S, "block.note.bell", S.E.pos.x, S.E.pos.y + 2, S.E.pos.z, 1, 0.5); });
    // Şarj
    ev(310, function (S, c) { actionbar(S, c, "§c§l⚡ SON DARBE HAZIRLANIYOR ⚡"); ses(S, "entity.enderdragon.growl", S.E.pos.x, S.E.pos.y, S.E.pos.z, 1.0, 0.6); });
    ev(330, function (S, c) {
        var e = S.E.pos;
        for (var h = 0; h < 40; h += 1) { fx(S.w, "endRod", e.x, e.y + h, e.z, 2, 0.15, 0, 0.15, 0); toz(S.w, e.x + rnd(-0.3, 0.3), e.y + h, e.z + rnd(-0.3, 0.3), 1.0, 1.0, 1.0, 1); }
        ses(S, "entity.lightning.thunder", e.x, e.y, e.z, 1.5, 0.8);
        ses(S, "entity.lightning.impact", e.x, e.y, e.z, 1.2, 0.7);
        sarsintiVer(S, 8, 0.8);
    });
```
