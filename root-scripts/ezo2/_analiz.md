# ezo2.js — analiz

[← ezo2.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
İnişi script yapmaz, oyuncu düşerken tetiklenir. Yere değince ya da 22 tick dolunca patlama gösterisi oynar, halkalar genişler ve 3,5 blok içindeki canlılar 60 hasar alıp itilir. Blok kırma varsayılan olarak kapalıdır (`kirmaYaricap: 0`); açılırsa bloklar 4 saniye sonra geri gelir.

## Giriş noktaları
- [main()](main.md): scripti çalıştıran tetikleyici (eşya, tuş ya da komut).

## Ayarlar
- `CONFIG.sahip` (`"OyuncuAdi"`): boş "" bırakırsan herkes kullanabilir
- `CONFIG.takipSure` (`22`): yere inene kadar partikül takip süresi (tick)
- `CONFIG.kirmaYaricap` (`0`): hafif blok kırımı (0 yaparsan hiç kırmaz)
- `CONFIG.restoreTick` (`80`): kırılan bloklar kaç tick sonra geri gelsin
- `CONFIG.hasar` (`60`): hafif çevre hasarı (0 = hasarsız)
- `CONFIG.geriItme` (`0.70`): hafif çevre itmesi

## Dikkat
- Yalnızca `sahip` değerindeki oyuncu kullanır; boş bırakılırsa herkes kullanır.
- Yayınlanan kopyada gerçek oyuncu adları `OyuncuAdi` yer tutucusuyla değiştirildi; kendi adınızı yazın.

## İlgili rehberler
- [Parçacık temelleri](../../rehberler/efektler/parcacik-temelleri.md)
- [Ses çalma](../../rehberler/efektler/ses-calma.md)
- [Küre, krater ve yayılan dalga](../../rehberler/bloklar/kure-ve-dalga.md)
