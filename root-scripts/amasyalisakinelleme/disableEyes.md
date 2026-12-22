# amasyalisakinelleme.js — disableEyes() (satır 424)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
function disableEyes(c, p, announce) {
    p.getStates().setNumber(K_ON, 0);
    releaseAll(c, p.getName(), true);

    if (CFG.EFFECTS && announce) {
        var pos = p.getPosition();

        sound(p.getWorld(), "minecraft:block.beacon.deactivate", pos.x, pos.y, pos.z, 1, 1.2);

        try {
            p.sendTitleDurations(5, 25, 10);
            p.sendTitle("§e§lSARI GÖZLER");
            p.sendSubtitle("§c§lKAPALI");
        } catch (ex) {
        }
    }

    logAction("OFF", p.getName());
}
```
