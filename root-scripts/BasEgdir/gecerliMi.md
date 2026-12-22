# BasEgdir.js — gecerliMi() (satır 142)

[← BasEgdir.js](index.md) · [← Master](../../wiki.md)

```javascript
function gecerliMi(p, e)
{
    try
    {
        if (e.isPlayer() && e.getName() === IZINLI_OYUNCU) { return false; }
    }
    catch (e1) {}

    try
    {
        if (!e.isPlayer() && !e.isMob()) { return false; }
    }
    catch (e2) {}

    return true;
}
```
