# Ae.js — transparentOwnerMorphNbt() (satır 808)

[← Ae.js](index.md) · [← Master](../../wiki.md)

Parça 6/38 · [önceki](transparentOwnerMorphNbt-5.md) · [sonraki](transparentOwnerMorphNbt-7.md)

```javascript
        return mappet.createMorph(text);
    }
    catch (e1) {}

    try
    {
        return mappet.createMorph(mappet.createCompound(text));
    }
    catch (e2) {}

    return null;
}

function applyTargetMorph(target, morphNbt)
{
    var morph = createMorphFromText(morphNbt);
    if (!morph) return false;

    try
    {
        target.setMorph(morph);
        return true;
    }
    catch (e) {}

    return false;
}

function restoreTargetOriginalMorph(target, state)
{
    if (!target || !state.targetMorphLocked) return;

    try
    {
        if (state.targetOriginalHadMorph && state.targetOriginalMorphNbt !== "")
        {
            applyTargetMorph(target, state.targetOriginalMorphNbt);
        }
        else
        {
            try { target.setMorph(null); } catch (e1) {}
        }
    }
    catch (e2) {}
}

function enforceTargetMorphLock(target, state)
{
    if (!target || !state.targetMorphLocked || state.targetMorphNbt === "") return;

    var current = morphNbtText(target);
    if (current !== state.targetMorphNbt)
    {
        applyTargetMorph(target, state.targetMorphNbt);
    }
}

function getGameMode(player)
{
    try
    {
        return Number(player.getGameMode());
    }
    catch (e) {}

    return -1;
}

function isSpectator(player)
{
    return getGameMode(player) === 3;
}

function stopSpectator(target, state)
{
    if (!target) return;

    if (isSpectator(target))
    {
        try { target.setGameMode(0); } catch (e1) {}
        try { target.send(TAG + "\u00a7cSpectator bu sorguda yasak."); } catch (e2) {}
    }
}

function sideMorphMaps(state, side)
{
    if (side === "ally")
    {
```
