# eldrixkorku.js — tamGrafik() (satır 1863)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// Tüm ekranı kaplayan grafik katmanı
function tamGrafik(ui)
{
    var g = ui.graphics();

    g.rx(0).ry(0).rw(1).rh(1);

    return g;
}
```
