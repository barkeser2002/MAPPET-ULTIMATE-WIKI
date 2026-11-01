# satranc.js — sahMatMi() (satır 201)

[← satranc.js](index.md) · [← Master](../../wiki.md)

```javascript
function sahMatMi(tahta, renk, enPasant)
{
    for (var i = 0; i < 64; i++)
    {
        if (tahta[i] === "" || tahta[i].charAt(0) !== renk) continue;
        if (gecerliHamleler(tahta, i, enPasant).length > 0) return false;
    }
    return true;
}
```
