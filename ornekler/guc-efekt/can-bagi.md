# Örnek: Can bağı

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](can-bagi-2.md)

**Düzey:** ileri · **Tetikleyici:** sağ tık ve `entity_damaged` · **Fonksiyon:** `main`, `hasar`

**Tam dosya:** [can-bagi.js](../../raw/ornekler/guc-efekt/can-bagi.js) (206 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

Baktığın oyuncuya bağ teklif edersin, o da 15 saniye içinde aynı eşyayla sana tıklarsa bağ kurulur. Bağlıyken birinin aldığı hasarın yarısı ötekine geçer ve aranızda kırmızı bir ip görünür. 30 bloktan fazla uzaklaşırsanız bağ gevşer, paylaşım durur. Eğilerek tıklamak bağı koparır.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Eşyanın üç sağ tık tetikleyicisine de `can-bagi.js` script bloğunu ekle (`Function` boş). İki oyuncuda da bu eşya olmalı.
- Sunucu tetikleyicilerinden `entity_damaged` için bir script bloğu ekle: `Script` alanı `can-bagi.js`, `Function` alanı `hasar`.
- Ayar dosyasında `Unique: 1b` olmalı; bağ bilgisi iki tetikleyici arasında bellekte paylaşılır.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `teklif` | Teklifin geçerli kaldığı süre (saniye) |
| `menzil` | Paylaşımın çalıştığı en uzak mesafe |
| `pay` | Ortağa geçen hasar oranı |
| `enAz` | Ortağın canı bunun altına düşecekse paylaşma |

## Kod

```javascript
var AYAR = { teklif: 15, menzil: 30, pay: 0.5, enAz: 2 };
var IP = [0.95, 0.1, 0.2];

var ORTAK = {};         // ad -> ortağın adı (iki yönlü yazılır)
var TEKLIF = {};        // teklif eden -> { kime, zaman }
```
