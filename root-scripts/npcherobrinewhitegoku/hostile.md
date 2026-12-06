# npcherobrinewhitegoku.js — hostile() (satır 477)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function hostile(entity, data, manual) {
    if (!entity || entity.isPlayer() || !entity.isLivingBase() || entity.getHp() <= 0) return false;

    if (entity.isNpc()) {
        var npcId = String(entity.getNpcId());
        return npcId !== CFG.sablon && npcId !== "codeman_asker" && (CFG.efsaneler.indexOf(npcId) >= 0 ||
            (manual && CFG.efsaneler.length === 0));
    }

    var nbt = entity.getFullData();
    var id = nbt ? String(nbt.getString("id")) : "";
    if (id.indexOf("minecraft:") === 0 && VANILLA_HOSTILES.indexOf(id.substring(10)) >= 0) {
        return true;
    }

    if (id && CFG.modDusmanlari.indexOf(id) >= 0) return true;

    var target = entity.getTarget();
    if (!target) return false;
    if (target.isPlayer()) return true;

    var targetId = String(target.getUniqueId());
    for (var i = 0; i < data.units.length; i++) {
        if (data.units[i] && data.units[i].id === targetId) return true;
    }
    return false;
}
```
