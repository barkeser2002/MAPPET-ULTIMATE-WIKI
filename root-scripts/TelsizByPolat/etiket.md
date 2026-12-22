# TelsizByPolat.js — etiket() (satır 65)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// Ekranda başkasına gösterilecek etiket: numara ya da "Gizli"
function etiket(c, isim)
{
    if (gizliMi(c, isim))
    {
        return "Gizli";
    }

    var n = numaraAl(c, isim);

    return n === "" ? "?" : n;
}
```
