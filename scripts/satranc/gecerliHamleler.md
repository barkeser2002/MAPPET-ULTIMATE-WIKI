# satranc.js — gecerliHamleler() (satır 184)

[← satranc.js](index.md) · [← Master](../../wiki.md)

```javascript
function gecerliHamleler(tahta, pos, enPasant)
{
    var tas = tahta[pos];
    var renk = tas.charAt(0);
    var hamleler = hamleListesi(tahta, pos, enPasant);
    var gecerli = [];
    for (var i = 0; i < hamleler.length; i++)
    {
        var hedef = hamleler[i];
        var kopya = tahta.slice(0);
        kopya[hedef] = kopya[pos];
        kopya[pos] = "";
        if (!sahTehdit(kopya, renk)) gecerli.push(hedef);
    }
    return gecerli;
}
```
