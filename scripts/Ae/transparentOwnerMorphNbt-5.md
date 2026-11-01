# Ae.js — transparentOwnerMorphNbt() (satır 808)

[← Ae.js](index.md) · [← Master](../../wiki.md)

Parça 5/38 · [önceki](transparentOwnerMorphNbt-4.md) · [sonraki](transparentOwnerMorphNbt-6.md)

```javascript
    state.ownerVanishOriginalMorphNbt = "";
    state.ownerVanishOriginalHadMorph = false;
    state.ownerVanishGhostMorphNbt = "";
    saveState(state);

    restoreVanishPacketsToAll(c, owner);
    bloodVanishFx(c.getWorld(), owner, true);
    owner.send(TAG + "\u00a7cGeri geldin.");
}

function ownerMorphPermitActive(state)
{
    return state && state.ownerMorphPermitUntil && state.ownerMorphPermitUntil > nowMillis();
}

function openOwnerMorphPermit(c, owner)
{
    if (!isOwner(owner)) return false;

    var state = loadState();
    if (!state.active)
    {
        if (owner) owner.send(TAG + "\u00a7eMorph izni sorgu alani acikken kullanilir.");
        return false;
    }

    state.ownerMorphPermitUntil = nowMillis() + OWNER_MORPH_PERMIT_MS;
    saveState(state);

    if (owner)
    {
        owner.send(TAG + "\u00a7dMorph izni acildi. \u00a77" + Math.floor(OWNER_MORPH_PERMIT_MS / 1000) + " saniye icinde kendi morph tusunu kullan.");
    }

    return true;
}

function handleOwnerMorphEvent(c, owner, state)
{
    if (!owner || !state) return false;

    if (state.ownerVanished)
    {
        safeCancel(c);
        applyOwnerVanishState(c, owner, state, true, true);
        saveState(state);
        return true;
    }

    if (!state.active) return false;

    if (ownerMorphPermitActive(state))
    {
        syncOwnerMorphAnchor(owner, state);
        saveState(state);
        return true;
    }

    safeCancel(c);
    restoreOwnerMorph(owner, state);
    saveState(state);
    return true;
}

function createMorphFromText(text)
{
    text = trim(text);
    if (text.length === 0) return null;

    try
    {
```
