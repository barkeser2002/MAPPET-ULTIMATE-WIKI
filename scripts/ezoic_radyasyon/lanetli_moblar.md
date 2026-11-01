# ezoic_radyasyon.js — lanetli_moblar() (satır 247)

[← ezoic_radyasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
function lanetli_moblar(c) {
    var player = c.getSubject();
    if (!checkPermission(player)) return;
    
    var ray = player.rayTrace(50);
    if (ray.isEntity() && ray.getEntity().isPlayer()) {
        var target = ray.getEntity();
        player.send("§aEtraftaki moblar " + target.getName() + " oyuncusuna kilitlendi!");
        var allMobs = c.getServer().getEntities("@e");
        var cursedMobs = [];
        var tPos = target.getPosition();
        for each (var m in allMobs) {
            if (m.isPlayer() || m.isItem()) continue;
            var name = m.getMinecraftEntity().getName().toLowerCase();
            if (name === "item" || name === "unknown") continue;
            var mPos = m.getPosition();
            var dist = Math.sqrt(Math.pow(mPos.x-tPos.x,2) + Math.pow(mPos.y-tPos.y,2) + Math.pow(mPos.z-tPos.z,2));
            if (dist <= Config.MobStareRadius) {
                cursedMobs.push(m);
            }
        }
        var ticks = 0;
        function stareLoop(context) {
            if (ticks > Config.MobStareDuration) return;
            ticks++;
            for each (var m in cursedMobs) {
                try {
                    m.observe(target);
                } catch(e) {}
            }
            context.scheduleScript(1, stareLoop);
        }
        c.scheduleScript(1, stareLoop);
    } else {
        player.send("§cBir oyuncuya bakmalısın!");
    }
}
```
