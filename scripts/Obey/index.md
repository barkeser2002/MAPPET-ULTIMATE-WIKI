# Obey.js

[← Master](../../wiki.md) · Ham kod: [Obey.js](../../raw/SUNUCU-SKR%C4%B0PTLER/Obey.js)

Oyuncuyu yerine kilitler ve başını yaklaşık 3 saniyede yere eğdirir (3 tick'te 5 derece, 90 dereceye kadar). Sonunda oyuncuda `obey` olayını tetikler.

**Çalıştırma:** Etkilenecek oyuncuyu hedef ver: `/mp script exec <oyuncu> Obey`. Kilidi [UnObey](../UnObey/index.md) açar.

**Ayarlar:**

- `pitch += 5`: adım açısı
- `scheduleScript(2, ...)`: adım aralığı (tick)

**Dikkat:**

- Script kendini `Obey.js` adıyla çağırır; dosyanın adı değişirse animasyon durur.
- `obey` olayı ayrıca kurulmalı, bu dosyada yok.

Mappet API: `executeScript`

## Parçalar
- [main()](main.md)
- [tick()](tick.md)
