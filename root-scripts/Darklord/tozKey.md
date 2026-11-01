# Darklord.js — tozKey() (satır 2786)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function tozKey(prefix, name)
{
    return prefix + lower(String(name || "")).replace(/[^a-z0-9_]/g, "_");
}
```
