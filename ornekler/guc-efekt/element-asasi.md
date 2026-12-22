# Örnek: Element asası

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/8 · [sonraki](element-asasi-2.md)

**Düzey:** ileri · **Tetikleyici:** sağ tık ve `OnHolderTick` · **Fonksiyon:** `main`, `elde`

**Tam dosya:** [element-asasi.js](../../raw/ornekler/guc-efekt/element-asasi.js) (448 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

Tek asada dört büyü: ateş topu kavis çizip patlar, buz dikenleri zeminden ilerler, şimşek baktığın yere gökten iner, toprak seni korur ve yakındakileri iter. Eğilerek tıklamak elementi değiştirir. Büyüler ortak bir mana havuzundan harcar, mana kendiliğinden dolar. Asa elindeyken elementine göre küçük bir etki kazanırsın ve mananı aksiyon çubuğunda görürsün.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Eşyanın üç sağ tık tetikleyicisine de `element-asasi.js` script bloğunu ekle (`Function` boş).
- `OnHolderTick` tetikleyicisine aynı dosyayı `Function: elde` ve sıklık (`Frequency`) 10 ile ekle. Gösterge ve elde tutma etkisi buradan gelir; eklemezsen büyüler yine çalışır.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `mana` | Mana havuzunun büyüklüğü |
| `dolma` | Saniyede dolan mana |
| `ELEMENTLER` | Her satırda ad, renk, mana bedeli, elde tutma etkisi ve büyüyü yapan işlev |

## Kod

```javascript
var AYAR = { mana: 100, dolma: 6, ara: 400 };
```
