# amasyalisakinelleme.js — enforce() (satır 1013)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
// Kilidi doğrula, efektleri tazele, GUI'yi kapat
function enforce(c, e) {
    applyFreezePotions(e);

    try {
        if (!e.isPositionLocked()) {
            var pos = e.getPosition();
            e.lockPosition(pos.x, pos.y, pos.z);
        }
    } catch (ex) {
    }

    try {
        if (CFG.LOCK_LOOK && !e.isRotationLocked()) {
            var rot = e.getRotations();
            e.lockRotation(rot.y, rot.x, rot.z);
        }
    } catch (ex1) {
    }

    if (e.isPlayer()) {
        try {
            e.dismount();
            e.setWalkSpeed(0);
            e.setFlySpeed(0);
        } catch (ex2) {
        }

        lockGameMode(e);

        if (CFG.CLOSE_UI) {
            try {
                var ctx = e.getUIContext();

                if (ctx !== null && ctx !== undefined && !ctx.isClosed()) {
                    e.closeUI();
                }
            } catch (ex3) {
            }
        }
    } else {
        try {
            e.setTarget(null);
        } catch (ex4) {
        }
    }
}
```
