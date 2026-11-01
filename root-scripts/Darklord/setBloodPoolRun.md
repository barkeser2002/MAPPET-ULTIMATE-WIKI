# Darklord.js — setBloodPoolRun() (satır 1140)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function setBloodPoolRun(name, runId)
{
    try { mappet.set(bloodPoolKey(BLOOD_POOL_RUN_PREFIX, name), Number(runId)); } catch (e) {}
}
```
