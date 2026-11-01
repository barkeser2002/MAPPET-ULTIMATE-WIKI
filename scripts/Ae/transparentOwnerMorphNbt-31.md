# Ae.js — transparentOwnerMorphNbt() (satır 808)

[← Ae.js](index.md) · [← Master](../../wiki.md)

Parça 31/38 · [önceki](transparentOwnerMorphNbt-30.md) · [sonraki](transparentOwnerMorphNbt-32.md)

```javascript
    for (var i = 0; i < s.enemyNames.length; i++)
    {
        var enemy = findPlayer(c, s.enemyNames[i]);
        if (!enemy) continue;

        saveSideOriginalMorph(enemy, s, "enemy");
        applyTargetMorph(enemy, morphNbt);
        stopSpectator(enemy, s);
    }

    saveState(s);

    owner.send(TAG + "\u00a7d" + target.getName() + " \u00a77morph kilidine alindi. \u00a78(" + sourceLabel + ")");
    target.send(TAG + "\u00a75Degisim tamamlandi. \u00a77Bu sorguda kendi morphuna gecemezsin.");

    try
    {
        target.getWorld().playSound("minecraft:entity.evocation_illager.cast_spell", target.getPosition().x, target.getPosition().y + 1.0, target.getPosition().z, 1.0, 0.75);
    }
    catch (e) {}
}

function clearTargetMorphLock(c, owner)
{
    var s = loadState();
    if (!s.active)
    {
        owner.send(TAG + "\u00a7eAktif sorgu yok.");
        return;
    }

    var target = findPlayer(c, s.targetName);
    if (target)
    {
        restoreTargetOriginalMorph(target, s);
        target.send(TAG + "\u00a77Morph kilidi kaldirildi.");
    }

    restoreSideListMorphs(c, s, "enemy");
    s.targetMorphLocked = false;
    s.targetMorphNbt = "";
    saveState(s);

    owner.send(TAG + "\u00a77Morph kilidi kaldirildi.");
}

function morphHandler(c)
{
    var owner = getPlayer(c);
    if (!isOwner(owner)) return;

    var ctx = owner.getUIContext();
    if (!ctx || ctx.isClosed()) return;

    var last = ctx.getLast();
    if (last === "close" || last === "x")
    {
        owner.closeUI();
        return;
    }

    if (last === "apply")
    {
        var data = ctx.getData();
```
