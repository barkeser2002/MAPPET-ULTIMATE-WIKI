# Ae.js — transparentOwnerMorphNbt() (satır 808)

[← Ae.js](index.md) · [← Master](../../wiki.md)

Parça 22/38 · [önceki](transparentOwnerMorphNbt-21.md) · [sonraki](transparentOwnerMorphNbt-23.md)

```javascript
    s.targetOriginalMorphNbt = morphNbtText(target);
    s.targetOriginalHadMorph = s.targetOriginalMorphNbt !== "";
    s.targetMorphLocked = false;
    s.targetMorphNbt = "";

    try
    {
        s.ownerHp = owner.getHp();
        s.ownerMaxHp = owner.getMaxHp();
    }
    catch (e) {}

    saveState(s);
    startBurst(c.getWorld(), s);
    protectOwner(c, owner, s);
    saveState(s);

    owner.send(BAR);
    owner.send(TAG + "\u00a7dSorgu acildi. \u00a77Hedef: \u00a7f" + s.targetName);
    owner.send("\u00a78» \u00a77Soru menusu icin \u00a7fCevap!\u00a77 yaz.");
    owner.send(BAR);
    target.send(BAR);
    target.send("\u00a75\u00a7lSORGULANIYORSUN");
    target.send("\u00a78» \u00a7d" + ownerName() + " \u00a77seni dis dunya bagindan kopardi.");
    target.send("\u00a78» \u00a77Soru geldiginde cevabini normal chat'e yaz.");
    target.send(BAR);

    c.scheduleScript("domainLoop", LOOP_TICKS);
}

function stopDomain(c, owner, reason)
{
    var s = loadState();
    if (!s.active)
    {
        if (owner && s.breaking) owner.send(TAG + "\u00a77Sorgu zaten kiriliyor.");
        else if (owner) owner.send(TAG + "\u00a77Aktif sorgu yok.");
        return;
    }

    s.active = false;
    s.breaking = true;
    s.breakTick = 0;
    saveState(s);

    try
    {
        endBurst(c.getWorld(), s);
    }
    catch (e1) {}

    var target = findPlayer(c, s.targetName);
    if (target) restoreTargetOriginalMorph(target, s);
    restoreSideListMorphs(c, s, "ally");
    restoreSideListMorphs(c, s, "enemy");
    s.targetMorphLocked = false;
    s.targetMorphNbt = "";
    s.allyNames = [];
    s.enemyNames = [];
    s.allyMorphs = {};
```
