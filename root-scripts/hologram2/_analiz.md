# hologram2.js — analiz

[← hologram2.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
İzleyici modundaki oyuncu başkalarına görünmez; script bunun yerine her tick konumuna ve yönüne göre kendi morph'unu çizer. Kapatınca eski oyun modu ve morph geri gelir.

## Giriş noktaları
- [main()](main.md): gücü açar; açıkken tekrar çalıştırınca kapatır.

## Ayarlar
- `FRAME_TICKS` (`-1.0000000000000001`): hologramin kac tick'te bir yeniden cizilecegi
- `RANGE` (`64`): kac blok uzaktaki oyunculara gosterilsin

## Dikkat
- Saniyede 20 çizim yapar. Kasma olursa `FRAME_TICKS` değerini 2 yapın; dosyadaki değer yanlışlıkla eksi bırakılmış.

## İlgili rehberler
- [Döngü kurma: kendini yeniden zamanlama](../../rehberler/zamanlama/dongu-kurma.md)
- [Aç/kapa döngüsü ve jeton](../../rehberler/zamanlama/ac-kapa.md)
- [Morph oluşturma ve uygulama](../../rehberler/morph/morph-olusturma.md)
- [Hologram: dünyada geçici morph gösterme](../../rehberler/morph/hologram.md)
- [NBT okuma ve yazma](../../rehberler/java/nbt-okuma-yazma.md)
