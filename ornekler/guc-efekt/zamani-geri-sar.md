# Örnek: Zamanı geri sarma

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](zamani-geri-sar-2.md)

**Düzey:** ileri · **Tetikleyici:** sağ tık · **Fonksiyon:** `main`

**Tam dosya:** [zamani-geri-sar.js](../../raw/ornekler/guc-efekt/zamani-geri-sar.js) (261 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

Güç açıkken konumun, bakışın ve canın sürekli kaydedilir. Yeniden tıklayınca son beş saniye geriye doğru oynar: geldiğin yoldan hızla geri çekilirsin ve o süredeki en yüksek canına dönersin. Kayıt sen ışınlanınca ya da boyut değiştirince sıfırlanır.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Eşyanın üç sağ tık tetikleyicisine de aynı script bloğunu ekle, `Script` alanına `zamani-geri-sar.js` yaz.
- İlk tıklama kaydı başlatır, sonraki tıklamalar geri sarar. Eğilerek tıklamak kaydı kapatır.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `sure` | Kaç saniyelik geçmiş tutulsun |
| `aralik` | Kaç tick'te bir kayıt alınsın |
| `hizli` | Geri sararken her tick kaç kayıt geri gidilsin (en az 1) |
| `bekleme` | Yeniden sarma süresi (saniye) |

## Kod

```javascript
var AYAR = { sure: 5, aralik: 2, hizli: 2, bekleme: 20 };
var ALTIN = [1, 0.8, 0.2];

var ACIK = {}, SIRA = 0;
var GECMIS = {};        // oyuncu adı -> kayıt dizisi, en yeni sonda
var SARIYOR = {};       // oyuncu adı -> true
```
