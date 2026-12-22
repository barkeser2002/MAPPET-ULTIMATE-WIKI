# athenastore.js — urunBul() (satır 249)

[← athenastore.js](index.md) · [← Master](../../wiki.md)

```javascript
function urunBul(id)
{
    for (var i = 0; i < URUNLER.length; i++)
    {
        if (URUNLER[i].id === id) return URUNLER[i];
    }

    return null;
}
```
