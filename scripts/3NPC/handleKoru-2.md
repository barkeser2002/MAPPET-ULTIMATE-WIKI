# 3NPC.js — handleKoru() (satır 510)

[← 3NPC.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](handleKoru.md)

```javascript
            mappet.set("nano_koru_shield_active", true);
            ctx.scheduleScript(1, function(c2) {
                c2.executeCommand("mp script exec " + commander.getName() + " kalkdwadawan.js");
            });
        }
    }
}
```
