# KezarAda.js — commandFinish() (satır 165)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function commandFinish(c, owner)
{
    var state = loadState();
    if (!state.active)
    {
        send(owner, "\u00a7eAktif bir adak yok.");
        return;
    }

    if (state.phase !== "decision" && state.phase !== "ritual")
    {
        send(owner, "\u00a7eRituel henuz muhurlenmedi. Once 10 saniyelik sessizlik ve cember tamamlanmali.");
        return;
    }

    var targetName = state.target;
    var target = findPlayer(c, targetName);
    if (target) releaseTarget(target);

    runCommand(c, "/tempban " + targetName + " 60m Ruhun \u00d6l\u00fcm'e Kurban Edildi!");

    state.phase = "death_delay";
    state.tick = 0;
    state.runId = String(nowMs());
    saveState(state);

    send(owner, "\u00a78Adak sessizce muhurlendi. \u00a77Karanlik cevap verecek...");
    playAtState(c, state, "minecraft:entity.wither.spawn", 0.75, 0.55);
    scheduleLoop(c, state.runId);
}
```
