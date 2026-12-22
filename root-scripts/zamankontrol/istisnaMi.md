# zamankontrol.js — istisnaMi() (satır 304)

[← zamankontrol.js](index.md) · [← Master](../../wiki.md)

```javascript
function istisnaMi(hedef, lst)
{
    var isim = lc(hedef.getName());

    for (var i = 0; i < lst.length; i++) if (lst[i] === isim) return true;

    return false;
}
```
