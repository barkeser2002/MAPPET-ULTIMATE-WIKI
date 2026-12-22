# knullarmy.js — groundY() (satır 198)

[← knullarmy.js](index.md) · [← Master](../../wiki.md)

```javascript
// (x,z) üzerinde ayakta durulabilecek en yakın zemin yüksekliği
function groundY(w, x, y, z)
{
    var by = Math.floor(y);

    for (var dy = 3; dy >= -8; dy--)
    {
        if (!solid(w, x, by + dy, z) && !solid(w, x, by + dy + 1, z) && solid(w, x, by + dy - 1, z)) return by + dy;
    }

    return null;
}
```
