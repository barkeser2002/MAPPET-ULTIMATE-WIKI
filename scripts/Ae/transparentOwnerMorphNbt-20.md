# Ae.js — transparentOwnerMorphNbt() (satır 808)

[← Ae.js](index.md) · [← Master](../../wiki.md)

Parça 20/38 · [önceki](transparentOwnerMorphNbt-19.md) · [sonraki](transparentOwnerMorphNbt-21.md)

```javascript
function enforceEnemyInDomain(c, enemy, state, owner, target)
{
    if (!enemy) return;

    saveSideOriginalMorph(enemy, state, "enemy");

    try
    {
        if (enemy.getDimension && enemy.getDimension() !== state.dimension)
        {
            forceIntoDomain(c, enemy, state, target || owner);
            placeOnSide(c, enemy, state, "enemy", owner, target);
        }
    }
    catch (e1) {}

    keepTargetTrapped(c, enemy, state, target || owner);
    stopSpectator(enemy, state);
}

function restoreSideListMorphs(c, state, side)
{
    var list = side === "ally" ? state.allyNames : state.enemyNames;
    if (!list) return;

    for (var i = 0; i < list.length; i++)
    {
        var name = list[i];
        var p = findPlayer(c, name);
        if (p) restoreSideOriginalMorph(p, state, side);
        forgetSideOriginalMorph(name, state, side);
    }
}

function pushOut(entity, state)
{
    var pos = entity.getPosition();
    var d = horizontalDistance(pos, state);
    if (d >= state.radius + 1.2) return;

    var dx = pos.x - state.centerX;
    var dz = pos.z - state.centerZ;
    if (d < 0.01)
    {
        dx = 1.0;
        dz = 0.0;
        d = 1.0;
    }

    var x = state.centerX + (dx / d) * (state.radius + 2.4);
    var z = state.centerZ + (dz / d) * (state.radius + 2.4);
    entity.setPosition(x, pos.y, z);

    try
    {
        entity.send(TAG + "\u00a77Alan seni reddetti.");
    }
    catch (e) {}
}

function startDomain(c, owner)
{
    var old = loadState();
    if (old.active)
    {
        owner.send(TAG + "\u00a7eSorgu zaten acik. Bitirmek icin \u00a7fKiril!\u00a7e yaz.");
        return;
    }
    if (old.breaking)
    {
```
