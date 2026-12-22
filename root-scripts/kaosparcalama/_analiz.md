# kaosparcalama.js — analiz

[← kaosparcalama.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Kavrama, kopma, yere çarpma, yerde kalma ve toparlanma aşamalarından oluşur. Kopma sırasında baş, gövde, kollar ve bacaklar ayrı parçalar olarak görünür. Kopma bitmeden `kullan` yeniden çalıştırılırsa kalan süre atlanır ve hemen yere çarpmaya geçilir.

## Giriş noktaları
- [main()](main.md): büyü, ayarlar ve rehber sekmeli paneli açar.
- [kullan()](kullan.md): bakılan hedefi parçalamaya başlar.
- [birak()](birak.md): hedefi toparlayıp bırakır.
- [kaosGiris()](kaosGiris.md): oyuncu girişi tetikleyicisi.
- [kaosAcil()](kaosAcil.md): herkesi anında serbest bırakır.
- [handler()](handler.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.

## Ayarlar
- `AYAR.kullanicilar` (`[]`): dolu ise sadece bu oyuncular (küçük harf). Boş = eşyaya sahip herkes
- `AYAR.korumali` (`[]`): etkilenmeyecek oyuncular (küçük harf)
- `AYAR.menzil` (`25`): baktığın hedefe en fazla mesafe
- `AYAR.beklemeMs` (`6000`): iki büyü arası bekleme
- `AYAR.kavramaSn` (`1.6`): kavrama sahnesi
- `AYAR.carpmaSn` (`0.9`): yere çarpma sahnesi
- `AYAR.toparlaSn` (`1.4`): parçaların geri birleşmesi
- `AYAR.kaldirma` (`1.5`): hedef ne kadar yukarı kalkar (blok)
- `AYAR.aciHasar` (`1.0`): kopma sırasında saniyede HP (öldürmez)
- `AYAR.maxEs` (`2`): aynı anda parçalanabilecek kişi
- `AYAR.yaratici` (`false`): creative/spectator oyuncular etkilenebilsin mi
- `AYAR.dongu` (`2`): döngü aralığı (tick)

## Dikkat
- Önerilen bağlama: sağ tık kullan, SHIFT ve sağ tık bırak.

## İlgili rehberler
- [Hologram: dünyada geçici morph gösterme](../../rehberler/morph/hologram.md)
- [Dondurma: konum ve bakış kilidi](../../rehberler/hareket/dondurma.md)
- [Parçacık çizgisi ve zincir](../../rehberler/efektler/parcacik-cizgisi.md)
- [Panel iskeleti: durum, çizim, işleyici](../../rehberler/sistemler/panel-iskeleti.md)
