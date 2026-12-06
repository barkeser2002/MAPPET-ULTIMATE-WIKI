# doom.js — kimlik() (satır 287)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function kimlik(e)
{
    try { return String(e.getUniqueId()); } catch (err) { return ""; }
}
```
