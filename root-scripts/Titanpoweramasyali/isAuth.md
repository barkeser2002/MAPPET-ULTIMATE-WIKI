# Titanpoweramasyali.js — isAuth() (satır 122)

[← Titanpoweramasyali.js](index.md) · [← Master](../../wiki.md)

```javascript
function isAuth(cf, name)
{
    var n = norm(name);

    for (var i = 0; i < cf.auth.length; i++)
    {
        if (norm(cf.auth[i]) === n) return true;
    }

    return false;
}
```
