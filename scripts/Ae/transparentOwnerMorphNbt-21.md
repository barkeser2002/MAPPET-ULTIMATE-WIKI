# Ae.js — transparentOwnerMorphNbt() (satır 808)

[← Ae.js](index.md) · [← Master](../../wiki.md)

Parça 21/38 · [önceki](transparentOwnerMorphNbt-20.md) · [sonraki](transparentOwnerMorphNbt-22.md)

```javascript
        owner.send(TAG + "\u00a77Sorgu kiriliyor. Bir an bekle.");
        return;
    }

    var target = getRayEntity(owner, RAY_RANGE);
    if (!target || !target.isPlayer || !target.isPlayer())
    {
        owner.send(TAG + "\u00a7eBir oyuncuya bakip \u00a7fSorgula!\u00a7e yaz.");
        return;
    }

    if (target.isSame && target.isSame(owner))
    {
        owner.send(TAG + "\u00a7eKendinle sorgu acamazsin.");
        return;
    }

    if (isSpectator(target))
    {
        owner.send(TAG + "\u00a7eSpectator modundaki oyuncular sorguya alinamaz.");
        return;
    }

    var op = owner.getPosition();
    var tp = target.getPosition();

    var s = defaultState();
    s.ownerVanished = old.ownerVanished === true;
    s.ownerVanishRunId = old.ownerVanishRunId || 0;
    s.ownerVanishOriginalMorphNbt = old.ownerVanishOriginalMorphNbt || "";
    s.ownerVanishOriginalHadMorph = old.ownerVanishOriginalHadMorph === true;
    s.ownerVanishGhostMorphNbt = old.ownerVanishGhostMorphNbt || "";
    s.ownerVanishTick = old.ownerVanishTick || 0;

    s.active = true;
    s.runId = Date.now();
    s.owner = OWNER;
    s.targetName = target.getName();
    s.targetUuid = uuidOf(target);
    s.dimension = owner.getDimension();
    s.centerX = (op.x + tp.x) / 2.0;
    s.centerY = Math.min(op.y, tp.y);
    s.centerZ = (op.z + tp.z) / 2.0;
    s.radius = RADIUS;
    if (s.ownerVanished)
    {
        s.ownerMorphNbt = s.ownerVanishOriginalMorphNbt;
        s.ownerHadMorph = s.ownerVanishOriginalHadMorph;
    }
    else
    {
        s.ownerMorphNbt = morphNbtText(owner);
        s.ownerHadMorph = s.ownerMorphNbt !== "";
    }
```
