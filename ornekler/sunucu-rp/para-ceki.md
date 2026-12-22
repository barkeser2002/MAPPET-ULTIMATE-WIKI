# Örnek: Para çeki

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](para-ceki-2.md)

`!cek 500` yazan oyuncunun cüzdanından 500 TL düşer ve eline bir çek kâğıdı verilir. Çek başkasına verilebilir, sandığa konabilir, çalınabilir. Eline alıp sağ tıklayan parayı kendi cüzdanına geçirir.

## Kurulum

1. `para-ceki` adlı bir script aç, aşağıdaki kodu yapıştır.
2. `player_chat` tetikleyicisine script bloğu ekle: script `para-ceki`, fonksiyon `main`.
3. `player_item_interact` tetikleyicisine aynı scripti `boz` fonksiyonuyla ekle.

Denemek için `!cek 100` yaz, kâğıdı eline al ve sağ tıkla. Bakiyen eski hâline döner.

## Kod

İndir: [para-ceki.js](../../raw/ornekler/sunucu-rp/para-ceki.js)

```javascript
// para-ceki.js: parayı elden ele verilebilen kâğıda çevirir, sağ tıkla bozdurur
// Tetikleyiciler: player_chat -> main (!cek <tutar>), player_item_interact -> boz

var PARA = "rp_para";
var EN_AZ = 10, EN_COK = 1000000;
```
