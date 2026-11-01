# ezoic_radyasyon.js — sahte_klon() (satır 55)

[← ezoic_radyasyon.js](index.md) · [← Master](../../wiki.md)

```javascript
function sahte_klon(c) {
    var player = c.getSubject();
    if (!checkPermission(player)) return;
    
    var pos = player.getPosition();
    var world = c.getWorld();
    var look = player.getLook();
    var spawnX = pos.x + look.x * Config.CloneDistance;
    var spawnY = pos.y;
    var spawnZ = pos.z + look.z * Config.CloneDistance;
    
    var clone = world.spawnNpc("default", spawnX, spawnY, spawnZ);
    if (!clone) {
        player.send("§cKlon oluşturulamadı!");
        return;
    }
    
    var morph = mappet.createMorph('{Name:"blockbuster.alex",Skin:"' + player.getSkin() + '"}');
    clone.setMorph(morph);
    player.send("§7[Sistem] §aSahte klon ormanın derinliklerinde belirdi.");
    
    function cloneLoop(context) {
        try {
            if (clone.getHp() <= 0) return;
            var pPos = player.getPosition();
            var cPos = clone.getPosition();
            var dist = Math.sqrt(Math.pow(pPos.x-cPos.x,2) + Math.pow(pPos.y-cPos.y,2) + Math.pow(pPos.z-cPos.z,2));
            
            if (dist < Config.CloneVanishDistance) {
                world.spawnParticles("largesmoke", false, cPos.x, cPos.y+1, cPos.z, 50, 0.5, 1, 0.5, 0.05);
                clone.remove();
            } else {
                clone.observe(player);
                context.scheduleScript(2, cloneLoop);
            }
        } catch(e) {}
    }
    c.scheduleScript(2, cloneLoop);
}
```
