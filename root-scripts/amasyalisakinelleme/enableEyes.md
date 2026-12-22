# amasyalisakinelleme.js — enableEyes() (satır 402)

[← amasyalisakinelleme.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  AÇ / KAPAT
// ---------------------------------------------------------------------
function enableEyes(c, p) {
    p.getStates().setNumber(K_ON, 1);
    ensureLoop(c);

    if (CFG.EFFECTS) {
        var pos = p.getPosition();
        var w = p.getWorld();

        sound(w, "minecraft:block.beacon.activate", pos.x, pos.y, pos.z, 1, 1.6);
        dust(w, pos.x, pos.y + p.getEyeHeight(), pos.z);

        try {
            p.sendTitleDurations(5, 25, 10);
            p.sendTitle("§e§lSARI GÖZLER");
            p.sendSubtitle("§6§lAKTİF");
        } catch (ex) {
        }
    }

    logAction("ON", p.getName());
}
```
