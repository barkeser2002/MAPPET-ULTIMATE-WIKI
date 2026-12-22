# RadrasyonPatlamasiPolat.js — muafMi() (satır 71)

[← RadrasyonPatlamasiPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function muafMi(ad)
{
    var k = String(ad).toLowerCase();

    for (var i = 0; i < MUAF.length; i++)
    {
        if (String(MUAF[i]).toLowerCase() === k) return true;
    }

    return false;
}
```
