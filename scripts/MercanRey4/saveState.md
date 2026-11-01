# MercanRey4.js — saveState() (satır 282)

[← MercanRey4.js](index.md) · [← Master](../../wiki.md)

```javascript
function saveState(caster, target, runId, ticks)
{
    mappet.set(STATE_KEY, {
        caster: String(caster.getUniqueId()),
        target: String(target.getUniqueId()),
        runId: Number(runId),
        ticks: Number(ticks)
    });
}
```
