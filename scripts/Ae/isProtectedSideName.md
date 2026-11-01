# Ae.js — isProtectedSideName() (satır 392)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function isProtectedSideName(name, state)
{
    return name === OWNER || isAllyName(name, state);
}
```
