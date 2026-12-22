# sez.js — sahneleriKur() (satır 362)

[← sez.js](index.md) · [← Master](../../wiki.md)

Parça 2/14 · [önceki](sahneleriKur.md) · [sonraki](sahneleriKur-3.md)

```javascript
    // ---- 2. SON AKŞAM ------------------------------------------------
    sc.push({
        shots: [lineS(P(14, 2.0, gy + 3), P(14, 2.4, gy + 28), [cx, gy + 60, cz], 200), orbitS(cx, gy + 30, cz, 15, -8, 2.4, -0.8, 160)],
        olaylar: [
            E(20, function (S, c) { konus(S, c, "cemal", "(telsiz) Tüm birimler merkeze. Gökyüzünün rengi... yanlış. Tekrar ediyorum, gökyüzü yanlış."); sesH(S, c, "block.note.pling", 1, 0.6); }),
            E(80, function (S, c) { konus(S, c, "ayse", "Hastane dolu ama kimse yaralı değil, Teknobex. Hepsi pencereden gökyüzüne bakıyor. Hiçbiri gözünü kırpmıyor."); }),
            E(150, function (S, c) { konus(S, c, "defne", "Abi, müzik kutum kendi kendine çalmaya başladı. Ben çevirmedim, yemin ederim."); }),
            E(220, function (S, c) { konus(S, c, "mikail", "Kandilleri yakın. Bu gece hepimizin ışığa ihtiyacı var."); }),
            E(290, function (S, c) { konus(S, c, "cemal", "Ayşe... Defne'yi yanından ayırma. Ne olursa olsun."); }),
            E(330, function (S, c) { konus(S, c, "ayse", "Ayırmam. Söz."); })
        ],
        her: function (S, c, t, w) {
            yagmur(S, w, 10); muzikKutusu(S, c, t, 12, false);
            var p = t / 360;
            for (var i = 0; i < 2 + p * 10; i++) fx(w, "happyVillager", cx + rnd(-40, 40), gy + rnd(30, 70), cz + rnd(-40, 40), 1, 0, 0, 0, 0);
            if (t % 3 === 0) toz(w, cx + rnd(-30, 30), gy + rnd(40, 75), cz + rnd(-30, 30), 0.2, 1.0, 0.4, 3);
        }
    });
```
