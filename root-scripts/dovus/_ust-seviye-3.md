# dovus.js — üst seviye kod

[← dovus.js](index.md) · [← Master](../../wiki.md)

Parça 3/8 · [önceki](_ust-seviye-2.md) · [sonraki](_ust-seviye-4.md)

```javascript
// =====================================================================
//  POZ KÜTÜPHANESİ  (rax/lax: kol öne-yukarı, rlx/llx: bacak öne, bx: öne eğil,
//                    arx: tüm gövde eğimi (-90 = sırtüstü), ay: kalça yüksekliği)
// =====================================================================
var POSE = {
    notr:        {},
    guard:       { ay: -1.6, bx: 7, hx: 7, by: -20, hy: 16, rax: 78, raz: -14, lax: 88, laz: -10, rlx: -16, llx: 16 },
    punchWind:   { ay: -2, bx: -6, hx: 4, by: -38, hy: 26, rax: -48, raz: 18, lax: 96, laz: -8, rlx: -24, llx: 20 },
    punchHit:    { ay: -2.6, bx: 16, hx: 8, by: 50, hy: -30, rax: 96, raz: -4, lax: 40, laz: -18, rlx: 24, llx: -14 },
    grab:        { ay: -2.2, bx: 10, hx: 6, by: -10, hy: 8, rax: 62, raz: -8, lax: 98, laz: -4, rlx: -20, llx: 22 },
    shoveOut:    { ay: -2.6, bx: 22, hx: 2, by: 10, rax: 98, raz: 10, lax: 98, laz: 10, rlx: -28, llx: 26 },
    staggerBack: { ay: -2, bx: -18, hx: -12, by: 22, hy: -14, rax: 40, raz: 40, lax: 55, laz: 48, rlx: 26, llx: -30 },
    beckon:      { ay: -1, bx: -2, hx: -2, by: -8, hy: 8, rax: 70, raz: -6, lax: 100, laz: -20, rlx: -10, llx: 12 },
    growl:       { ay: -3, bx: 14, hx: 18, rax: 40, raz: 30, lax: 40, laz: 30, rlx: 14, llx: -8 },
    sprint:      { arx: 26, ay: -1, bx: 8, hx: -6 },
    flyKick:     { arx: -42, ay: 0.5, bx: -8, hx: 12, rax: -30, raz: 30, lax: 62, laz: 24, rlx: 98, llx: -26 },
    land:        { ay: -4, bx: 14, hx: 8, rax: 40, raz: 30, lax: 40, laz: 30, rlx: 38, llx: 36 },
    flinch:      { ay: -1.8, bx: 12, hx: 10, rax: 100, raz: -22, lax: 104, laz: -24, rlx: -14, llx: 16 },
    kickRecoil:  { arx: -14, ay: -1, bx: -32, hx: -24, rax: -18, raz: 50, lax: -30, laz: 55, rlx: 18, llx: 26 },
```
