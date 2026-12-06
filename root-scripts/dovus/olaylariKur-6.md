# dovus.js — olaylariKur() (satır 528)

[← dovus.js](index.md) · [← Master](../../wiki.md)

Parça 6/9 · [önceki](olaylariKur-5.md) · [sonraki](olaylariKur-7.md)

```javascript
    // Kombo 4: havada dönerek tekme
    ev(234, function (S, c) {
        var m = merkez(S.T);
        darbe(S, m.x, m.y, m.z, 4, S.u.x, S.u.z);
        ses(S, "entity.generic.explode", m.x, m.y, m.z, 1.6, 0.8);
        ses(S, "entity.generic.explode", m.x, m.y, m.z, 1.2, 1.2);
        ses(S, "entity.firework.large_blast", m.x, m.y, m.z, 1.5, 0.7);
        ses(S, "entity.player.attack.knockback", m.x, m.y, m.z, 1.6, 0.6);
        ses(S, "entity.lightning.thunder", m.x, m.y, m.z, 1.0, 1.0);
        sarsintiVer(S, 10, 1.3); hasarUygula(S, S.T);
        actionbar(S, c, "§4§lCOMBO x4 — §c§lSPIN KICK");
    });
    ev(238, function (S, c) { ses(S, "item.elytra.flying", S.T.pos.x, S.T.pos.y + 1, S.T.pos.z, 1.0, 0.8); });
    ev(240, function (S, c) { var f = ayak(S.E); yereVurus(S, f.x, f.y, f.z, 1); ses(S, "block.anvil.land", f.x, f.y, f.z, 0.8, 0.8); });
```
