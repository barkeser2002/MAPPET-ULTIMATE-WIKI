# spatial_interference.js — tamGrafik() (satır 865)

[← spatial_interference.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  EKRAN PARAZİTİ (tam ekran UI kareleri)
//  Kısa serpiştirilmiş kareler halinde açılır, hemen kapanır. ESC her zaman çalışır.
//  Kapatma güvenceye alınmıştır; en kötü ihtimalle birkaç tick içinde ekran kapanır.
// ---------------------------------------------------
function tamGrafik(ui)
{
    var g = ui.graphics();

    g.rx(0).ry(0).rw(1).rh(1);

    return g;
}
```
