# ezo9.js — gamemodeAl() (satır 77)

[← ezo9.js](index.md) · [← Master](../../wiki.md)

```javascript
function gamemodeAl(ent) {
    try {
        if (!ent || !ent.isPlayer()) return null;
        if (ent.getGameMode) return Number(ent.getGameMode());
    } catch (e1) {}
    try {
        if (ent.getMinecraftEntity) {
            var mc = ent.getMinecraftEntity();
            if (mc && mc.interactionManager && mc.interactionManager.getGameType) {
                return Number(mc.interactionManager.getGameType().getID());
            }
        }
    } catch (e2) {}
    return 0;
}
```
