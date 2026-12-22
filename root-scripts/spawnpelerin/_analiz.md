# spawnpelerin.js — analiz

[← spawnpelerin.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Zincir canlıya vurursa onu çeker, yüzeye vurursa kullananı oraya fırlatır. Dikenler çevreye hasar verir, kanatlar havaya kaldırır, silah üç mermilik seri atar.

## Giriş noktaları
- [main()](main.md): paneli açar.
- [kostum()](kostum.md): kostümü çağırır ya da dağıtır.
- [kullan()](kullan.md): seçili formun gücünü kullanır.
- [sonrakiForm()](sonrakiForm.md): sonraki forma geçer.
- [leGiris()](leGiris.md): oyuncu girişi tetikleyicisi.
- [leCikis()](leCikis.md): oyuncu çıkışı tetikleyicisi.
- [leAcil()](leAcil.md): herkesin etkilerini temizler.
- [handler()](handler.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.

## Ayarlar
- `AYAR.kullanicilar` (`[]`): dolu ise sadece bu oyuncular (kucuk harf). Bos = esyaya sahip herkes
- `AYAR.korumali` (`[]`): etkilenmeyecek oyuncular (kucuk harf)
- `AYAR.yenilenme` (`4`): saniyede dolan nekroplazma
- `AYAR.kostumBakim` (`1.0`): kostum acikken saniyede gider
- `AYAR.dongu` (`2`): dongu araligi (tick)
- `AYAR.maliyet` (`[15, 25, 15, 18]`): form sirasi: zincir, diken, kanat, silah

## Dikkat
- Önerilen bağlama: sağ tık kullan, sol tık sonraki form.
- Enerji güçleri: [spawn](../spawn/index.md).

## İlgili rehberler
- [Çekme ve kanca](../../rehberler/hareket/cekme-ve-kanca.md)
- [Atılma ve fırlatma: setMotion](../../rehberler/hareket/atilma-ve-firlatma.md)
- [Parçacık çizgisi ve zincir](../../rehberler/efektler/parcacik-cizgisi.md)
- [Panel iskeleti: durum, çizim, işleyici](../../rehberler/sistemler/panel-iskeleti.md)
