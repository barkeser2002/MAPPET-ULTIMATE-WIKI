# Örnek: Bölge karşılama yazısı

[← Sunucu ve roleplay](index.md) · [← Örnekler](../index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](bolge-karsilama-2.md)

Oyuncu listedeki bir bölgeye girince ekranın ortasında bölgenin adı ve altında kısa bir not belirir. Bütün bölgelerden çıkınca envanter çubuğunun üstünde bilgi yazılır.

## Kurulum

1. `bolge-karsilama` adlı bir script aç, aşağıdaki kodu yapıştır.
2. `BOLGELER` listesine kendi bölgelerini yaz. Örnekteki koordinatlar uydurmadır.
3. `server_tick` tetikleyicisine script bloğu ekle: script `bolge-karsilama`, fonksiyon `main`, `Frequency` 10.

Denemek için bölgenin sınırından içeri yürü, sonra dışarı çık.

## Kod

İndir: [bolge-karsilama.js](../../raw/ornekler/sunucu-rp/bolge-karsilama.js)

```javascript
// bolge-karsilama.js: bölgeye girince ekranda ad, çıkınca kısa bilgi
// Tetikleyici: server_tick (Frequency 10) -> main

// Küçük bölge üstte dursun: ilk eşleşen kazanır. x1 ve z1 küçük, x2 ve z2 büyük değer olmalı
var BOLGELER = [
    { ad: "§6Belediye",    alt: "§7Silah çekmek yasak", boyut: 0, x1: 20,   z1: 190,  x2: 60,  z2: 230 },
    { ad: "§bLiman",       alt: "§7Balıkçılar çarşısı", boyut: 0, x1: 380,  z1: -140, x2: 460, z2: -40 },
    { ad: "§eEski Şehir",  alt: "§7Hoş geldin",         boyut: 0, x1: -200, z1: -200, x2: 300, z2: 300 }
];

function bul(p)
{
    var pos = p.getPosition(), boyut = p.getDimension();

    for (var i = 0; i < BOLGELER.length; i++)
    {
        var b = BOLGELER[i];

        if (b.boyut === boyut && pos.x >= b.x1 && pos.x < b.x2 + 1 && pos.z >= b.z1 && pos.z < b.z2 + 1) return b;
    }

    return null;
}
```
