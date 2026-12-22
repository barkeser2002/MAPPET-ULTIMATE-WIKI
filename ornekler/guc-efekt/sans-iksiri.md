# Örnek: Şans iksiri

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](sans-iksiri-2.md)

**Düzey:** başlangıç · **Tetikleyici:** `FinishedUsing` · **Fonksiyon:** `main`

**Tam dosya:** [sans-iksiri.js](../../raw/ornekler/guc-efekt/sans-iksiri.js) (84 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

İçilen iksir ya da yenen yemek, bir tablodan rastgele bir sonuç seçer: hız, güç, sarı kalp, tam can, havalanma ya da körlük. İyi sonuçlar sık, kötü ve çok güçlü sonuçlar seyrektir.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Bir iksir ya da yiyecek al (basılı tutularak kullanılan bir eşya olmalı), `FinishedUsing` tetikleyicisine script bloğu ekle, `Script` alanına `sans-iksiri.js` yaz.
- Sonucu görmek için eşyayı sonuna kadar kullan.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `agirlik` | Sonucun çıkma payı. Toplam 100 olmak zorunda değil |
| `etki` | İksir etkisi adı; boşsa etki yerine can tamamen dolar |
| `sure` | Etkinin süresi (saniye) |
| `seviye` | 0 birinci seviye, 1 ikinci seviye |
| `tur` | Çıkacak parçacığın adı |

## Kod

```javascript
var SONUCLAR = [
    { ad: "§bRüzgâr gibi", agirlik: 30, etki: "speed", sure: 20, seviye: 1, tur: "cloud" },
    { ad: "§cDev gücü", agirlik: 25, etki: "strength", sure: 15, seviye: 1, tur: "crit" },
    { ad: "§eAltın deri", agirlik: 20, etki: "absorption", sure: 30, seviye: 1, tur: "happyVillager" },
    { ad: "§aTam can", agirlik: 10, etki: "", sure: 0, seviye: 0, tur: "heart" },
    { ad: "§dHafifleme", agirlik: 8, etki: "levitation", sure: 4, seviye: 1, tur: "endRod" },
    { ad: "§8Karanlık", agirlik: 7, etki: "blindness", sure: 6, seviye: 0, tur: "largesmoke" }
];
```
