# Örnek: Günlük ödül takvimi

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/4 · [sonraki](gunluk-odul-takvimi-2.md)

Oyuncu `!gunluk` yazınca yedi günlük takvim açılır ve o günün ödülü alınır. Üst üste gelinen her gün seriyi bir artırır, bir gün kaçıran ilk güne döner. Ödülünü almamış oyuncuya girişte hatırlatma gider.

## Kurulum

1. Mappet panelinde `gunluk-odul-takvimi` adlı bir script aç, aşağıdaki kodu yapıştır.
2. Ayarlardaki `player_chat` tetikleyicisine script bloğu ekle: script `gunluk-odul-takvimi`, fonksiyon `main`.
3. `player_login` tetikleyicisine aynı scripti `hatirlat` fonksiyonuyla ekle.

Denemek için sohbete `!gunluk` yaz ve ödülü al. Ertesi günü beklememek için `/mp state sub <oyuncu> rp_gunluk_gun 1` yaz ve menüyü yeniden aç.

## Kod

İndir: [gunluk-odul-takvimi.js](../../raw/ornekler/sunucu-rp/gunluk-odul-takvimi.js)

```javascript
// gunluk-odul-takvimi.js: yedi günlük ödül takvimi; üst üste girdikçe ödül büyür
// Tetikleyiciler: player_login -> hatirlat, player_chat -> main (!gunluk)

var PARA = "rp_para";
var SAAT_FARKI = 3;                // UTC+3: gün gece yarısı değişsin

// Yedinci günden sonra takvim başa döner
var ODULLER = [
    { para: 100 },
    { para: 150 },
    { para: 200, esya: ["minecraft:bread", 16] },
    { para: 250 },
    { para: 300, esya: ["minecraft:iron_ingot", 8] },
    { para: 400 },
    { para: 750, esya: ["minecraft:diamond", 1] }
];

function bugun()
{
    return Math.floor((Date.now() + SAAT_FARKI * 3600000) / 86400000);
}
```
