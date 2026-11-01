# Darklord.js — setTozRun() (satır 2814)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function setTozRun(name, runId)
{
    try { mappet.set(tozKey(TOZ_RUN_PREFIX, name), Number(runId)); } catch (e) {}
}
```
