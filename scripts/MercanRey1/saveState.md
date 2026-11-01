# MercanRey1.js — saveState() (satır 675)

[← MercanRey1.js](index.md) · [← Master](../../wiki.md)

```javascript
function saveState(player, runId, ticks)
{
    mappet.set(STATE_KEY, {
        caster: String(player.getUniqueId()),
        runId: Number(runId),
        ticks: Number(ticks)
    });
}
```
