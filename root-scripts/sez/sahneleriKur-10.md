# sez.js — sahneleriKur() (satır 362)

[← sez.js](index.md) · [← Master](../../wiki.md)

Parça 10/14 · [önceki](sahneleriKur-9.md) · [sonraki](sahneleriKur-11.md)

```javascript
    // ---- 10. TANRI GÜCÜ -----------------------------------------------
    sc.push({
        shots: [lineS([sx + 30, sy + 4, sz], [sx + 55, sy + 40, sz + 10], [sx, sy + 16, sz], 420)],
        titre: function (t) { return Math.min(0.35, t * 0.001); },
        olaylar: [
            E(0, function (S, c) { S.kontrol = false; }),
            E(30, function (S, c) { konus(S, c, "doom", "Binlerce tanrı tapınaklarında bana itaat etti. Onların gücünü yuttum, tapınaklarını küle çevirdim."); }),
            E(40, function (S, c) { baslik(S, c, "§e§lTANRI GÜCÜ", "§7Mutlak iradenin sonu", 10, 70, 20); sesH(S, c, "block.beacon.power_select", 1, 0.5); }),
            E(120, function (S, c) { konus(S, c, "doom", "Şimdi, bütün yenilmez gücüm... bu makineye akıyor."); sesH(S, c, "entity.enderdragon.growl", 1, 0.5); }),
            E(200, function (S, c) { konus(S, c, "orhan", "Hayır! Çekirdek taşacak! Bu güç bir evreni bile—"); }),
            E(250, function (S, c) { konus(S, c, "doom", "Evet, mühendis. Bir evreni bile."); }),
            E(330, function (S, c) { konus(S, c, "doom", "Üç yılın sonu. Perdeyi kapatıyorum."); sesH(S, c, "entity.lightning.thunder", 1, 0.5); })
        ],
        her: function (S, c, t, w) {
            var up = easeIO(t / 120), d = S.doom;
            d.y = lerp(sy + 3, sy + 17, up); d.yaw = t * 1.0;
            var i, a;
            for (i = 0; i < 8; i++) {
                a = (i / 8) * TAU;
                var gx = sx + Math.cos(a) * 28, gz = sz + Math.sin(a) * 28;
                if (t % 2 === 0) cizgi(w, gx, sy + 45, gz, d.x, d.y + 2, d.z, 2.2, 1.0, 0.85, 0.2);
            }
```
