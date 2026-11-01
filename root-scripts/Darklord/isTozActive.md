# Darklord.js — isTozActive() (satır 2791)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function isTozActive(name)
{
    try
    {
        var value = mappet.get(tozKey(TOZ_ACTIVE_PREFIX, name));
        return value === true || String(value) === "true";
    }
    catch (e) {}

    return false;
}
```
