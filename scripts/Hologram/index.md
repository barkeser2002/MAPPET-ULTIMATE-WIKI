# Hologram.js

[← Master](../../wiki.md) · Ham kod: [Hologram.js](../../raw/SUNUCU-SKR%C4%B0PTLER/Hologram.js)

Oyuncunun üstündeki morph'un skinini okuyup aynı skinle, olduğu yerde 15 saniye (300 tick) duran bir `blockbuster.fred` görüntüsü bırakır.

**Çalıştırma:** Morph giyiliyken çalıştır: `/mp script exec @p Hologram`.

**Ayarlar:**

- `morph add world 300`: görüntünün süresi (tick)

**Dikkat:**

- Kod bilerek okunmaz hâle getirilmiş; açıklama yalnız metin tablosu çözülerek yazıldı. Okunur satırlı hâli: [tft](../tft/index.md).
- Skin adının sonuna fazladan `:` ekliyor; skin bu yüzden bulunamayabilir.
- Morph yoksa ya da morph'un skin alanı yoksa hata verir.

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [main()](main.md)
