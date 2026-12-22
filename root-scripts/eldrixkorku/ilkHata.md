# eldrixkorku.js — ilkHata() (satır 1814)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// Sonuç listesindeki ilk hata mesajını (kırmızı ile başlayan) döndürür, yoksa null
function ilkHata(sonuclar)
{
    for (var i = 0; i < sonuclar.length; i++)
    {
        if (sonuclar[i].indexOf(S + "c") === 0) return sonuclar[i];
    }

    return null;
}
```
