# zamantasi.js — isProtected() (satır 149)

[← zamantasi.js](index.md) · [← Master](../../wiki.md)

```javascript
function isProtected(id)
{
    var t = String(id).toLowerCase();

    for (var i = 0; i < PROTECTED.length; i++) if (t.indexOf(PROTECTED[i]) >= 0) return true;

    return false;
}
```
