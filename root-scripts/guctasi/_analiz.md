# guctasi.js — analiz

[← guctasi.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Güçler ortak bir enerji havuzunu harcar, enerji zamanla yenilenir. Yumruk 1, yer parçalama 4, büyük patlama 20 saniye bekletir; yalnızca büyük patlama şarj olur (2,5 saniye). Işın ve aşırı güçlenme açılıp kapanır, açık kaldıkça enerji harcar. Panelden güç seçilir, ayarlar değiştirilir; güçler ayrı fonksiyonlarla tuşlara da bağlanabilir.

## Giriş noktaları
- [main()](main.md): paneli açar.
- [yumruk()](yumruk.md): güç yumruğu.
- [isin()](isin.md): güç ışını.
- [yerparcala()](yerparcala.md): yeri parçalar.
- [asiri()](asiri.md): aşırı güçlenmeyi açar; açıkken tekrar çalıştırınca kapatır.
- [nova()](nova.md): büyük patlama.
- [dur()](dur.md): süren gücü durdurur.
- [boot()](boot.md): isteğe bağlı oyuncu girişi tetikleyicisi.

## Ayarlar
- `CFG.yetkililer` (`[]`): boş = scripti çalıştıran herkes kullanır; isim yazarsan sadece onlar
- `CFG.enerji` (`true`): false = sınırsız enerji
- `CFG.yenilenme` (`4`): saniyede enerji
- `CFG.menzil` (`60`): ışın / hedefleme menzili (blok)
- `CFG.hasarCarpan` (`100`): tüm hasarlara uygulanan yüzde
- `CFG.arazi` (`false`): true: patlamalar blokları da yok eder
- `CFG.oyuncular` (`true`): oyunculara da hasar versin mi
- `CFG.isinHasar` (`14`): ışının her vuruşu (2 tick'te bir)

## Dikkat
- Arazi hasarı varsayılan olarak kapalıdır; açılırsa bloklar da kırılır.
- Oyunculara verilen hasar ve hasar çarpanı panelden değiştirilir.

## İlgili rehberler
- [Patlama, yıldırım ve hava](../../rehberler/efektler/patlama-ve-yildirim.md)
- [Küre, krater ve yayılan dalga](../../rehberler/bloklar/kure-ve-dalga.md)
