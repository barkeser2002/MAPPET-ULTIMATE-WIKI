# evren.js — logError() (satır 2453)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function logError(where, err)
{
    try { mappet.getLogger().error("EVREN [" + where + "]: " + err); }
    catch (e) { }
}
```
