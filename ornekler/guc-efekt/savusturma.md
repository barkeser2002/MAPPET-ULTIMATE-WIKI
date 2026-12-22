# Örnek: Savuşturma

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](savusturma-2.md)

**Düzey:** orta · **Tetikleyici:** sağ tık ve `entity_attacked` · **Fonksiyon:** `main`, `saldiri`

**Tam dosya:** [savusturma.js](../../raw/ornekler/guc-efekt/savusturma.js) (137 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

Sağ tık yarım saniyelik bir savuşturma penceresi açar. Bu sürede gelen vuruş işlemez, saldıran geri savrulur ve hasar alır. İlk 150 milisaniyede yakalarsan "kusursuz" sayılır: karşılık ikiye katlanır ve bekleme süresi sıfırlanır.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Kılıcın üç sağ tık tetikleyicisine `savusturma.js` script bloğunu ekle (`Function` boş).
- Mappet panelinde Ayarlar altındaki sunucu tetikleyicilerinden `entity_attacked` için bir script bloğu ekle: `Script` alanı `savusturma.js`, `Function` alanı `saldiri`.
- İkisi aynı dosyayı kullanmalı ve ayar dosyasında `Unique: 1b` olmalı; pencere bilgisi bellekte paylaşılır.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `pencere` | Savuşturma süresi (milisaniye) |
| `kusursuz` | Kusursuz sayılan ilk süre (milisaniye) |
| `hasar` | Saldırana verilen karşılık |
| `bekleme` | Kusursuz olmayan her denemeden sonraki bekleme (saniye) |

## Kod

```javascript
var AYAR = { pencere: 500, kusursuz: 150, hasar: 4, bekleme: 2.5 };

var PENCERE = {};       // oyuncu adı -> pencerenin açıldığı an (milisaniye)
```
