# TelekineziByPolat.js — cesitli() (satır 71)

[← TelekineziByPolat.js](index.md) · [← Master](../../wiki.md)

```javascript
// ---------------------------------------------------
//  ANIMASYONLU EFEKT YARDIMCILARI (hepsi sadece kirmizi tonlari)
// ---------------------------------------------------
// 10 farkli partikul turunun hepsi: her cagrida hedefin etrafinda birkac nokta
function cesitli(w, cx, cy, cz, adim)
{
    if (!CESITLI) return;

    for (var i = 1; i < TURLER.length; i++)
    {
        var a = adim * 0.35 + i * 0.6283;
        var y = cy - 0.9 + ((adim * 0.04 + i * 0.1) % 1) * 1.9;
        var h = TURLER[i] === 'portal' || TURLER[i] === 'enchantmenttable' ? 0.4 : 0.05;

        par(w, TURLER[i], cx + Math.cos(a) * 0.85, y, cz + Math.sin(a) * 0.85, TURLER[i] === 'portal' || TURLER[i] === 'enchantmenttable' ? 3 : 1, 0.1, h, 0.1, 0.02);
    }
}
```
