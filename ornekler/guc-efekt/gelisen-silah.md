# Örnek: Gelişen silah

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](gelisen-silah-2.md)

**Düzey:** ileri · **Tetikleyici:** `AttackEntity` · **Fonksiyon:** `main`

**Tam dosya:** [gelisen-silah.js](../../raw/ornekler/guc-efekt/gelisen-silah.js) (212 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

Silah her vuruşta deneyim kazanır, seviye atladıkça adı ve açıklaması değişir ve yeni özellik açılır: 2. seviyede ek hasar, 4. seviyede yakma, 6. seviyede can emme, 8. seviyede alan hasarı. Seviye silahın kendisinde yazılıdır; silahı kime verirsen seviyesi onunla gider.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Bir silahın `AttackEntity` tetikleyicisine script bloğu ekle, `Script` alanına `gelisen-silah.js` yaz. İlk vuruşta silah 1. seviyeden başlar.
- Script silahın açıklama satırlarını kendisi yazar; elle yazılmış açıklama silinir.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `enCok` | En yüksek seviye |
| `taban`, `katsayi` | Bir seviye için gereken deneyim: taban × katsayı^(seviye − 1) |
| `oldurme` | Öldürünce kazanılan ek deneyim |
| `OZELLIKLER` | Hangi seviyede ne açılacağı |

## Kod

```javascript
var AYAR = { ad: "Aç Kılıç", enCok: 10, taban: 60, katsayi: 1.45, oldurme: 15 };

var OZELLIKLER = [
    { seviye: 2, ad: "§fKeskinlik: seviye başına +0.5 hasar" },
    { seviye: 4, ad: "§6Yakma: 3 saniye" },
    { seviye: 6, ad: "§4Can emme: vuruş başına yarım kalp" },
    { seviye: 8, ad: "§dDalga: çevreye 3 hasar" }
];

var ICERIDE = false;
var SON = {};           // oyuncu adı -> son sayılan vuruş (milisaniye)
```
