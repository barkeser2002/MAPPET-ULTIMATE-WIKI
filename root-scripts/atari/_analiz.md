# atari.js — analiz

[← atari.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Ekran altı katmandır; her tick'te yalnızca hareketli nesneler (top, raket, güç kapsülleri, parçacıklar) gönderilir, tuğlalar ve skor yalnızca değişince güncellenir. Sekiz seviye deseni vardır.

## Giriş noktaları
- [main()](main.md): oyunu açar.
- [handler()](handler.md): klavye tuşlarını işler.
- [tick()](tick.md): top ve raket döngüsü.

## Ayarlar
- `HUB` (`"arcade"`): Arcade menu scriptinin adi
- `PW` (`340, PH = 262`): panel boyutu
- `FW` (`308, FH = 196`): oyun alani
- `FX` (`16, FY = 40`): oyun alaninin panel icindeki konumu
- `BW` (`28, BH = 8, GAP = 2`): tugla boyutu
- `BX0` (`4, BY0 = 24`): tugla bolgesi baslangici (alan icinde)

## Dikkat
- M tuşu oyunu duraklatıp [arcade](../arcade/index.md) adlı oyun salonu scriptini açar; o script kayıtlı değilse tuş yalnızca oyunu duraklatır, SPACE ile devam edilir.

## İlgili rehberler
- [Çizim katmanları](../../rehberler/grafik/katmanlar.md)
- [Tuş atama: keybind ve getHotkey](../../rehberler/grafik/tus-atama.md)
- [Nabız kontrolü: ölen döngüyü yeniden başlatma](../../rehberler/zamanlama/nabiz-kontrolu.md)
- [Rekor, sayaç ve istatistik](../../rehberler/veri-saklama/rekor-ve-sayac.md)
- [Oyun iskeleti: durum, çizim, girdi](../../rehberler/oyunlar/oyun-iskeleti.md)
- [Gerçek zamanlı oyun döngüsü](../../rehberler/oyunlar/gercek-zamanli-dongu.md)
- [Oyun salonu: tek menüden çok oyun](../../rehberler/oyunlar/oyun-salonu.md)
