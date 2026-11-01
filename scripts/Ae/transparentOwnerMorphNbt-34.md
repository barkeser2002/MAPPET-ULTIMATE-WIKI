# Ae.js — transparentOwnerMorphNbt() (satır 808)

[← Ae.js](index.md) · [← Master](../../wiki.md)

Parça 34/38 · [önceki](transparentOwnerMorphNbt-33.md) · [sonraki](transparentOwnerMorphNbt-35.md)

```javascript
        s.enemyNames = removeName(s.enemyNames, playerName);
        saveSideOriginalMorph(p, s, "ally");
        s.allyNames = addName(s.allyNames, playerName);
        saveState(s);

        placeOnSide(c, p, s, "ally", owner, target);
        protectAlly(c, p, s);

        owner.send(TAG + "\u00a7d" + playerName + " \u00a77senin tarafina cekildi.");
        p.send(TAG + "\u00a7d" + ownerName() + " \u00a77tarafina cekildin. Hasar ve morph baskisi islemez.");
    }
    else
    {
        if (isAllyName(playerName, s))
        {
            restoreSideOriginalMorph(p, s, "ally");
            forgetSideOriginalMorph(playerName, s, "ally");
        }

        s.allyNames = removeName(s.allyNames, playerName);
        saveSideOriginalMorph(p, s, "enemy");
        s.enemyNames = addName(s.enemyNames, playerName);
        saveState(s);

        placeOnSide(c, p, s, "enemy", owner, target);
        stopSpectator(p, s);
        enforceTargetMorphLock(p, s);

        owner.send(TAG + "\u00a7c" + playerName + " \u00a77karsi tarafa cekildi.");
        p.send(TAG + "\u00a7cSorgunun karsi tarafina cekildin. \u00a77Hedef kurallari sana da isler.");
    }

    try
    {
        spawnFx(c.getWorld(), "portal", p.getPosition().x, p.getPosition().y + 1.0, p.getPosition().z, 60, 0.25, 0.55, 0.25, 0.08);
        spawnFx(c.getWorld(), "spellWitch", p.getPosition().x, p.getPosition().y + 1.2, p.getPosition().z, 30, 0.18, 0.35, 0.18, 0.05);
        play(c.getWorld(), "minecraft:entity.endermen.teleport", p.getPosition().x, p.getPosition().y + 1.0, p.getPosition().z, 1.3, side === "ally" ? 0.72 : 0.48);
```
