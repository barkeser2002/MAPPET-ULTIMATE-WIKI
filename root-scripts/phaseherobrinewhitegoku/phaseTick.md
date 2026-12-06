# phaseherobrinewhitegoku.js — phaseTick() (satır 145)

[← phaseherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function phaseTick(c) {
    var uuid = String(c.getValue("eternalPhaseUUID"));
    var token = String(c.getValue("eternalPhaseToken"));
    var key = SESSION_PREFIX + uuid;
    if (String(mappet.get(key)) !== token) return;

    var player = c.getServer().getPlayer(String(c.getValue("eternalPhasePlayer")));
    if (!player || String(player.getUniqueId()) !== uuid) {
        mappet.set(key, "");
        return;
    }

    if (Number(player.getGameMode()) !== 0 || player.getHp() <= 0) {
        deactivate(player);
        return;
    }

    var sneaking = player.isSneaking();
    var pressed = sneaking && String(c.getValue("eternalPhaseSneaking")) !== "true";
    c.setValue("eternalPhaseSneaking", sneaking);

    if (pressed && !player.getUIContext() && !player.getMount()) {
        try {
            passThroughWall(player);
        } catch (error) {
            player.send("§cPhase geçişi durdu. " + error);
        }
    }

    c.scheduleScript("phaseTick", 1);
}
```
