# sez.js — sahneleriKur() (satır 362)

[← sez.js](index.md) · [← Master](../../wiki.md)

Parça 7/14 · [önceki](sahneleriKur-6.md) · [sonraki](sahneleriKur-8.md)

```javascript
            if (t > 60 && t % 24 === 0) sesH(S, c, "block.piston.extend", 1, 0.6);
        }
    });

    // ---- 7. MAKİNE ----------------------------------------------------
    sc.push({
        shots: [orbitS(sx, sy + 7, sz, 26, 8, 0, 1.6, 190), lineS([sx + 22, sy + 2, sz], [sx + 22, sy + 30, sz], SC, 190)],
        titre: function (t) { return t % 40 < 4 ? 0.12 : 0; },
        olaylar: [
            E(0, function (S, c) { baslik(S, c, "§a§lMAKİNE", "§7Sonun mimarı", 10, 60, 20); }),
            E(30, function (S, c) { konus(S, c, "doom", "Üç yıl önce bir kıvılcım olarak başladım. Şimdi bir ateş denizi oldum."); }),
            E(110, function (S, c) { konus(S, c, "orhan", "Kızım... Ali Kerem... Eğer bir gün bunu görürsen, bu makineyi asla çalıştırma. Beni affet..."); sesH(S, c, "block.note.bell", 1, 0.6); }),
            E(200, function (S, c) { konus(S, c, "hasan", "Makine yükselirken, evrenin sessizliği de yükseldi."); }),
            E(280, function (S, c) { konus(S, c, "doom", "Mükemmel. Şimdi yakıtını bağlayalım."); })
        ],
        her: function (S, c, t, w) {
            S.mak.L = 0.45 + 0.55 * easeIO(t / 300);
            S.mak.coreR = 1.5 + 1.2 * easeIO(t / 380);
            S.doom.yaw = t * 1.5;
            if (t % 20 === 0) sesH(S, c, "block.anvil.use", 1, rnd(0.5, 0.8));
            if (t % 33 === 0) sesH(S, c, "block.piston.contract", 1, 0.5);
        }
    });
```
