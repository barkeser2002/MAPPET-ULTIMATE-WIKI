# amasyalikoordinat.js — place() (satır 172)

[← amasyalikoordinat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------------------------
//  GUI ÇİZİM YARDIMCILARI
// ---------------------------------------------------------------------
function place(comp, x, y, w, h) {
    comp.rx(0.5, x).ry(0.5, y).wh(w, h).anchor(0.5);
    return comp;
}
```
