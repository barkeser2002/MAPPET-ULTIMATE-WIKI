# eldrixkorku.js — tabloBul() (satır 968)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function tabloBul(tablo, ad)
{
    for (var i = 0; i < tablo.length; i++)
    {
        if (tablo[i][0] === ad) return tablo[i];
    }

    return tablo[0];
}
```
