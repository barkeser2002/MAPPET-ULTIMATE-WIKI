# atraindash.js — analiz

[← atraindash.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Son kullanım zamanı oyuncunun state'inde tutulur. Süre dolmadıysa kalan saniye yazılır, dolduysa bakılan yöne atılma yapılır. 4 blok içindekileri savurma ve ekran yazısı için `getEntities` satırını `world.getEntities(x, y, z, 4)` biçimine çevirmek gerekir.

## Giriş noktaları
- [main()](main.md): scripti çalıştıran tetikleyici (eşya, tuş ya da komut).

## Dikkat
- Bekleme süresinin state ile nasıl yazıldığını görmek için kısa ve sade bir örnektir.

## İlgili rehberler
- [Script ayar dosyası (.js.json)](../../rehberler/temeller/ayar-dosyasi.md)
- [Bekleme süresi (cooldown)](../../rehberler/zamanlama/bekleme-suresi.md)
- [State temelleri](../../rehberler/veri-saklama/state-temelleri.md)
- [Yön hesapları: yaw, pitch ve vektörler](../../rehberler/hedefleme/yon-hesaplama.md)
- [Atılma ve fırlatma: setMotion](../../rehberler/hareket/atilma-ve-firlatma.md)
- [Komut çalıştırma](../../rehberler/sohbet-ve-komut/komut-calistirma.md)
