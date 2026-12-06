# codemanbilgisayar.js — cizEkSec() (satır 2316)

[← codemanbilgisayar.js](index.md) · [← Master](../../wiki.md)

Parça 2/2 · [önceki](cizEkSec.md)

```javascript
    var fy = y + h - 20;
    O.t((sayfa + 1) + "/" + (maxS + 1), x + 8, fy + 4, t.soluk, 0);
    O.btn(x + w - 40, fy, 16, 14, "ek_sayfa:-", "", t, { ikon: "move_left", kapali: sayfa <= 0 });
    O.btn(x + w - 22, fy, 16, 14, "ek_sayfa:+", "", t, { ikon: "move_right", kapali: sayfa >= maxS });
}
```
