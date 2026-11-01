# Ae.js — transparentOwnerMorphNbt() (satır 808)

[← Ae.js](index.md) · [← Master](../../wiki.md)

Parça 4/38 · [önceki](transparentOwnerMorphNbt-3.md) · [sonraki](transparentOwnerMorphNbt-5.md)

```javascript
    if (!state.ownerVanished || Number(state.ownerVanishRunId) !== Number(runId)) return;

    var owner = findPlayer(c, OWNER);
    if (!owner)
    {
        scheduleOwnerVanishLoop(c, runId);
        return;
    }

    state.ownerVanishTick++;
    applyOwnerVanishState(c, owner, state, true, false);
    saveState(state);
    scheduleOwnerVanishLoop(c, runId);
}

function startOwnerVanish(c, owner)
{
    if (!isOwner(owner)) return;

    var state = loadState();
    if (state.ownerVanished)
    {
        stopOwnerVanish(c, owner);
        return;
    }

    state.ownerVanished = true;
    state.ownerVanishRunId = nowMillis();
    state.ownerVanishTick = 0;
    state.ownerVanishOriginalMorphNbt = morphNbtText(owner);
    state.ownerVanishOriginalHadMorph = state.ownerVanishOriginalMorphNbt !== "";
    state.ownerVanishGhostMorphNbt = transparentOwnerMorphNbt(owner, state.ownerVanishOriginalMorphNbt);

    saveState(state);
    bloodVanishFx(c.getWorld(), owner, false);
    applyOwnerVanishState(c, owner, state, true, true);
    saveState(state);
    scheduleOwnerVanishLoop(c, state.ownerVanishRunId);

    owner.send(TAG + "\u00a74Yok oldun. \u00a78Kan sisi seni sakliyor.");
}

function stopOwnerVanish(c, owner)
{
    if (!isOwner(owner)) return;

    var state = loadState();
    if (!state.ownerVanished)
    {
        owner.send(TAG + "\u00a77Zaten gorunursun.");
        return;
    }

    state.ownerVanished = false;
    state.ownerVanishRunId = 0;
    state.ownerVanishTick = 0;

    setOwnerInvisible(owner, false);
    restoreOwnerVanishMorph(owner, state);
    if (state.active) syncOwnerMorphAnchor(owner, state);
```
