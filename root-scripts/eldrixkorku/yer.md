# eldrixkorku.js — yer() (satır 2931)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  GUI YARDIMCILARI
//  Konumlar panelin sol-üst köşesine göredir; panel ekranın ortasındadır.
// ---------------------------------------------------
function yer(comp, x, y, w, h)
{
    comp.rx(0.5, Math.round(x - W / 2)).ry(0.5, Math.round(y - H / 2)).wh(Math.round(w), Math.round(h));

    return comp;
}
```
