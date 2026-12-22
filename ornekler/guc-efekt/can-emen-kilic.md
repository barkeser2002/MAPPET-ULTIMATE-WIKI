# Örnek: Can emen kılıç

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](can-emen-kilic-2.md)

**Düzey:** başlangıç · **Tetikleyici:** `AttackEntity` · **Fonksiyon:** `main`

**Tam dosya:** [can-emen-kilic.js](../../raw/ornekler/guc-efekt/can-emen-kilic.js) (117 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

Vurduğun hasarın yüzde 25'i sana can olarak döner. Canın yüzde 30'un altındaysa oran ikiye katlanır. Kurbandan sana doğru kırmızı bir iz akar.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Kılıcın `AttackEntity` tetikleyicisine script bloğu ekle, `Script` alanına `can-emen-kilic.js` yaz.
- Önce biraz hasar al, sonra bir moba vur.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `oran` | Hasarın ne kadarı cana dönsün (0.25 = dörtte biri) |
| `enCok` | Tek vuruşta kazanılacak en çok can |
| `azCan` | Bu oranın altında emme iki katına çıkar |
| `ara` | İki emme arası en az süre (milisaniye) |

## Kod

```javascript
var AYAR = { oran: 0.25, enCok: 4, azCan: 0.3, ara: 400 };
var KIRMIZI = [0.8, 0.02, 0.05];

var SON = {};       // oyuncu adı -> son emme zamanı
```
