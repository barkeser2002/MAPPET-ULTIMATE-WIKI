# athenarpmerkezi2.js — chip() (satır 1081)

[← athenarpmerkezi2.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------- arayuz parcalari
// Renkli etiket (rozet). w verilirse satir icinde sabit genislik alir.
function chip(b, text, rgb, w)
{
    var l = b.label(text).h(12).color(0xffffff).background(C(0xff, rgb)).labelAnchor(0.5, 0.5);

    if (w) l.w(w);

    return l;
}
```
