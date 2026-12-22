# amasyalisakinelleme.js — freezeEntity() (satır 846)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](freezeEntity-2.md)

```javascript
// ---------------------------------------------------------------------
//  DONDUR / ÇÖZ
// ---------------------------------------------------------------------
function freezeEntity(c, owner, e, fx) {
    var pos = e.getPosition();
    var w = e.getWorld();

    setFrozenFlag(e, true);

    try {
        var st = e.getStates();

        if (st !== null && st !== undefined) {
            st.setString(K_BY, owner.getName());
        }
    } catch (ex0) {
    }

    // Binitten indir
    try {
        e.dismount();
    } catch (ex1) {
    }

    // Konum + kamera kilidi
    try {
        e.lockPosition(pos.x, pos.y, pos.z);

        if (CFG.LOCK_LOOK) {
            var rot = e.getRotations();
            e.lockRotation(rot.y, rot.x, rot.z);
        }
    } catch (ex) {
    }

    if (e.isPlayer()) {
        lockGameMode(e);

        try {
            e.setWalkSpeed(0);
            e.setFlySpeed(0);
        } catch (ex3) {
        }

        if (fx) {
            try {
                e.sendTitleDurations(3, 30, 10);
                e.sendTitle("§e§lFELÇ OLDUN");
                e.sendSubtitle("§7Sarı gözler seni dondurdu");
            } catch (ex4) {
            }
        }
    } else {
        // NPC ve moblar: yapay zekayı kapat (eski durumu sakla)
        try {
            var data = e.getEntityData();

            data.setBoolean("ye_ai", e.isAIEnabled());
            e.setTarget(null);
            e.setAIEnabled(false);
        } catch (ex5) {
        }
    }

    applyFreezePotions(e);
```
