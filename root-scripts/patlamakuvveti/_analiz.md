# patlamakuvveti.js — analiz

[← patlamakuvveti.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Tetikleyen varlığın konumu başlangıçta kaydedilir. Patlamada 10 blok yarıçaptaki bloklar kimlik ve meta olarak saklanıp silinir, bekleme dolunca yerlerine konur.

## Giriş noktaları
- [main()](main.md): geri sayımı başlatır.
- [doSonicClap()](doSonicClap.md): patlamayı yapar.
- [restoreBlocks()](restoreBlocks.md): blokları geri koyar.

## Ayarlar
- `RADIUS` (`10`): Patlamanın / kırılan blokların yarıçapı (blok)
- `DAMAGE` (`5`): Canlılara verilecek hasar (can puanı, 1 kalp = 2 HP)
- `CLAP_DELAY` (`40`): 2 saniye = 40 tick (script başından itibaren)
- `RESTORE_DELAY` (`100`): 20 saniye = 400 tick (script başından itibaren)
- `KNOCKBACK` (`115`): Merkezden dışa itme kuvveti
- `AFFECT_CASTER` (`false`): true yaparsan patlamayı başlatan entity de hasar/itme alır

## Dikkat
- Sandık gibi içerikli blokların içindekiler saklanmaz.
- Yalnızca öne doğru çalışan sürümü: [soniclap](../soniclap/index.md).
- Baştaki açıklama eski değerleri anlatır; geçerli olanlar ayarlardaki değerlerdir.

## İlgili rehberler
- [Kır ve onar: geçici yıkım](../../rehberler/bloklar/kir-ve-onar.md)
- [Hasar verme ve iyileştirme](../../rehberler/hasar/hasar-verme.md)
- [Gecikmeli çalıştırma: scheduleScript](../../rehberler/zamanlama/gecikmeli-calistirma.md)
