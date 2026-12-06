# doom.js — modAcik() (satır 488)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function modAcik(p)
{
    try { return Number(p.getStates().getNumber("doom_acik")) === 1; } catch (err) { return false; }
}
```
