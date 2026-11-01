# Ae.js — uuidOf() (satır 731)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function uuidOf(entity)
{
    try
    {
        return String(entity.getUniqueId());
    }
    catch (e) {}

    return "";
}
```
