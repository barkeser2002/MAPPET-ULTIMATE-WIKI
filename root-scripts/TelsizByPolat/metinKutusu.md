# TelsizByPolat.js — metinKutusu() (satır 277)

[← TelsizByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
function metinKutusu(ui, id, x, y, w, maxUzunluk)
{
    var t = ui.textbox();

    t.id(id);
    t.maxLength(maxUzunluk);
    t.updateDelay(100);
    t.rx(0.5, x).ry(0.5, y).wh(w, 20);

    return t;
}
```
