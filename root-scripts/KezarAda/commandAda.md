# KezarAda.js — commandAda() (satır 75)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function commandAda(c, owner, args)
{
    var state = loadState();
    if (state.active)
    {
        send(owner, "\u00a7eZaten devam eden bir adak var. \u00a77/adabitir veya /adaiptal kullan.");
        return;
    }

    var target = null;

    if (args && args.length > 0)
    {
        target = findPlayer(c, args[0]);
        if (!target)
        {
            send(owner, "\u00a7cOyuncu bulunamadi: \u00a7f" + args[0]);
            return;
        }
    }
    else
    {
        target = getLookTarget(owner, ADA_RANGE);
        if (!target)
        {
            send(owner, "\u00a7c10 blok icinde baktigin bir oyuncu yok. \u00a77/ada <oyuncu> de kullanabilirsin.");
            return;
        }
    }

    if (sameEntity(owner, target))
    {
        send(owner, "\u00a7cKendi ruhunu adak secemezsin.");
        return;
    }

    if (!sameDimension(owner, target) || distanceSqBetween(owner, target) > ADA_RANGE * ADA_RANGE)
    {
        send(owner, "\u00a7cHedef 10 blok icinde olmali.");
        return;
    }

    var pos = getPos(target);
    var runId = String(nowMs());

    state = {
        active: true,
        phase: "prepare",
        runId: runId,
        owner: getName(owner),
        target: getName(target),
        tick: 0,
        targetX: pos.x,
        targetY: pos.y + TARGET_LOCK_Y_OFFSET,
        targetZ: pos.z,
        startX: pos.x,
        startY: pos.y,
        startZ: pos.z,
        lastHp: 0,
        wish: ""
    };

    saveState(state);
    send(owner, "\u00a78Adak secildi: \u00a7f" + getName(target) + "\u00a78. \u00a77Ruh 10 saniye sessiz kalirsa cember acilacak.");
    playAtEntity(owner, "minecraft:block.enchantment_table.use", 0.55, 0.8);
    scheduleLoop(c, runId);
}
```
