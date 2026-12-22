# Örnek: Büyü mermisi

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](buyu-mermisi-2.md)

**Düzey:** orta · **Tetikleyici:** sağ tık · **Fonksiyon:** `main`

**Tam dosya:** [buyu-mermisi.js](../../raw/ornekler/guc-efekt/buyu-mermisi.js) (269 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

Baktığın yöne bir büyü topu yollar. Top düz gider, duvara ya da canlıya çarpınca patlar ve türüne göre yakar, yavaşlatır, zehirler ya da savurur. Blockbuster gerekmez; mermi tamamen scriptin içindedir.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Eşyanın üç sağ tık tetikleyicisine de aynı script bloğunu ekle, `Script` alanına `buyu-mermisi.js` yaz.
- Türü bloğun `CustomData` alanından ver: `{tur:"buz"}`. Yazmazsan ateş olur. Dört ayrı asa için dört ayrı script gerekmez.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `hiz` | Merminin hızı (blok/tick) |
| `hasar` | Patlama alanındaki her canlıya verilen hasar (2 = bir kalp) |
| `yaricap` | Patlamanın yarıçapı (blok) |
| `renk` | Topun rengi, 0 ile 1 arası kırmızı, yeşil, mavi |
| `iz`, `ses` | Bıraktığı parçacığın ve atış sesinin adı |
| `etki` | Alandaki her canlıya uygulanan işlev |
| `omur` | Merminin en uzun ömrü (tick) |
| `bekleme` | Yeniden kullanma süresi (saniye) |

## Kod

```javascript
var AYAR = { omur: 60, bekleme: 1 };
```
