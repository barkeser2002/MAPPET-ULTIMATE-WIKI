# eldrixkorku.js — hedefListesi() (satır 2429)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function hedefListesi(c)
{
    var v = ["» Baktığım Kişi", "» Yakındakiler (" + YAKIN_MESAFE + "m)", "» Herkes"];
    var l = tumOyuncular(c);

    for (var i = 0; i < l.length; i++) v.push(String(l[i].getName()));

    return v;
}
```
