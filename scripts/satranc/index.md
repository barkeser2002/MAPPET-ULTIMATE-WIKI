# satranc.js

[← Master](../../wiki.md) · Ham kod: [satranc.js](../../raw/SUNUCU-SKR%C4%B0PTLER/satranc.js)

Tek kişilik satranç. Oyuncu beyazdır, siyahı script oynar: kendi hamlesine ve rakibin yanıtına bakıp taş değeri ile merkeze göre seçer. Seçilen taşın gidebileceği kareler maviyle gösterilir, son sıraya varan piyon vezir olur.

**Çalıştırma:** `/mp script exec @p satranc`. Tıklamalar `handler`'a gelir. ESC kapatmaz, çarpı kapatır.

**Dikkat:**

- Rok yok. Geçerken alma eksik: script yapınca alınan piyon tahtada kalır, oyuncu ise scriptin piyonunu böyle alamaz.
- Oyuncu mat edince kazandı yazısı çıkmaz, sıra yine oyuncuda görünür.
- Oyun oyuncunun state'inde durur, ama her açılış yeni oyun kurar. Hamle tek çağrıda hesaplanır, sunucu o sürede bekler.

Mappet API: `getStates`, `createUI`, `openUI`, `getUIContext`, `closeUI`

## Parçalar
- [üst seviye (değişkenler/sabitler)](_ust-seviye.md)
- [tasGucPuani()](tasGucPuani.md)
- [tasEtiket()](tasEtiket.md)
- [idx()](idx.md)
- [row()](row.md)
- [col()](col.md)
- [yeniTahta()](yeniTahta.md)
- [tahtaToString()](tahtaToString.md)
- [stringToTahta()](stringToTahta.md)
- [hamleListesi()](hamleListesi.md) (2 parça)
- [sahTehdit()](sahTehdit.md)
- [gecerliHamleler()](gecerliHamleler.md)
- [sahMatMi()](sahMatMi.md)
- [tahtaPuani()](tahtaPuani.md)
- [hamleYap()](hamleYap.md)
- [aiHamle()](aiHamle.md)
- [tahtaCiz()](tahtaCiz.md)
- [statusCiz()](statusCiz.md)
- [main()](main.md) (2 parça)
- [handler()](handler.md) (3 parça)
