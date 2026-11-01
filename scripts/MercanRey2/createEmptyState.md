# MercanRey2.js — createEmptyState() (satır 589)

[← MercanRey2.js](index.md) · [← Master](../../wiki.md)

```javascript
function createEmptyState(caster, target)
{
    var targetPos = target.getPosition();
    var casterPos = caster.getPosition();
    var text = entityText(target);
    var lore = detectLore(text);
    var tags = [];

    mergeUnique(tags, lore.tags);
    addKeywordTags(text, tags);

    if (getGameMode(target) === 3) pushUnique(tags, "gm3");
    if (isFlying(target)) pushUnique(tags, "flight");

    return {
        caster: String(caster.getUniqueId()),
        target: String(target.getUniqueId()),
        runId: new Date().getTime(),
        ticks: 0,
        samples: 0,
        sprintSamples: 0,
        sneakSamples: 0,
        flyingSamples: 0,
        gm3Samples: 0,
        lowHpSamples: 0,
        maxSpeed: 0,
        hpRatio: target.getMaxHp() <= 0 ? 1 : target.getHp() / target.getMaxHp(),
        distanceToObserver: Math.sqrt(distanceSq(targetPos, casterPos)),
        loreId: lore.id,
        className: lore.className,
        group: lore.group,
        will: lore.will,
        playerData: lore.playerData,
        weakness: lore.weakness,
        basePlan: lore.plan,
        enemies: [].concat(lore.enemies),
        access: [].concat(lore.access),
        tags: tags,
        itemWarnings: detectItemRules(text),
        contacts: {}
    };
}
```
