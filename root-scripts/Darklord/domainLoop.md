# Darklord.js — domainLoop() (satır 2299)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function domainLoop(c, runId, tick)
{
    var domain = loadDomain(c);
    if (!domain || !domain.active) return;
    if (getDomainRun() !== Number(runId)) return;

    var world = c.getWorld();
    var changed = false;

    if (!domain.closing && isDomainOwnerDead(c, domain))
    {
        domain.closing = true;
        if (domain.restoreIndex === undefined || domain.restoreIndex === null)
        {
            domain.restoreIndex = domain.saved ? domain.saved.length - 1 : -1;
        }
        announceDomainOwnerDeath(c, domain);
        play(world, "minecraft:block.beacon.deactivate", domain.x, domain.y + 2.0, domain.z, 0.9, 0.5);
        play(world, "minecraft:block.portal.trigger", domain.x, domain.y + 2.0, domain.z, 0.8, 0.42);
        saveDomain(c, domain);
    }

    if (domain.closing)
    {
        changed = restoreDomainBatch(world, domain);
        if (!domain.active)
        {
            saveDomain(c, domain);
            return;
        }
    }
    else
    {
        changed = buildDomainBatch(world, domain);
        if (domain.built) protectDomainBatch(world, domain, tick);
        enforceDomainPlayers(c, domain, tick);
        spawnDomainFx(world, domain, tick);
    }

    if (changed || tick % 5 === 0) saveDomain(c, domain);

    c.scheduleScript(DOMAIN_LOOP_TICKS, function(ctx) {
        domainLoop(ctx, runId, tick + 1);
    });
}
```
