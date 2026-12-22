# evren.js — isAdmin() (satır 369)

[← evren.js](index.md) · [← Master](../../wiki.md)

```javascript
function isAdmin(name)
{
    var n = lc(name);

    for (var i = 0; i < CFG.ADMINS.length; i++) if (lc(CFG.ADMINS[i]) === n) return true;

    return false;
}
```
