# SSS: Zamanlama ve döngü sorunları

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 2/2 · [önceki](zamanlama-sorunlari.md)

## Zamanlanan fonksiyonda oyuncu "yok" çıkıyor

Zamanlanan çağrı, zamanlandığı andaki oyuncu nesnesini taşır. Oyuncu o arada çıkıp girdiyse eldeki nesne eskimiştir. Uzun gecikmelerde adı sakla ve oyuncuyu `c.getServer().getPlayer(ad)` ile yeniden bul ([hata avı H9](../calismalar/hata-avi/bayat-oyuncu.md)).

## Bekleme süresi sunucu açılınca bozuluyor

Süreyi tick sayarak ya da üst seviye değişkende tutuyorsan sunucu kapanınca kaybolur. Bitiş anını `Date.now()` ile hesaplayıp state'e yaz; gerçek saat sunucu kapalıyken de ilerler ([bekleme süresi](../rehberler/zamanlama/bekleme-suresi.md)).

## Saniyede bir çalışsın istiyorum ama gecikiyor

Kendini yineleyen döngüde `20` yerine `19` yaz. Zamanlanmış bir fonksiyonun içinden verilen süreye bir tick eklenir; `20` yazan döngü 21 tick'te bir döner ([döngüde bir eksik yaz](../kopya-kagidi/zamanlama-2.md)).

Tick süresi de sabit değildir: sunucu yüklüyken 20 tick bir saniyeden uzun sürer. Gerçek süre önemliyse (geri sayım, yarış süresi) geçen zamanı tick sayarak değil `Date.now()` farkıyla hesapla; döngü yalnızca ekranı yenilesin ([çalışma İ3](../calismalar/ileri/canli-menu.md)).

## Çok sayıda döngü sunucuyu yoruyor

Her oyuncu ve her nesne için ayrı döngü kurmak yerine tek döngü hepsini gezsin; liste boşalınca döngü kendini kapatsın ([çalışma İ4](../calismalar/ileri/tek-dongu.md), [nabız kontrolü](../rehberler/zamanlama/nabiz-kontrolu.md)).
