# pirt2.js — fireProjectile() (satır 139)

[← pirt2.js](index.md) · [← Master](../../wiki.md)

```javascript
function fireProjectile(c) {
    var player = c.getSubject();
    if (player === null || !player.isPlayer()) {
        return;
    }

    var world = c.getWorld();
    var look = player.getLook();
    
    var eyeHeight = player.getEyeHeight();
    var startPos = player.getPosition().add(mappet.vector(0, eyeHeight - 0.2, 0));
    var projectilePos = startPos.add(look.multiply(1.0));

    // Dragon kükremesi ve wither fırlatma sesleri birleşimi
    world.playSound("minecraft:entity.enderdragon.growl", startPos.x, startPos.y, startPos.z, 1.5, 0.8);
    world.playSound("minecraft:entity.wither.shoot", startPos.x, startPos.y, startPos.z, 1.2, 0.6);

    c.setValue("projPos", projectilePos);
    c.setValue("projLook", look);
    c.setValue("projTick", 0);

    c.scheduleScript("runProjectile", 1);
}
```
