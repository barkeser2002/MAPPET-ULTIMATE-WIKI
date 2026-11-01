# Ae.js — isSamePlayer() (satır 646)

[← Ae.js](index.md) · [← Master](../../wiki.md)

```javascript
function isSamePlayer(a, b)
{
    if (!a || !b) return false;

    try
    {
        if (a.isSame && a.isSame(b)) return true;
    }
    catch (e1) {}

    return uuidOf(a) !== "" && uuidOf(a) === uuidOf(b);
}
```
