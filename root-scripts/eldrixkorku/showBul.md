# eldrixkorku.js — showBul() (satır 2821)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function showBul(ad)
{
    for (var i = 0; i < SHOWLAR.length; i++)
    {
        if (SHOWLAR[i].ad === ad) return SHOWLAR[i];
    }

    return SHOWLAR[0];
}
```
