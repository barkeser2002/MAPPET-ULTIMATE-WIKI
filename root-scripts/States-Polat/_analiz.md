# States-Polat.js — analiz

[← States-Polat.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Yalnızca oyuncu state'lerini (`getStates()`) temizler; sunucu genelindeki state'lere dokunmaz.

## Giriş noktaları
- [main()](main.md): menüyü açar.
- [handler()](handler.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.

## Dikkat
- Geri alması yoktur. "Herkesinkini Kaldır" butonu bulduğu oyuncuların güçlerini, sayaçlarını ve kayıtlarını siler; yalnızca bulunulan boyutu tarar. 1.000.000 blokluk tarama yarıçapı Mappet'in hacim sınırını aştığı için kimseyi bulamayabilir; mesajdaki kişi sayısını denetleyin.
- Yetki denetimi içermez; yalnızca yöneticilerin ulaşabileceği bir tetikleyiciye bağlayın.

## İlgili rehberler
- [İlk menü: buton, yazı kutusu ve handler](../../rehberler/arayuz/ilk-menu.md)
- [State temelleri](../../rehberler/veri-saklama/state-temelleri.md)
- [Yarıçap taraması: çevredeki varlıklar](../../rehberler/hedefleme/yaricap-taramasi.md)
