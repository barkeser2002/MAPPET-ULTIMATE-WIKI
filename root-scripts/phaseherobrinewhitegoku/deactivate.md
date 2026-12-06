# phaseherobrinewhitegoku.js — deactivate() (satır 126)

[← phaseherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function deactivate(player) {
    var states = player.getStates();
    if (!states.has(ACTIVE_STATE)) return;

    var morph = mappet.createMorph(NORMAL_MORPH_NBT);
    if (!morph || !player.setMorph(morph)) {
        player.send("§cNormal morph uygulanamadı.");
        return;
    }

    mappet.set(sessionKey(player), "");
    states.reset(ACTIVE_STATE);
}
```
