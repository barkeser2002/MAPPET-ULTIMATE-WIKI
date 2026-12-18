# doom.js — üst seviye kod

[← doom.js](index.md) · [← Master](../../wiki.md)

Parça 21/26 · [önceki](_ust-seviye-20.md) · [sonraki](_ust-seviye-22.md)

```javascript
    isin:     { right_arm: { R: [-92, 0, 10] }, left_arm: { R: [-92, 0, -10] }, body: { R: [-6, 0, 0] }, head: { R: [-2, 0, 0] },
                right_leg: { R: [18, 0, 8] }, left_leg: { R: [-24, 0, -8] }, anchor: { P: [0, -1, 0] } },
    geriTep:  { right_arm: { R: [-70, 0, -20] }, left_arm: { R: [-70, 0, 20] }, body: { R: [-18, 0, 0] }, head: { R: [-14, 0, 0] } },
    ultiYuk:  { right_arm: { R: [0, 0, -120] }, left_arm: { R: [0, 0, 120] }, head: { R: [-35, 0, 0] }, body: { R: [-6, 0, 0] },
                right_leg: { R: [8, 0, 10] }, left_leg: { R: [8, 0, -10] }, anchor: { P: [0, 5, 0] } },
    ulti:     { right_arm: { R: [-20, 0, -105] }, left_arm: { R: [-20, 0, 105] }, head: { R: [-20, 0, 0] }, body: { R: [-4, 0, 0] },
                right_leg: { R: [14, 0, 8] }, left_leg: { R: [4, 0, -8] }, anchor: { P: [0, 4, 0] } },
    ultiDus:  { right_arm: { R: [-60, 0, -30] }, left_arm: { R: [-60, 0, 30] }, body: { R: [30, 0, 0] }, head: { R: [-20, 0, 0] },
                right_leg: { R: [-40, 0, 0] }, left_leg: { R: [-40, 0, 0] }, anchor: { P: [0, -3, 0] } },
    ucus:     { right_arm: { R: [22, 0, -14] }, left_arm: { R: [22, 0, 14] }, body: { R: [18, 0, 0] }, head: { R: [-16, 0, 0] },
                right_leg: { R: [16, 0, 4] }, left_leg: { R: [24, 0, -4] } },
    hizlan:   { right_arm: { R: [40, 0, -8] }, left_arm: { R: [40, 0, 8] }, body: { R: [30, 0, 0] }, head: { R: [-28, 0, 0] },
                right_leg: { R: [24, 0, 2] }, left_leg: { R: [24, 0, -2] } }
};
// Tek seferlik animasyonlar: [baslangic tick'i, poz adi ("" = normal durus), gecis suresi, egri]
var ANIM = {
    giris:     [[2, "giris1", 8, 11], [14, "giris2", 10, 21], [26, "", 8, 21]],
    blink:     [[0, "cokme", 3, 5], [4, "blinkCik", 3, 8], [10, "", 7, 21]],
    shock:     [[0, "kurma", 4, 5], [4, "itme", 2, 8], [16, "", 8, 21]],
```
