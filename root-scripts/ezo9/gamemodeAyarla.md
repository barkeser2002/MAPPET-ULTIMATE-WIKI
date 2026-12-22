# ezo9.js — gamemodeAyarla() (satır 93)

[← ezo9.js](index.md) · [← Master](../../wiki.md)

```javascript
function gamemodeAyarla(ctx, ent, modeId) {
    if (!ent) return;
    var isPl = false;
    try { isPl = Boolean(ent.isPlayer()); } catch (e0) {}
    if (!isPl) return;

    try {
        if (ent.setGameMode) {
            ent.setGameMode(modeId);
            return;
        }
    } catch (e1) {}

    try {
        var ad = String(ent.getName());
        if (ctx && ctx.getServer && ctx.getServer().executeCommand) {
            ctx.getServer().executeCommand("gamemode " + modeId + " " + ad);
        }
    } catch (e2) {}
}
```
