# impact_morph.js

[← Master](../../wiki.md) · Ham kod: [impact_morph.js](../../raw/impact_morph.js)

Scripti tetikleyen varlığın bulunduğu yerde, 5 saniye sonra kendiliğinden kaybolan bir resim morph'u gösterir. Blok ya da varlık bırakmaz.

**Çalıştırma:** Silahın çarpma olayına bağlanmak için yazılmış; denemek için `/mp script exec @p impact_morph`.

**Ayarlar:**

- `EXPIRE` = 100: süre (tick)
- `Y_OFFSET` = 1: yükseklik
- `RANGE` = 96: görünme uzaklığı (blok)
- `MORPH_MODE`: `face` düz resim, `real` animasyonlu morph
- `DEBUG`: sohbete bilgi yazar

**Dikkat:**

- Deneme ayarıyla bırakılmış: `face` kipi ve `DEBUG` açık, her çalışmada mesaj yazar.
- Konum özneden alınır; özne mermi değil atan kişiyse resim onun yanında çıkar.

Mappet API: `createMorph`, `displayMorph`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md) (2 parça)
- [getMorph()](getMorph.md)
- [main()](main.md)
