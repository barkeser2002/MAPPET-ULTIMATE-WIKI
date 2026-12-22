# spawn.js — analiz

[← spawn.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Küre çarptığı yerde patlar ve üç boyu vardır. Ateş bakılan noktada sütunlar çıkarır, içindekiler yanar ve yavaşlar. Işın 1,5-3 saniye sürer, nişandaki ilk canlıda ya da blokta biter ve o noktaya kadar hattın yakınındaki canlılara hasar verir.

## Giriş noktaları
- [main()](main.md): paneli açar.
- [patlama()](patlama.md): Necroplasm küresini fırlatır.
- [ates()](ates.md): cehennem ateşini çıkarır.
- [isin()](isin.md): ölümcül ışını atar.
- [aura()](aura.md): aurayı açar ya da kapatır.
- [hsGiris()](hsGiris.md): oyuncu girişi tetikleyicisi.
- [hsCikis()](hsCikis.md): oyuncu çıkışı tetikleyicisi.
- [hsAcil()](hsAcil.md): herkesin etkilerini temizler.
- [handler()](handler.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.

## Ayarlar
- `AYAR.kullanicilar` (`[]`): dolu ise sadece bu oyuncular (kucuk harf). Bos = esyaya sahip herkes
- `AYAR.korumali` (`[]`): etkilenmeyecek oyuncular (kucuk harf)
- `AYAR.yenilenme` (`3`): saniyede dolan nekroplazma
- `AYAR.auraBakim` (`1.0`): aura acikken saniyede gider
- `AYAR.hasarAtes` (`[0, 3, 5, 8]`): her yarim saniyede
- `AYAR.hasarIsin` (`[0, 3, 5, 8]`): her 4 tickte
- `AYAR.rezervBaslangic` (`9999`): lore modu: baslangic necroplasm rezervi

## Dikkat
- Önerilen bağlama: sol tık küre, sağ tık ateş, SHIFT ve sağ tık ışın.
- Kostüm güçleri ayrı dosyadadır: [spawnpelerin](../spawnpelerin/index.md).

## İlgili rehberler
- [Parçacık çizgisi ve zincir](../../rehberler/efektler/parcacik-cizgisi.md)
- [Küre, krater ve yayılan dalga](../../rehberler/bloklar/kure-ve-dalga.md)
- [Hasar verme ve iyileştirme](../../rehberler/hasar/hasar-verme.md)
- [Panel iskeleti: durum, çizim, işleyici](../../rehberler/sistemler/panel-iskeleti.md)
