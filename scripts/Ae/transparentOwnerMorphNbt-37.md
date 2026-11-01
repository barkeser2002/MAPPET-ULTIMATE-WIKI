# Ae.js — transparentOwnerMorphNbt() (satır 808)

[← Ae.js](index.md) · [← Master](../../wiki.md)

Parça 37/38 · [önceki](transparentOwnerMorphNbt-36.md) · [sonraki](transparentOwnerMorphNbt-38.md)

```javascript
    protectOwner(c, owner, s);
    saveState(s);

    keepInside(owner, s);
    keepTargetTrapped(c, target, s, owner);
    stopSpectator(target, s);

    var players = c.getServer().getAllPlayers();
    for (var i = 0; i < listSize(players); i++)
    {
        var p = listGet(players, i);
        if (!p || !p.isPlayer || !p.isPlayer()) continue;
        if (!p.getName) continue;

        var pname = p.getName();
        if (pname === OWNER || pname === s.targetName) continue;

        if (isAllyName(pname, s))
        {
            enforceAllyInDomain(c, p, s, owner, target);
            continue;
        }

        if (isEnemyName(pname, s))
        {
            enforceEnemyInDomain(c, p, s, owner, target);
            continue;
        }

        if (isSpectator(p)) continue;
        if (p.getDimension && p.getDimension() !== s.dimension) continue;

        var pos = p.getPosition();
        if (horizontalDistance(pos, s) <= s.radius + 0.4 && Math.abs(pos.y - s.centerY) <= 8.0)
        {
            pushOut(p, s);
        }
    }

    if (s.tick <= OPENING_TICKS)
    {
        drawOpening(c.getWorld(), s);
    }

    drawDomain(c.getWorld(), s);
    saveState(s);
    c.scheduleScript("domainLoop", LOOP_TICKS);
}

function main(c)
{
    if (handleProtectionEvent(c)) return;
    if (handleTargetRestrictionEvent(c)) return;

    var player = getPlayer(c);
    if (!player) return;

    var raw = readMessage(c);
    if (trim(raw).length === 0) return;

    var key = commandKey(raw);
    var action = commandWord(raw);
    var args = commandArgs(raw);

    if (isOwner(player))
    {
        if (action === "bag")
        {
```
