# sez.js — gameModeKoy() (satır 105)

[← sez.js](index.md) · [← Master](../../wiki.md)

```javascript
function gameModeKoy(c, p, gm) {
    try { if (typeof p.setGameMode === "function") { p.setGameMode(gm); return; } } catch (e) {}
    var ad = pName(p);
    if (ad) runCmd(c, "gamemode " + gm + " " + ad);
}
```
