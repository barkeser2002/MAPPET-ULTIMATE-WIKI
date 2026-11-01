# pirt3.js — main() (satır 49)

[← pirt3.js](index.md) · [← Master](../../wiki.md)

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
    c.setValue("shooterUUID", player.getUniqueId());

    // Şarj toplama ses efekti (Karanlık ve düşük frekans)
    world.playSound("minecraft:entity.wither.ambient", pos.x, pos.y + 1.0, pos.z, 1.0, 0.5);

    // Şarj aşamasını başlat
    c.scheduleScript("runOrbit", 1);
}
```
