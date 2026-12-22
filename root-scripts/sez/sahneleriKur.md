# sez.js — sahneleriKur() (satır 362)

[← sez.js](index.md) · [← Master](../../wiki.md)

Parça 1/14 · [sonraki](sahneleriKur-2.md)

```javascript
// =====================================================================
//  SAHNELER
// =====================================================================
function sahneleriKur(S) {
    var cx = S.cx, cz = S.cz, gy = S.gy, sx = S.sx, sy = S.sy, sz = S.sz, SC = [sx, sy + 7, sz];
    function P(r, a, y) { return [cx + Math.cos(a) * r, y, cz + Math.sin(a) * r]; }
    function Q(r, a, y) { return [sx + Math.cos(a) * r, y, sz + Math.sin(a) * r]; }
    var R0 = S.r0, R2 = S.r2, sc = [];

    // ---- 1. SON GÜN --------------------------------------------------
    sc.push({
        shots: [lineS(P(30, 0.5, gy + 16), P(18, 0.9, gy + 8), [cx, gy + 4, cz], 170), orbitS(cx, gy + 3, cz, 16, 5, 1.0, 1.0, 170)],
        olaylar: [
            E(0, function (S, c) { baslik(S, c, "§4§lSEZON FİNALİ", "§7Küllerin Arasından", 15, 70, 20); muzikBaslat(S, c); ayrac(S, c, "SEZON FİNALİ", "dark_red"); }),
            E(30, function (S, c) { konus(S, c, "hasan", "Üç yıl... Bu şehrin sokak lambalarını üç yıldır ben yakıyorum. Bu gece, ilk kez yakmaya gerek kalmadı."); }),
            E(120, function (S, c) { konus(S, c, "hasan", "Işıklar kendiliğinden yandı. Sanki şehir, son kez güzel görünmek istiyordu."); }),
            E(210, function (S, c) { konus(S, c, "hasan", "Meydanda herkes oradaydı. Gülüşler, kavgalar, küçük sırlar... Üç yılın bütün hatıraları aynı yağmurun altındaydı."); }),
            E(290, function (S, c) { konus(S, c, "hasan", "Kimse bilmiyordu. Bu, son akşamdı."); })
        ],
        her: function (S, c, t, w) { yagmur(S, w, 14); muzikKutusu(S, c, t, 12, false); }
    });
```
