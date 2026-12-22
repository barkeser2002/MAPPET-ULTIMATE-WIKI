# BasEgdir.js — analiz

[← BasEgdir.js](index.md) · [← Master](../../wiki.md)

## Ne yapar
Etki açıkken `izle` fonksiyonu her tick yeniden zamanlanır, çevredeki oyuncu ve varlıkların yönünü sahibine çevirir, bakışlarını yavaş yavaş yere indirir ve güçlü yavaşlıkla yerlerinde tutar. Süre `SURE` ile ayarlanır; 0 yapılırsa elle kapatılana kadar sürer.

## Giriş noktaları
- [main()](main.md): etkiyi açar ya da kapatır.
- [kapat()](kapat.md): etkiyi anında durdurur.
- [izle()](izle.md): zamanlayıcının çağırdığı döngü; elle bağlanmaz.

## Ayarlar
- `YARICAP` (`30`): etki alani (blok)
- `SURE` (`200`): sure (tick, 20 = 1 saniye). 0 = sen kapatana kadar
- `BAS_ACI` (`75`): bas ne kadar egilsin (90 = tam yere, 0 = duz)
- `ARTIS` (`6`): her tickte kac derece egilsin (yavas egilme icin kucult)
- `DONDUR` (`1`): 1 = egilirken yerinde dondurur (yavaslik), 0 = kapali
- `GORUNUM_ARALIK` (`4`): gorsel cizim araligi (lag olursa artir)
- `DEBUG` (`1`): 1 = kac hedef bulundugunu bir kez yazar

## Dikkat
- Döngü scripti adıyla çağırır (`SCRIPT_ADI`). Panelde script başka adla kayıtlıysa bu değişken de değişmelidir.
- Yayınlanan kopyada gerçek oyuncu adları `OyuncuAdi` yer tutucusuyla değiştirildi; kendi adınızı yazın.

## İlgili rehberler
- [Aç/kapa döngüsü ve jeton](../../rehberler/zamanlama/ac-kapa.md)
