# Ae.js — transparentOwnerMorphNbt() (satır 808)

[← Ae.js](index.md) · [← Master](../../wiki.md)

Parça 9/38 · [önceki](transparentOwnerMorphNbt-8.md) · [sonraki](transparentOwnerMorphNbt-10.md)

```javascript
    else if (ownerMorphPermitActive(state)) syncOwnerMorphAnchor(owner, state);
    else restoreOwnerMorph(owner, state);

    try
    {
        var maxHp = owner.getMaxHp();
        if (maxHp && maxHp > 0)
        {
            state.ownerMaxHp = maxHp;
            state.ownerHp = maxHp;

            if (owner.getHp() < maxHp)
            {
                owner.setHp(maxHp);
            }
        }
    }
    catch (e4) {}

    applyOwnerResistance(owner);

    try { owner.extinguish(); } catch (e6) {}
}

function protectAlly(c, ally, state)
{
    if (!ally || !ally.getName || !state.active || !isAllyName(ally.getName(), state)) return;

    try { ally.unlockPosition(); } catch (e1) {}
    try { ally.unlockRotation(); } catch (e2) {}

    clearBadPotions(ally);
    enforceSideOriginalMorph(ally, state, "ally");

    try
    {
        var maxHp = ally.getMaxHp();
        if (maxHp && maxHp > 0 && ally.getHp() < maxHp)
        {
            ally.setHp(maxHp);
        }
    }
    catch (e4) {}

    applyOwnerResistance(ally);

    try { ally.extinguish(); } catch (e6) {}
}

function handleProtectionEvent(c)
{
    var state = loadState();
    if (!state.active) return false;

    var subject = getPlayer(c);
    if (!subject || !subject.getName || !isProtectedSideName(subject.getName(), state)) return false;

    var morphEvent = false;
    try { morphEvent = c.getValue("morph") != null; } catch (em) {}

    if (morphEvent)
    {
        if (isOwner(subject)) return handleOwnerMorphEvent(c, subject, state);

        safeCancel(c);
        protectAlly(c, subject, state);
        saveState(state);
        return true;
    }

    var damage = null;
```
