# 3NPC.js — disableKoruIfActive() (satır 61)

[← 3NPC.js](index.md) · [← Master](../../wiki.md)

```javascript
function disableKoruIfActive(c, player) {
    var wasKoru = mappet.get("nano_koru_active");
    if (wasKoru) {
        var shieldActive = mappet.get("nano_koru_shield_active");
        if (shieldActive) {
            mappet.set("nano_koru_shield_active", false);
            c.scheduleScript(1, function(c2) {
                var cName = mappet.get("nano_koru_commander") || player.getName();
                c2.executeCommand("mp script exec " + cName + " kaladwwadkan.js");
            });
        }
        mappet.set("nano_koru_active", false);
    }
}
```
