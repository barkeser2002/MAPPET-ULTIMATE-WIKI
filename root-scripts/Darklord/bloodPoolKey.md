# Darklord.js — bloodPoolKey() (satır 1110)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function bloodPoolKey(prefix, name)
{
    return prefix + lower(String(name || "")).replace(/[^a-z0-9_]/g, "_");
}
```
