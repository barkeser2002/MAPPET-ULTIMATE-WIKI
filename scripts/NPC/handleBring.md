# NPC.js — handleBring() (satır 627)

[← NPC.js](index.md) · [← Master](../../wiki.md)

```javascript
function handleBring(ctx, soldiers)
{
    var targetName = mappet.get("nano_bring_target");
    var bringUUID = mappet.get("nano_bring_soldier");

    var soldier = null;
    if (bringUUID) {
        for (var i = 0; i < soldiers.size(); i++) {
            if (soldiers.get(i) && soldiers.get(i).getUniqueId() === bringUUID) {
                soldier = soldiers.get(i); break;
            }
        }
    }
    
    if (!soldier) {
        mappet.set("nano_bring_active", false);
        return;
    }

    var targetPlayer = ctx.getServer().getPlayer(targetName);
    if (!targetPlayer) {
        soldier.clearEntityPatrols();
        mappet.set("nano_bring_active", false);
        return;
    }

    var sp = soldier.getPosition();
    var tp = targetPlayer.getPosition();
    var mem = getMem(soldier.getUniqueId());
    
    var dx = tp.x - sp.x; var dz = tp.z - sp.z;
    if (Math.sqrt(dx*dx + dz*dz) < BRING_ARRIVE)
    {
        soldier.clearEntityPatrols();
        soldier.setMotion(0,0,0);
        
        ctx.executeCommand("mp dialogue open " + targetName + " nano");
        
        mappet.set("nano_bring_active", false);
        mappet.set("nano_bring_soldier", null);
        mem.tx = 0; mem.tz = 0;
    } else {
        if (Math.sqrt(Math.pow(tp.x - mem.tx, 2) + Math.pow(tp.z - mem.tz, 2)) > 3.0) {
            soldier.clearEntityPatrols();
            soldier.addEntityPatrol(tp.x, tp.y, tp.z, 1.2, false, "");
            mem.tx = tp.x;
            mem.tz = tp.z;
        }
    }
}
```
