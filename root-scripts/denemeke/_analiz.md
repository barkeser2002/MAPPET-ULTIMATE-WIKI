# denemeke.js — analiz

[← denemeke.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Döngü her tick canı ve vurulma durumunu denetler. Vuruş algılanınca can en yükseğe doldurulur ve oyuncu sırayla bir sağa bir sola 3 blok ışınlanır. Üst üste açıp kapatınca eski döngü kendini bitirir.

## Giriş noktaları
- [main()](main.md): gücü açar; açıkken tekrar çalıştırınca kapatır.

## Dikkat
- Yalnızca `OYUNCU_ADI` değerindeki oyuncu için çalışır.
- Yayınlanan kopyada gerçek oyuncu adları `OyuncuAdi` yer tutucusuyla değiştirildi; kendi adınızı yazın.

## İlgili rehberler
- [Oyuncuya mesaj gönderme](../../rehberler/temeller/mesaj-gonderme.md)
- [Aç/kapa döngüsü ve jeton](../../rehberler/zamanlama/ac-kapa.md)
- [Bekleme süresi (cooldown)](../../rehberler/zamanlama/bekleme-suresi.md)
- [Yön hesapları: yaw, pitch ve vektörler](../../rehberler/hedefleme/yon-hesaplama.md)
- [Atılma ve fırlatma: setMotion](../../rehberler/hareket/atilma-ve-firlatma.md)
- [Kaçınma: vurulunca yana sıçrama](../../rehberler/hasar/kacinma.md)
- [Minecraft nesnelerine doğrudan erişim](../../rehberler/java/minecraft-nesneleri.md)
