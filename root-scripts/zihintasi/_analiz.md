# zihintasi.js — analiz

[← zihintasi.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Kukla modunda hedef kullananla birlikte yürür ve onun baktığı yere bakar. Güçler enerji harcar; enerji bitince tutulan herkes serbest kalır.

## Giriş noktaları
- [main()](main.md): paneli açar.
- [kullan()](kullan.md): seçili gücü kullanır.
- [sonrakiGuc()](sonrakiGuc.md): sonraki güce geçer.
- [birak()](birak.md): tutulan hedefleri bırakır.
- [zihinGiris()](zihinGiris.md): oyuncu girişi tetikleyicisi.
- [zihinCikis()](zihinCikis.md): oyuncu çıkışı tetikleyicisi.
- [zihinAcil()](zihinAcil.md): herkesi serbest bırakır.
- [handler()](handler.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.

## Ayarlar
- `AYAR.kullanicilar` (`[]`): dolu ise sadece bu oyuncular (küçük harf). Boş = eşyaya sahip herkes
- `AYAR.korumali` (`[]`): zihin güçlerinden etkilenmeyecek oyuncular (küçük harf)
- `AYAR.yenilenmeSn` (`4`): saniyede dolan enerji
- `AYAR.maxTutma` (`2`): aynı anda kontrol/telekinezi/yanılsama altındaki kişi
- `AYAR.dongu` (`2`): döngü aralığı (tick)
- `AYAR.isinHasar` (`[0, 8, 16, 30]`): ışın hasarı (HP) seviye 1,2,3
- `AYAR.tasiMesafe` (`4.5`): telekinezide hedefin sana uzaklığı
- `AYAR.takipMesafe` (`2.6`): takip modunda hedef sana ne kadar uzak durur
- `AYAR.yaratici` (`false`): creative/spectator oyuncular etkilenebilsin mi

## Dikkat
- Panelde `zihin_tasi` adıyla kayıtlı olmalıdır.
- Önerilen bağlama: sağ tık kullan, sol tık sonraki güç, SHIFT ve sağ tık bırak.

## İlgili rehberler
- [Baktırma: bakışı çevirme ve kilitleme](../../rehberler/hareket/baktirma.md)
- [Çekme ve kanca](../../rehberler/hareket/cekme-ve-kanca.md)
- [Bakılan varlığı bulma: rayTrace](../../rehberler/hedefleme/bakilan-varlik.md)
- [Panel iskeleti: durum, çizim, işleyici](../../rehberler/sistemler/panel-iskeleti.md)
