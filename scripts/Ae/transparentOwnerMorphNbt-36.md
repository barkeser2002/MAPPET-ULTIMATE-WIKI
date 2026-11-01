# Ae.js — transparentOwnerMorphNbt() (satır 808)

[← Ae.js](index.md) · [← Master](../../wiki.md)

Parça 36/38 · [önceki](transparentOwnerMorphNbt-35.md) · [sonraki](transparentOwnerMorphNbt-37.md)

```javascript
function morphPermit(c) { openOwnerMorphPermit(c, getPlayer(c)); }
function allowMorph(c) { openOwnerMorphPermit(c, getPlayer(c)); }
function morphKey(c) { openOwnerMorphPermit(c, getPlayer(c)); }

function breakLoop(c)
{
    var s = loadState();
    if (!s.breaking) return;

    s.breakTick++;

    try
    {
        drawBreaking(c.getWorld(), s);
    }
    catch (e) {}

    if (s.breakTick >= BREAK_TICKS)
    {
        try
        {
            spawnFx(c.getWorld(), "smoke", s.centerX, s.centerY + 1.4, s.centerZ, 70, s.radius * 0.14, 0.6, s.radius * 0.14, 0.04);
            play(c.getWorld(), "minecraft:block.fire.extinguish", s.centerX, s.centerY + 1.0, s.centerZ, 1.2, 0.55);
        }
        catch (e2) {}

        s.breaking = false;
        s.breakTick = 0;
        saveState(s);
        return;
    }

    saveState(s);
    c.scheduleScript("breakLoop", 1);
}

function domainLoop(c)
{
    var s = loadState();
    if (!s.active) return;

    var owner = findPlayer(c, OWNER);
    var target = findPlayer(c, s.targetName);

    if (!owner || !target)
    {
        s.active = false;
        saveState(s);
        return;
    }

    var ownerDim = owner.getDimension();
    var targetDim = target.getDimension();

    if (ownerDim !== s.dimension && targetDim === s.dimension)
    {
        forceIntoDomain(c, owner, s, target);
    }
    else if (targetDim !== s.dimension && ownerDim === s.dimension)
    {
        forceIntoDomain(c, target, s, owner);
    }
    else if (ownerDim !== s.dimension && targetDim !== s.dimension)
    {
        s.dimension = ownerDim;
        forceIntoDomain(c, target, s, owner);
    }

    s.tick++;
```
