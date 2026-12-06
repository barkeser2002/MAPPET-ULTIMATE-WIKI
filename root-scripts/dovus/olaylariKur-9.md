# dovus.js — olaylariKur() (satır 528)

[← dovus.js](index.md) · [← Master](../../wiki.md)

Parça 9/9 · [önceki](olaylariKur-8.md)

```javascript
    ev(384, function (S, c) {
        baslik(S, c, "§6§l" + S.E.ad.toUpperCase() + " KAZANDI", "§7" + S.T.ad + " bayıldı!", 10, 70, 25);
        ses(S, "item.totem.use", S.E.pos.x, S.E.pos.y, S.E.pos.z, 1.2, 1.0);
        ses(S, "entity.firework.large_blast", S.E.pos.x, S.E.pos.y, S.E.pos.z, 1.2, 1.0);
    });
    ev(TE, function (S, c) { actionbar(S, c, "§a§lDövüş sona erdi."); });
    return EV;
}
```
