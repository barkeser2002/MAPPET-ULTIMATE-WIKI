# alan2.js — main() (satır 38)

[← alan2.js](index.md) · [← Master](../../wiki.md)

```javascript
function main(c) {
    var subject = c.getSubject();
    if (subject === null || !subject.isPlayer()) {
        return;
    }

    var player = subject;
    var world = c.getWorld();
    var pos = player.getPosition();

    // Durum değerlerini sıfırla
    c.setValue("tick", 0);
    c.setValue("centerX", pos.x);
    c.setValue("centerY", pos.y);
    c.setValue("centerZ", pos.z);
    c.setValue("casterUUID", player.getUniqueId());

    // Alan açılma başlangıç sesi (Derinden gelen karanlık uğultu)
    world.playSound("minecraft:entity.wither.ambient", pos.x, pos.y + 1.0, pos.z, 1.2, 0.45);
    world.playSound("minecraft:block.portal.travel", pos.x, pos.y + 1.0, pos.z, 1.0, 0.55);

    // Çemberin büyüme (şarj) aşamasını başlat
    c.scheduleScript("runChargeField", 1);
}
```
