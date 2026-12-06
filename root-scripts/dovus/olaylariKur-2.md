# dovus.js — olaylariKur() (satır 528)

[← dovus.js](index.md) · [← Master](../../wiki.md)

Parça 2/9 · [önceki](olaylariKur.md) · [sonraki](olaylariKur-3.md)

```javascript
    // İtme
    ev(62, function (S, c) {
        var m = merkez(S.T);
        darbe(S, m.x, m.y, m.z, 2, S.u.x, S.u.z);
        ses(S, "entity.player.attack.knockback", m.x, m.y, m.z, 1.2, 0.9);
        ses(S, "entity.generic.explode", m.x, m.y, m.z, 0.5, 1.6);
        yereVurus(S, S.E.pos.x, S.E.pos.y, S.E.pos.z, 1);
        sarsintiVer(S, 5, 0.6);
        actionbar(S, c, "§e§l⚡ KARŞI İTME");
    });
    ev(77, function (S, c) { ses(S, "entity.wolf.growl", S.T.pos.x, S.T.pos.y, S.T.pos.z, 0.9, 0.6); });
    ev(84, function (S, c) { mesajHerkes(S, c, S.E.ad, "Gel bakalım.", "gold"); ses(S, "block.note.bell", S.E.pos.x, S.E.pos.y + 2, S.E.pos.z, 0.8, 0.5); });
    ev(96, function (S, c) { mesajHerkes(S, c, S.T.ad, "Pişman olacaksın!", "red"); });
    ev(100, function (S, c) { ses(S, "entity.enderdragon.flap", S.T.pos.x, S.T.pos.y, S.T.pos.z, 1, 1.5); });
```
