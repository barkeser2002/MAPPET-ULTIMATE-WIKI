# amasyalisakinelleme.js — releaseEntity() (satır 943)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function releaseEntity(c, e, announce) {
    try {
        e.unlockPosition();
        e.unlockRotation();
    } catch (ex) {
    }

    removeFreezePotions(e);

    if (e.isPlayer()) {
        try {
            e.resetWalkSpeed();
            e.resetFlySpeed();
        } catch (ex2) {
        }

        try {
            var st = e.getStates();

            if (st.has(K_GM)) {
                e.setGameMode(Number(st.getNumber(K_GM)));
                st.reset(K_GM);
            }
        } catch (ex3) {
        }

        if (announce && CFG.EFFECTS) {
            try {
                e.sendActionBar("§aSerbest kaldın");
            } catch (ex4) {
            }
        }
    } else {
        try {
            var data = e.getEntityData();

            // Yapay zekayı sadece biz kapattıysak geri aç
            if (data.has("ye_ai") && data.getBoolean("ye_ai") === true) {
                e.setAIEnabled(true);
            }
            data.remove("ye_ai");
        } catch (ex5) {
        }
    }

    setFrozenFlag(e, false);

    if (CFG.EFFECTS && announce) {
        var pos = e.getPosition();
        burst(e.getWorld(), "cloud", pos.x, pos.y + 1, pos.z, 20, 0.3, 0.7, 0.3, 0.05);
    }
}
```
