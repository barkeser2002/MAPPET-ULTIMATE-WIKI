# eldrixkorku.js — sahne_kan() (satır 1928)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// --- Kanlı ekran: kalp atışı gibi nabız tutan kızıl karartı
function sahne_kan(ui, i, n, tohum, metin)
{
    var guc = (i % 2 === 0) ? 1 : 0.55;
    var a = Math.round(0xDD * guc);
    var kirmizi = 0x8B0000;

    tamGrafik(ui).rect(argb(Math.round(0x38 * guc), 0x700000));

    var ust = ui.graphics();
    ust.rx(0).ry(0).rw(1).h(110);
    ust.gradient(argb(a, kirmizi), argb(0, kirmizi));

    var alt = ui.graphics();
    alt.rx(0).ry(1, -110).rw(1).h(110);
    alt.gradient(argb(0, kirmizi), argb(a, kirmizi));

    var sol = ui.graphics();
    sol.rx(0).ry(0).w(110).rh(1);
    sol.gradient(argb(a, kirmizi), argb(0, kirmizi), true);

    var sag = ui.graphics();
    sag.rx(1, -110).ry(0).w(110).rh(1);
    sag.gradient(argb(0, kirmizi), argb(a, kirmizi), true);
}
```
