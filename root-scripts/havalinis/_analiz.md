# havalinis.js — analiz

[← havalinis.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Ayağın altında blok varsa çalışır. 6 blok yarıçapta yarıklar açılır, canlılar 20 hasar alır, kaldırılan bloklar kaydedilir ve `guaRestore` ile geri konur.

## Giriş noktaları
- [main()](main.md): patlamayı başlatır.
- [guaRestore()](guaRestore.md): yarıkları kapatır.

## Ayarlar
- `CFG.RADIUS` (`6`): etki yaricapi (blok)
- `CFG.TNT_POWER` (`1.0`): patlama gucu
- `CFG.DAMAGE` (`20.0`): canlilara hasar
- `CFG.RESTORE_TICKS` (`200`): 10 saniye = 200 tick
- `CFG.CRACK_DEPTH_MAX` (`1`): yarigin merkezdeki derinligi
- `CFG.CRACK_BRANCHES` (`2`): merkezden cikan catlak kolu sayisi
- `CFG.COOLDOWN_TICKS` (`60`): oyuncu basina bekleme (3 sn), 0 = kapali
- `CFG.HURT_CASTER` (`false`): kullanan oyuncu da hasar alsin mi

## Dikkat
- Dosyada `main` iki kez tanımlıdır: baştaki boş şablon etkisizdir, JavaScript sonuncusunu kullanır.
- `gua-toprakbukme` adıyla kayıtlı olmalıdır.
- Baştaki açıklama eski değerleri anlatır; geçerli olanlar ayarlardaki değerlerdir.

## İlgili rehberler
- [Parçacık temelleri](../../rehberler/efektler/parcacik-temelleri.md)
- [Patlama, yıldırım ve hava](../../rehberler/efektler/patlama-ve-yildirim.md)
- [Blok okuma ve koyma](../../rehberler/bloklar/blok-okuma-ve-koyma.md)
- [Kır ve onar: geçici yıkım](../../rehberler/bloklar/kir-ve-onar.md)
- [Hasar verme ve iyileştirme](../../rehberler/hasar/hasar-verme.md)
