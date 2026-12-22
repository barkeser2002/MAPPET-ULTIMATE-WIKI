# KezarAda.js — releaseTarget() (satır 573)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function releaseTarget(target)
{
    try { target.unlockPosition(); } catch (e1) {}
    try { target.unlockRotation(); } catch (e2) {}
}
```
