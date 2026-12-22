# eldrixkorku.js — acikKur() (satır 3139)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function acikKur(ui, tab, sp, d)
{
    var al = alanBul(sp);
    var t = ui.text(aciklama(tab, d)).id("acik");

    yer(t, al.ax, BY + sp.acik.y * SATIR + 4, al.aw, sp.acik.h);
    t.color(0xA9A0C8, false);
}
```
