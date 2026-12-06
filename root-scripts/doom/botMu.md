# doom.js — botMu() (satır 1305)

[← doom.js](index.md) · [← Master](../../wiki.md)

```javascript
function botMu(r, e)
{
    var k = kimlik(e);

    for (var i = 0; i < r.botlar.length; i++) if (r.botlar[i].id === k) return true;

    return false;
}
```
