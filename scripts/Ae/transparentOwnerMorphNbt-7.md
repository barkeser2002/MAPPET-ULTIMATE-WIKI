# Ae.js — transparentOwnerMorphNbt() (satır 808)

[← Ae.js](index.md) · [← Master](../../wiki.md)

Parça 7/38 · [önceki](transparentOwnerMorphNbt-6.md) · [sonraki](transparentOwnerMorphNbt-8.md)

```javascript
        if (!state.allyMorphs) state.allyMorphs = {};
        if (!state.allyHadMorphs) state.allyHadMorphs = {};
        return { morphs: state.allyMorphs, had: state.allyHadMorphs };
    }

    if (!state.enemyMorphs) state.enemyMorphs = {};
    if (!state.enemyHadMorphs) state.enemyHadMorphs = {};
    return { morphs: state.enemyMorphs, had: state.enemyHadMorphs };
}

function saveSideOriginalMorph(player, state, side)
{
    if (!player || !player.getName) return;

    var maps = sideMorphMaps(state, side);
    var name = player.getName();
    if (maps.morphs[name] !== undefined) return;

    var nbt = morphNbtText(player);
    maps.morphs[name] = nbt;
    maps.had[name] = nbt !== "";
}

function restoreSideOriginalMorph(player, state, side)
{
    if (!player || !player.getName) return;

    var maps = sideMorphMaps(state, side);
    var name = player.getName();
    if (maps.morphs[name] === undefined) return;

    try
    {
        if (maps.had[name] && maps.morphs[name] !== "")
        {
            applyTargetMorph(player, maps.morphs[name]);
        }
        else if (morphNbtText(player) !== "")
        {
            try { player.setMorph(null); } catch (e1) {}
        }
    }
    catch (e2) {}
}

function forgetSideOriginalMorph(name, state, side)
{
    var maps = sideMorphMaps(state, side);
    try { delete maps.morphs[name]; } catch (e1) { maps.morphs[name] = undefined; }
    try { delete maps.had[name]; } catch (e2) { maps.had[name] = undefined; }
}

function enforceSideOriginalMorph(player, state, side)
{
    if (!player || !player.getName) return;

    var maps = sideMorphMaps(state, side);
    var name = player.getName();
```
