# bariskeser_skills.js — cast_freeze() (satır 836)

[← bariskeser_skills.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](cast_freeze.md)

```javascript
            for (var j = 0; j < frozen.length; j++) { try { frozen[j].unlockPosition(); frozen[j].unlockRotation(); } catch (er) {} }
            ww.playSound("minecraft:block.glass.break", pos.x, pos.y, pos.z, 2, 1.2);
            return;
        }
        ctx.scheduleScript(1, loop);
    }
    c.scheduleScript(1, loop);
}
```
