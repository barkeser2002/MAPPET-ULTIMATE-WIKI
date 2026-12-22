# Örnek: Güdümlü küreler

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](gudumlu-kureler-2.md)

**Düzey:** orta · **Tetikleyici:** sağ tık · **Fonksiyon:** `main`

**Tam dosya:** [gudumlu-kureler.js](../../raw/ornekler/guc-efekt/gudumlu-kureler.js) (293 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

Üç ışık küresi başının üstünde toplanır, yarım saniye sonra birer birer baktığın bölgedeki canlılara doğru fırlar. Hedef kaçarsa peşinden döner ama dönüşü sınırlıdır: hızlı bir dönüşle ya da duvarın arkasına geçerek kurtulabilir.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Eşyanın üç sağ tık tetikleyicisine de aynı script bloğunu ekle, `Script` alanına `gudumlu-kureler.js` yaz.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `adet` | Küre sayısı |
| `hiz` | Uçuş hızı (blok/tick) |
| `donus` | Güdüm gücü: 0 düz gider, 1 anında döner |
| `menzil` | Hedef arama uzaklığı |
| `hasar` | Bir kürenin hasarı |
| `ara` | İki kürenin kalkışı arası (tick) |

## Kod

```javascript
var AYAR = { adet: 3, hiz: 0.9, donus: 0.18, menzil: 28, hasar: 4, omur: 70, ara: 11, bekleme: 6 };
var RENK = [0.55, 0.3, 1];

function main(c)
{
    var p = oyuncu(c);

    if (!p || !hazirMi(p, "kure_bekleme", AYAR.bekleme)) return;

    var kureler = [], yon = p.getLook();

    for (var i = 0; i < AYAR.adet; i++)
    {
        // her küre öncekinden AYAR.ara tick sonra kalkar
        kureler.push({ m: goz(p), v: { x: yon.x, y: yon.y, z: yon.z }, kalkis: 10 + i * AYAR.ara, hedef: null, bitti: false });
    }

    dongu(c, String(p.getName()), kureler, 0);
}
```
