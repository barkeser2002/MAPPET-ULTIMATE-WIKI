# simbiyotkubbe.js — analiz

[← simbiyotkubbe.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Güneşin örtülmesi, kararma ve fırtına aşamalı ilerler. Kubbe tek tuşla açılıp kapanır; sonradan giren oyuncular da etkilenir.

## Giriş noktaları
- [main()](main.md): paneli açar.
- [kubbeToggle()](kubbeToggle.md): kubbeyi panelsiz açar ya da kapatır.
- [kubbeGiris()](kubbeGiris.md): oyuncu girişi tetikleyicisi.
- [kubbeAcil()](kubbeAcil.md): her şeyi anında eski haline getirir.
- [handler()](handler.md): paneldeki tıklamaları işler; ayrıca bağlamak gerekmez.

## Ayarlar
- `AYAR.sahipler` (`[]`): gücü kullanabilecek oyuncular (küçük harf). Boş = eşyası olan herkes
- `AYAR.muaf` (`[]`): hasar ALMAYACAK oyuncular (küçük harf). Gücü açan kişi her zaman muaftır
- `AYAR.yaraticiMuaf` (`true`): creative / spectator oyuncular hasar almasın
- `AYAR.kararmaSn` (`10`): kararma sahnesi süresi (saniye)
- `AYAR.cozulmeSn` (`6`): kapanış sahnesi süresi (saniye)
- `AYAR.karanlikZaman` (`[0, 14500, 18000, 18000]`): seviye 1,2,3 için dünya saati
- `AYAR.hasarArtisi` (`true`): hasar zamanla %20/dk artar (en fazla x3)
- `AYAR.sesAralikSn` (`7`): ortam sesi aralığı (saniye)

## Dikkat
- Panelde `simbiyot_kubbe` adıyla kayıtlı olmalıdır.
- Bütün sunucuyu etkiler; hasarı ve muaf listesini açmadan önce ayarlayın.

## İlgili rehberler
- [Patlama, yıldırım ve hava](../../rehberler/efektler/patlama-ve-yildirim.md)
- [Hasar verme ve iyileştirme](../../rehberler/hasar/hasar-verme.md)
- [Panel iskeleti: durum, çizim, işleyici](../../rehberler/sistemler/panel-iskeleti.md)
- [Nabız kontrolü: ölen döngüyü yeniden başlatma](../../rehberler/zamanlama/nabiz-kontrolu.md)
