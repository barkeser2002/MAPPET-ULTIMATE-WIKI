# EBlackJack.js — _karistir() (satır 28)

[← EBlackJack.js](index.md) · [← Master](../../wiki.md)

```javascript
function _karistir(deste)
{
    for (var i = deste.length - 1; i > 0; i--)
    {
        var j = Math.floor(Math.random() * (i + 1));
        var t = deste[i]; deste[i] = deste[j]; deste[j] = t;
    }
    return deste;
}
```
