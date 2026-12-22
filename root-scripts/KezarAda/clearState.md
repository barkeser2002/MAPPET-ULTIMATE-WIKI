# KezarAda.js — clearState() (satır 814)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function clearState()
{
    try { mappet.set(STATE_KEY, JSON.stringify({ active: false, phase: "idle" })); } catch (e) {}
}
```
