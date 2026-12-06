# Ekran sarsıntısı

[← Teknikler](index.md) · [← Master](../wiki.md)

Vuruş anlarında kamerayı sarsmak için ayrı bir paket gerekmez: oyuncu zaten her tick ışınlanıp döndürülüyorsa konuma ve bakışa küçük rastgele sapma eklemek yeter.

```javascript
function sarsintiVer(S, tick, amp) { S.shake = { bit: S.t + tick, amp: amp }; }

// döngüde
var sk = (S.shake.bit > t0) ? S.shake.amp : 0;
var jx = rnd(-sk, sk) * 0.05, jz = rnd(-sk, sk) * 0.05;
var yw = yaw + rnd(-sk, sk) * 2.2;
pl.setPosition(x + jx, y, z + jz);
pl.setRotations(pitch + rnd(-sk, sk) * 1.6, yw, yw);
```

## Ölçü (dovus.js'teki değerler)
| Şiddet | Süre | Kullanıldığı yer |
|---|---|---|
| 0.15–0.55 | 3 tick, 4 tick'te bir yenilenir | Şarj sırasında artan titreşim |
| 0.5–0.7 | 4–6 tick | Yakalama, itme, kombo yumrukları |
| 0.7–1.4 | 8–12 tick | Tekme, yere çakılma |
| 1.4–1.8 | 14 tick | K.O. ve düşüş |

## Dikkat
- Yalnızca yönetilen oyuncular sarsılır; izleyenler etkilenmez.
- Yeni sarsıntı eskisinin üzerine yazar, toplanmaz.
- Ayarla kapatılabilir olmalı (`CONFIG.sarsinti`).

Örnek: dovus.js [sarsintiVer()](../root-scripts/dovus/sarsintiVer.md), uygulama [dovusBaslat()](../root-scripts/dovus/dovusBaslat-3.md).
