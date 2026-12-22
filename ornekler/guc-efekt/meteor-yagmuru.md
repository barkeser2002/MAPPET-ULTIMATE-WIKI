# Örnek: Meteor yağmuru

[← Güç ve efekt örnekleri](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](meteor-yagmuru-2.md)

**Düzey:** ileri · **Tetikleyici:** sağ tık · **Fonksiyon:** `main`

**Tam dosya:** [meteor-yagmuru.js](../../raw/ornekler/guc-efekt/meteor-yagmuru.js) (228 satır, yardımcılar içinde). Oyunda denenmedi, bkz. [denetim notu](denetim-notu.md).

## Ne yapar

Baktığın noktanın çevresine on dört meteor düşer. Her birinin yeri bir saniye önceden kırmızı bir halkayla gösterilir, böylece kaçmak mümkündür. Düşen meteor hasar verir, savurur ve yakar. Varsayılan ayarda hiçbir blok bozulmaz.

## Kurulum

- Dosyayı ve ayar dosyasını yerine koy: [kurulum](kurulum.md).
- Eşyanın üç sağ tık tetikleyicisine de aynı script bloğunu ekle, `Script` alanına `meteor-yagmuru.js` yaz.

## Ayarlar

| Ayar | Anlamı |
|---|---|
| `menzil` | En uzak hedef noktası (blok) |
| `alan` | Yağmurun yarıçapı |
| `adet`, `aralik` | Meteor sayısı ve iki meteor arası tick |
| `uyari` | Halkanın çıkmasıyla çarpma arası süre (tick) |
| `yaricap`, `hasar` | Bir meteorun etki alanı ve hasarı |
| `araziBoz` | `true` olursa gerçek patlama olur: bloklar kırılır (geri gelmez) ve seni de yaralar |

## Kod

```javascript
var AYAR = {
    menzil: 45, alan: 9, adet: 14, aralik: 6, uyari: 24,
    yaricap: 3.2, hasar: 9, yukseklik: 22, araziBoz: false, bekleme: 40
};
var KIRMIZI = [1, 0.1, 0.05];
```
