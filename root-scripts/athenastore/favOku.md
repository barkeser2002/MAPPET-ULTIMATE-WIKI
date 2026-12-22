# athenastore.js — favOku() (satır 262)

[← athenastore.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  OYUNCU DURUMU: favoriler, sekme, seçim
// ---------------------------------------------------
function favOku(p)
{
    var f = jsonOku(p.getStates(), ST_FAV, []);

    return (f instanceof Array) ? f : [];
}
```
