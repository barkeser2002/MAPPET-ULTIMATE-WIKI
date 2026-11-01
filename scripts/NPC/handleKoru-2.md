# NPC.js — handleKoru() (satır 564)

[← NPC.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](handleKoru.md)

```javascript
        if (!shieldActive) {
            mappet.set("nano_koru_shield_active", true);
            ctx.scheduleScript(1, function(c2) {
                c2.executeCommand("mp script exec " + commander.getName() + " kalkan.js");
            });
        }
    }
}
```
