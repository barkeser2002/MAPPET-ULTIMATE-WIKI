# ezo10.js — analiz

[← ezo10.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Kullanan önce 7-8 blok yükselir, top içi dolu biçimde parçacıklarla çizilip büyür, sonra ağır bir hızla hedefe gider. Sahip dışındaki canlılar 1000 hasar alır.

## Giriş noktaları
- [main()](main.md): scripti çalıştıran tetikleyici (eşya, tuş ya da komut).

## Ayarlar
- `CONFIG.kaldırmaSure` (`52`): iki el kaldırma, yükselme & top büyüme süresi (tick)
- `CONFIG.kalkmaYukseklik` (`7.5`): 7-8 blok havaya kalkma
- `CONFIG.baslangicTopR` (`0.75`): ilk oluşan top yarıçapı
- `CONFIG.maxTopYaricap` (`6.5`): büyüyen içi dolu yeşil topun maksimum yarıçapı
- `CONFIG.firlatmaSure` (`20`): topun bloğa uçuş süresi (tick)
- `CONFIG.patlamaYaricapi` (`7.0`): patlama ve 1000 hasar yarıçapı
- `CONFIG.hasarMiktari` (`1000`): OyuncuAdi hariç patlamadakilere hasar
- `CONFIG.geriGelmeTick` (`200`): 10 saniye (200 tick) sonra blokları geri getir

## Dikkat
- Blok okuma ve yazma için Minecraft sınıflarını `Java.type` ile kullanır; Java erişimi kapalıysa çalışmaz.
- Yayınlanan kopyada gerçek oyuncu adları `OyuncuAdi` yer tutucusuyla değiştirildi; kendi adınızı yazın.

## İlgili rehberler
- [Bakılan bloğu ve boş noktayı bulma](../../rehberler/hedefleme/bakilan-blok.md)
