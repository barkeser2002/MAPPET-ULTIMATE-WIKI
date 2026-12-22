# KezarAda.js — isOwner() (satır 854)

[← KezarAda.js](index.md) · [← Master](../../wiki.md)

```javascript
function isOwner(p)
{
    return p && normalizeCmd(getName(p)) === normalizeCmd(OWNER);
}
```
