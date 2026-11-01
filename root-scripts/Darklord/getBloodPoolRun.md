# Darklord.js — getBloodPoolRun() (satır 1145)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function getBloodPoolRun(name)
{
    try { return Number(mappet.get(bloodPoolKey(BLOOD_POOL_RUN_PREFIX, name)) || 0); } catch (e) {}
    return 0;
}
```
