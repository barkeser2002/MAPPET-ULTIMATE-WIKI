# Darklord.js — isBloodPoolActive() (satır 1115)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function isBloodPoolActive(name)
{
    var pool = getBloodPool(name);
    if (!pool || !pool.active) return false;
    if (pool.permanent || pool.restoring) return true;
    return Number(pool.expiresAt || 0) > nowMs() || Number(pool.holdUntil || 0) > nowMs();
}
```
