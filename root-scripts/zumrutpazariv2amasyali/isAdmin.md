# zumrutpazariv2amasyali.js — isAdmin() (satır 134)

[← zumrutpazariv2amasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function isAdmin(p)
{
    var n = String(p.getName()).toLowerCase();

    for (var i = 0; i < CFG.admins.length; i++)
    {
        if (String(CFG.admins[i]).toLowerCase() === n) return true;
    }

    return false;
}
```
