# Darklord.js — setBloodPool() (satır 1135)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function setBloodPool(name, pool)
{
    try { mappet.set(bloodPoolKey(BLOOD_POOL_PREFIX, name), JSON.stringify(pool || {})); } catch (e) {}
}
```
