# eldrixkorku.js — sahne_fener() (satır 2060)

[← eldrixkorku.js](index.md) · [← Master](../../wiki.md)

```javascript
// --- Fener karanlığı: görüş alanı gittikçe daralan titrek bir daire
function sahne_fener(ui, i, n, tohum, metin)
{
    var p = Math.min(1, i / Math.max(1, n * 0.8));
    var r = Math.round(lerp(120, 34, p) + (rng(tohum + i * 31)() - 0.5) * 8);
    var siyah = argb(0xFA, 0x000000);

    var ust = ui.graphics();
    ust.rx(0).ry(0).rw(1).rh(0.5, -r);
    ust.rect(siyah);

    var alt = ui.graphics();
    alt.rx(0).ry(0.5, r).rw(1).rh(0.5, -r);
    alt.rect(siyah);

    var sol = ui.graphics();
    sol.rx(0).ry(0.5, -r).rw(0.5, -r).h(2 * r);
    sol.rect(siyah);

    var sag = ui.graphics();
    sag.rx(0.5, r).ry(0.5, -r).rw(0.5, -r).h(2 * r);
    sag.rect(siyah);

    // dairenin dışında kalan köşeler
    var k = ui.graphics();

    k.rx(0.5, -r).ry(0.5, -r).wh(2 * r, 2 * r);

    for (var y = 0; y < 2 * r; y += 4)
    {
        var dy = y + 2 - r;
        var hw = Math.sqrt(Math.max(0, r * r - dy * dy));
        var kose = Math.round(r - hw);

        if (kose > 0)
        {
            k.rect(0, y, kose, 4, siyah);
            k.rect(2 * r - kose, y, kose, 4, siyah);
        }
    }
}
```
