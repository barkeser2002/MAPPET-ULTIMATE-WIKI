# ezo10.js — analiz

[← ezo10.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Kullanan yaklaşık 2,6 saniyede yerden 7,5 blok yükselirken top içi dolu biçimde parçacıklarla çizilip büyür, ardından 1 saniyede hedefe gider. Patlama noktasının 8,5 blok çevresindeki, `sahip` dışındaki canlılar 1000 hasar alır.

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
- Dosyada geçen `Math.cbrt` Nashorn'da (ES5) yoktur; `Math.pow(x, 1 / 3)` ile değiştirilmezse top çizilirken hata oluşur ve sahne ilk adımda durur. Blokları kırıp geri koymak için Minecraft sınıflarını `Java.type` ile kullanır; Java erişimi kapalıysa bloklar kırılmaz. Onarımda blokların renk ve yön bilgisi geri gelmez.
- Yayınlanan kopyada gerçek oyuncu adları `OyuncuAdi` yer tutucusuyla değiştirildi; kendi adınızı yazın.

## İlgili rehberler
- [Bakılan bloğu ve boş noktayı bulma](../../rehberler/hedefleme/bakilan-blok.md)
