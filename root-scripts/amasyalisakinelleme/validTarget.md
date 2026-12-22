# amasyalisakinelleme.js — validTarget() (satır 772)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function validTarget(owner, e) {
    if (e === null || e === undefined || !e.isLivingBase() || e.isSame(owner)) {
        return false;
    }

    if (String(e.getEntityId()) === "minecraft:armor_stand") {
        return false;
    }

    if (e.isPlayer()) {
        if (!CFG.AFFECT_PLAYERS || isExempt(e.getName())) {
            return false;
        }

        if (CFG.OWNERS_IMMUNE && isOn(e)) {
            return false;
        }

        try {
            if (Number(e.getGameMode()) === 3) {
                return false; // izleyici modu
            }
        } catch (ex) {
        }
    } else if (e.isNPC()) {
        if (!CFG.AFFECT_NPCS) {
            return false;
        }
    } else if (!CFG.AFFECT_MOBS) {
        return false;
    }

    return true;
}
```
