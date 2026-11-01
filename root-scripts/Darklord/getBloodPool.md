# Darklord.js — getBloodPool() (satır 1123)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function getBloodPool(name)
{
    try
    {
        var raw = String(mappet.get(bloodPoolKey(BLOOD_POOL_PREFIX, name)) || "");
        if (raw.length > 0) return JSON.parse(raw);
    }
    catch (e) {}

    return null;
}
```
