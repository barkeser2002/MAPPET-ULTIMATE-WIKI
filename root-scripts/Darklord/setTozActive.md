# Darklord.js — setTozActive() (satır 2803)

[← Darklord.js](index.md) · [← Master](../../wiki.md)

```javascript
function setTozActive(name, value)
{
    try { mappet.set(tozKey(TOZ_ACTIVE_PREFIX, name), Boolean(value)); } catch (e) {}
}
```
