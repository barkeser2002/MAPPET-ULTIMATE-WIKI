# MercanRey5.js — saveState() (satır 132)

[← MercanRey5.js](index.md) · [← Master](../../wiki.md)

```javascript
function saveState(caster, runId, ticks, frozen)
{
    mappet.set(STATE_KEY, {
        caster: String(caster.getUniqueId()),
        runId: Number(runId),
        ticks: Number(ticks),
        frozen: frozen
    });
}
```
