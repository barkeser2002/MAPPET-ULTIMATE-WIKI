# thanosay.js — isAuth() (satır 131)

[← thanosay.js](index.md) · [← Master](../../wiki.md)

```javascript
function isAuth(cf, name)
{
    if (cf.auth.length === 0) return true;

    var n = norm(name);

    for (var i = 0; i < cf.auth.length; i++)
    {
        if (norm(cf.auth[i]) === n) return true;
    }

    return false;
}
```
