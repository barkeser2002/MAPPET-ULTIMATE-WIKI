# asdasdasdad.js — karaEntityCikar() (satır 142)

[← asdasdasdad.js](index.md) · [← Master](../../wiki.md)

```javascript
function karaEntityCikar(c, h, dx, dz, yaw, uid) {
    try {
        var po = h.getPosition();
        var x = po.x + dx, y = po.y, z = po.z + dz;
        var tp = karaTagPlayer(h.getName());
        var tj = karaTagJob(uid);
        var nbt = "{Invisible:1b,NoGravity:1b,Invulnerable:1b,Silent:1b,NoBasePlate:1b," +
                  "Tags:[\"" + tp + "\",\"" + tj + "\"]," +
                  "Rotation:[" + (yaw || 0) + "f,0f]," +
                  "ArmorItems:[" +
                  "{id:\"minecraft:leather_boots\",Count:1b,tag:{display:{color:0}}}," +
                  "{id:\"minecraft:leather_leggings\",Count:1b,tag:{display:{color:0}}}," +
                  "{id:\"minecraft:leather_chestplate\",Count:1b,tag:{display:{color:0}}}," +
                  "{id:\"minecraft:skull\",Count:1b,Damage:1}" +   // wither iskelet kafası (siyah)
                  "]}";
        komut(c, "summon armor_stand " + x + " " + y + " " + z + " " + nbt);
        return true;
    } catch (e) { return false; }
}
```
