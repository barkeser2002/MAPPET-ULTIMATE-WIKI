# ezoickalkan.js — kalkan() (satır 27)

[← ezoickalkan.js](index.md) · [← Master](../../wiki.md)

```javascript
function kalkan(c) {
    var player = c.getPlayer() || c.getSubject();
    if (!player) return;

    var dmg = c.getValue("damage");
    if (dmg != null) {
        var subject = c.getSubject(); 
        var attacker = c.getObject(); 
        if (subject && subject.isPlayer() && subject.getStates().getNumber("kalkan_aktif") > 0) {
            c.cancel();
            if (attacker && attacker.isLivingBase()) {
                attacker.damage(dmg);
            }
        }
        return;
    }

    var states = player.getStates();
    if (states.getNumber("kalkan_aktif") > 0) {
        states.setNumber("kalkan_aktif", 0);
        player.send("§cKalkan deaktif edildi.");
    } else {
        states.setNumber("kalkan_aktif", 1);
        player.send("§bKalkan aktif edildi.");
        c.scheduleScript(1, kalkanLoop);
    }
}
```
