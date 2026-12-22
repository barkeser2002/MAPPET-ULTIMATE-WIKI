# sez.js — sahneleriKur() (satır 362)

[← sez.js](index.md) · [← Master](../../wiki.md)

Parça 4/14 · [önceki](sahneleriKur-3.md) · [sonraki](sahneleriKur-5.md)

```javascript
                for (var h = gy + 78; h > gy; h -= 1.8) fx(w, "endRod", bx + rnd(-0.4, 0.4), h, bz + rnd(-0.4, 0.4), 1, 0, 0, 0, 0);
                fx(w, "hugeexplosion", bx, gy + 1, bz, 1, 0, 0, 0, 0);
                sesH(S, c, "entity.lightning.thunder", 1, rnd(0.6, 1.0));
            }
        }
    });

    // ---- 4. BOYUN EĞİN (ele geçirme) ----------------------------------
    sc.push({
        shots: [orbitS(cx, gy + 2.5, cz, 11, 0.5, 0.0, 1.6, 190), lineS(P(9, 0.5, gy + 3), P(32, 1.0, gy + 24), [cx, gy + 4, cz], 190)],
        titre: function (t) { return (t > 60 && t < 90) ? 0.25 : 0; },
        olaylar: [
            E(0, function (S, c) { S.doom = { x: cx, y: gy + 30, z: cz, yaw: 0 }; S.cisim = "plaza"; S.kontrol = true; sesH(S, c, "item.elytra.flying", 1, 0.6); }),
            E(20, function (S, c) { konus(S, c, "doom", "Diz çökün."); sesH(S, c, "entity.enderdragon.growl", 1, 0.5); }),
            E(70, function (S, c) { konus(S, c, "cemal", "Ben... bu şehrin komiseriyim. Hiçbir... sahte tanrının... önünde... eğilmem!"); }),
            E(120, function (S, c) { konus(S, c, "doom", "Direniş bir sanrıdır, Komiser. Rozetin bile titriyor."); }),
            E(170, function (S, c) { konus(S, c, "cemal", "Ayşe... Defne'yi al... ve kaç..."); sesH(S, c, "entity.player.hurt", 1, 0.6); }),
            E(220, function (S, c) { konus(S, c, "ayse", "Teknobex! Teknobex, bana bak! Gözlerini kapatma!"); }),
            E(270, function (S, c) { konus(S, c, "hasan", "Komiser Teknobex o gece rozetini son kez düzeltti. Sonra yüzünde tuhaf bir huzurla yere yığıldı."); sesH(S, c, "block.note.bass", 1, 0.5); }),
```
