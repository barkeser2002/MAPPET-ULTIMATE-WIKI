# RadrasyonPatlamasiPolat.js — muafSecici() (satır 84)

[← RadrasyonPatlamasiPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Seçiciye eklenecek "muaf olanları hariç tut" parçası: ,name=!OyuncuAdi
function muafSecici()
{
    var s = "";

    for (var i = 0; i < MUAF.length; i++)
    {
        s += ",name=!" + MUAF[i];
    }

    return s;
}
```
