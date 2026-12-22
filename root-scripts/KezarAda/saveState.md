# KezarAda.js — saveState() (satır 809)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function saveState(s)
{
    try { mappet.set(STATE_KEY, JSON.stringify(s)); } catch (e) {}
}
```
