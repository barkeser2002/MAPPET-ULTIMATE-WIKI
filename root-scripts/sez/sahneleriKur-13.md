# sez.js — sahneleriKur() (satır 362)

[← sez.js](index.md) · [← Master](../../wiki.md)

Parça 13/14 · [önceki](sahneleriKur-12.md) · [sonraki](sahneleriKur-14.md)

```javascript
                if (i % 3 === 0) fx(w, "cloud", x, y, z, 1, 0, 0, 0, 0.05); else toz(w, x, y, z, 1.0, 0.95, 0.8, 1);
            }
            for (i = 0; i < 3; i++) fx(w, "hugeexplosion", sx + rnd(-R, R) * 0.6, sy + 7 + rnd(-R, R) * 0.6, sz + rnd(-R, R) * 0.6, 1, 0, 0, 0, 0);
            if (t % 10 === 0) sesH(S, c, "entity.generic.explode", 1, rnd(0.5, 0.8));
        }
    });

    // ---- 13. KÜLLERİN ARASINDAN (epilog) -------------------------------
    sc.push({
        shots: [lineS([sx, sy + 7, sz + 20], [sx, sy + 7, sz + 20], [sx, sy + 7, sz], 400)],
        olaylar: [
            E(0, function (S, c) { S.mak.on = false; muzikDurdur(S, c); }),
            E(20, function (S, c) { baslik(S, c, "§4§l3 YIL", "§7Bir şehir, bir hikâye", 15, 55, 20); }),
            E(100, function (S, c) { konus(S, c, "hasan", "Bazı hikâyeler biter. Ama bir fener, külleri bile aydınlatır."); }),
            E(170, function (S, c) { baslik(S, c, "§f§lSEZON SONA ERDİ", "§8Bizimle olduğunuz için teşekkürler", 15, 70, 25); }),
            E(230, function (S, c) { ayrac(S, c, "YENİ SEZON YAKINDA", "yellow"); sesH(S, c, "block.note.chime", 1, 1.0); }),
            E(250, function (S, c) { konus(S, c, "kara", "Her cinayetin bir sahibi vardır. Ben de bu sessizliğin sahibini bulacağım."); }),
            E(290, function (S, c) { konus(S, c, "zehra", "Bu sonu gördüm. Ama ardından gelenleri de gördüm. Hazır olun."); }),
            E(330, function (S, c) { konus(S, c, "lale", "Küllerin arasında bir müzik kutusu buldum... Hâlâ çalıyor."); sesH(S, c, "block.note.bell", 1, 1.0); }),
```
