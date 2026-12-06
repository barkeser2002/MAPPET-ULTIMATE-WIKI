# phaseherobrinewhitegoku.js — activate() (satır 101)

[← phaseherobrinewhitegoku.js](index.md) · [← Master](../../wiki.md)

```javascript
function activate(c, player) {
    if (Number(player.getGameMode()) !== 0) {
        player.send("§cPhase Mod sadece Survival'da açılabilir.");
        return;
    }

    var morph = mappet.createMorph(PHASE_MORPH_NBT);
    if (!morph || !player.setMorph(morph)) {
        player.send("§cPhase morphu uygulanamadı.");
        return;
    }

    var token = String(Java.type("java.util.UUID").randomUUID());
    var uuid = String(player.getUniqueId());

    player.getStates().setNumber(ACTIVE_STATE, 1);
    mappet.set(sessionKey(player), token);

    c.setValue("eternalPhaseToken", token);
    c.setValue("eternalPhasePlayer", String(player.getName()));
    c.setValue("eternalPhaseUUID", uuid);
    c.setValue("eternalPhaseSneaking", player.isSneaking());
    c.scheduleScript("phaseTick", 1);
}
```
