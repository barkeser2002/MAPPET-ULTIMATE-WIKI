# npcherobrinewhitegoku.js — syncSoldierHp() (satır 960)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function syncSoldierHp(npc, maximum) {
    var oldMax = Number(npc.getMaxHp());
    if (oldMax === maximum) return;
    var hp = Number(npc.getHp());
    var fraction = Math.min(1, hp / Math.max(1, oldMax));
    npc.setMaxHp(maximum);
    npc.setHp(Math.min(maximum, Math.max(0.5, fraction * maximum)));
}
```
