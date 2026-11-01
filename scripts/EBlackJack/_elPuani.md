# EBlackJack.js — _elPuani() (satır 50)

[← EBlackJack.js](index.md) · [← Master](../../wiki.md)

```javascript
function _elPuani(el)
{
    var toplam = 0;
    var aslar = 0;
    for (var i = 0; i < el.length; i++)
    {
        var d = _kartDeger(el[i]);
        if (d === 11) aslar++;
        toplam += d;
    }
    while (toplam > 21 && aslar > 0) { toplam -= 10; aslar--; }
    return toplam;
}
```
