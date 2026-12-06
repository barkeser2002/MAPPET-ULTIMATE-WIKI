# npcherobrinewhitegoku.js — haltSquad() (satır 937)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function haltSquad(server, data) {
    for (var i = 0; i < data.units.length; i++) {
        var unit = data.units[i];
        var npc = unit ? server.getEntity(unit.id) : null;
        if (npc && npc.getHp() > 0) haltSoldier(npc);
    }
}
```
