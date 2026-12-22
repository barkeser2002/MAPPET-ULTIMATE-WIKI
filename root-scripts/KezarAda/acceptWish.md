# KezarAda.js — acceptWish() (satır 196)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function acceptWish(c, owner, msg, state)
{
    var wish = trimText(msg);
    if (!wish) return;

    state.phase = "closing";
    state.tick = 0;
    state.wish = wish;
    state.runId = String(nowMs());
    saveState(state);

    send(owner, DEATH_TAG + "Sozlerin karanligin defterine kazindi. Bedel susar, dilek yurur.");
    playAtEntity(owner, "minecraft:block.portal.trigger", 0.75, 0.55);
    scheduleLoop(c, state.runId);
}
```
