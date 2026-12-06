# npcherobrinewhitegoku.js — haltSoldier() (satır 945)

[← npcherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function haltSoldier(npc) {
    if (npc.isAIEnabled()) npc.setAIEnabled(false);
    if (npc.getTarget()) npc.setTarget(null);
    stopPath(npc);
    var motion = npc.getMotion();
    npc.setMotion(0, Number(motion.y), 0);
}
```
