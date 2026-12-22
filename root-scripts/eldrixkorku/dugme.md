# eldrixkorku.js — dugme() (satır 2951)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function dugme(ui, id, metin, x, y, w, h, arka)
{
    var b = ui.button(metin).id(id);

    yer(b, x, y, w, h);
    b.background(arka);

    return b;
}
```
