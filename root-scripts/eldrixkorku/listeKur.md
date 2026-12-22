# eldrixkorku.js — listeKur() (satır 3024)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
function listeKur(ui, tab, sp, d, x, y, w, h)
{
    var o = sp.liste.o;
    var sec = o.indexOf(d[sp.liste.k]);

    if (sec < 0) sec = 0;

    var l = ui.stringList(o, sec).id("l_" + tab);

    l.background(0x88000000);
    yer(l, x, y, w, h);
}
```
