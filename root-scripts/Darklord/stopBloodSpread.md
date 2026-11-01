# Darklord.js — stopBloodSpread() (satır 1212)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function stopBloodSpread(p, announce)
{
    var pool = getBloodPool(p.getName());
    if (pool)
    {
        if (pool.saved && pool.saved.length > 0 && !pool.permanent)
        {
            pool.restoring = true;
            pool.spreadDone = true;
            pool.holdUntil = nowMs();
            pool.active = true;
        }
        else
        {
            pool.active = false;
        }
    }
    setBloodPool(p.getName(), pool || { active: false });

    if (announce) p.send(TAG + "\u00a78Kara kan geri cekildi.");
}
```
