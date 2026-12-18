# doom.js — hataYaz() (satır 403)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function hataYaz(yer, err)
{
    try { mappet.getLogger().error("doom." + yer + ": " + err); } catch (e) {}
}
```
