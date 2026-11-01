# ezoic_radyasyon.js — startHoming() (satır 212)

[← ezoic_radyasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
function startHoming(c, obj, target) {
    var ticks = 0;
    function homingLoop(context) {
        if (ticks > 100) {
            try {
                var data = obj.getFullData();
                data.setByte("NoGravity", 0);
                obj.setFullData(data);
                obj.getStates().setNumber("LanetliObje", 0);
            } catch(e) {}
            return;
        }
        ticks++;
        try {
            var oPos = obj.getPosition();
            var tPos = target.getPosition();
            var dx = tPos.x - oPos.x;
            var dy = (tPos.y + target.getEyeHeight()/2) - oPos.y;
            var dz = tPos.z - oPos.z;
            var dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
            if (dist < 1.5) {
                target.damage(Config.CursedObjectDamage);
                c.getWorld().spawnParticles("explosion", false, oPos.x, oPos.y, oPos.z, 5, 0.5, 0.5, 0.5, 0.1);
                obj.remove();
                return;
            }
            var speed = 0.8;
            obj.setMotion((dx/dist)*speed, (dy/dist)*speed, (dz/dist)*speed);
            c.getWorld().spawnParticles("witchMagic", false, oPos.x, oPos.y, oPos.z, 2, 0.1, 0.1, 0.1, 0);
            context.scheduleScript(1, homingLoop);
        } catch(e) {}
    }
    c.scheduleScript(1, homingLoop);
}
```
