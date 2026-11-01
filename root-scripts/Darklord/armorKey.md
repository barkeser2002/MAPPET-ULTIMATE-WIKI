# Darklord.js — armorKey() (satır 2665)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function armorKey(prefix, name)
{
    return prefix + lower(String(name || "")).replace(/[^a-z0-9_]/g, "_");
}
```
