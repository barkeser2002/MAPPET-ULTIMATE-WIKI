# Örnek: Yere çakılma

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](yere-cakilma-2.md)

**Düzey:** orta · **Tetikleyici:** sağ tık · **Fonksiyon:** `main`

**Tam dosya:** [yere-cakilma.js](../../raw/ornekler/guc-efekt/yere-cakilma.js) (192 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

Yerdeyken kullanırsan önce havaya sıçrar, sonra hızla yere inersin. Havadayken kullanırsan hemen inersin. İnişte çevredekiler hasar alıp savrulur; hasar ve alan düştüğün yüksekliğe göre büyür. Kendin düşme hasarı almazsın.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Eşyanın üç sağ tık tetikleyicisine de aynı script bloğunu ekle, `Script` alanına `yere-cakilma.js` yaz.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `sicrama` | Yerden kullanınca yukarı hız |
| `inis` | Aşağı iniş hızı |
| `enAzHasar`, `enCokHasar` | Hasarın alt ve üst sınırı |
| `enCokYaricap` | Dalganın en büyük yarıçapı |
| `tamGuc` | Tam güç için gereken yükseklik (blok) |

## Kod

```javascript
var AYAR = { sicrama: 1.15, inis: 2.4, enAzHasar: 4, enCokHasar: 14, enCokYaricap: 8, tamGuc: 20, bekleme: 8 };
var TOPRAK = [0.45, 0.32, 0.2];
```
