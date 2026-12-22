# seismic.js — analiz

[← seismic.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Yarık sütun sütun açılır; her sütunda patlama sesi ve parçacığı oynar. Sütunların onarımı da açılış sırasıyla, kendi zamanında yapılır.

## Giriş noktaları
- [main()](main.md): yarığı açar.

## Ayarlar
- `MAX_LENGTH` (`120`): yarığın gidebileceği en fazla blok sayısı
- `DEPTH` (`62`): yarığın derinliği (blok)
- `STEP_DELAY` (`2`): yeni sütun her STEP_DELAY tick'te bir açılır (20 tick = 1 sn)
- `RESTORE_DELAY` (`15*20`): sütun, açıldıktan kaç tick sonra eski haline döner (15 sn)
- `LAUNCH_SIDE` (`8`): fırlatmadaki yatay (yarıktan uzaklaşma) güç
- `LAUNCH_UP` (`4`): fırlatmadaki dikey (yukarı) güç
- `DAMAGE` (`150`): damage() fonksiyonuna verilen hasar puanı

## Dikkat
- Dosyada `main` iki kez tanımlıdır: baştaki boş şablon etkisizdir, JavaScript sonuncusunu kullanır.
- Dosyadaki değerler çok büyüktür: 120 blok uzunluk ve 62 blok derinlik. Açıklamada yazan 20 ve 6 ile başlamanız önerilir. Ayrıca `setBlock` ve `playSound` parametreleri yanlış sıradadır; doğrusu `setBlock(durum, x, y, z)` ve `playSound(ad, x, y, z, ses, perde)`. Düzeltilmeden yarık açılmaz, yalnızca üstünde duranlar fırlar ve hasar alır.

## İlgili rehberler
- [Kır ve onar: geçici yıkım](../../rehberler/bloklar/kir-ve-onar.md)
- [Yön hesapları: yaw, pitch ve vektörler](../../rehberler/hedefleme/yon-hesaplama.md)
- [Atılma ve fırlatma: setMotion](../../rehberler/hareket/atilma-ve-firlatma.md)
