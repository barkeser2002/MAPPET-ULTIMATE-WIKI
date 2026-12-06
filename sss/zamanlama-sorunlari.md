# SSS: Zamanlama ve döngü sorunları

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 1/2 · [sonraki](zamanlama-sorunlari-2.md)

## Scripti çalıştırınca sunucu dondu

Kodda süre dolana kadar dönen bir `while` ya da çok büyük bir `for` vardır. Script bitene kadar sunucu başka hiçbir iş yapamaz: kimse hareket edemez, sohbet gelmez. Beklemek için döngü değil `c.scheduleScript` kullanılır ([hata avı H3](../calismalar/hata-avi/bekleyen-while.md)).

Büyük işi parçalara böl: her turda sınırlı sayıda blok ya da varlık işle, kalanını sonraki tura bırak ([küre ve dalga](../rehberler/bloklar/kure-ve-dalga.md)).

## Döngü kendi kendine durdu

- Bir turda hata çıktı. Hata o turu keser, fonksiyon kendini yeniden zamanlayamaz. Gövdeyi `try/catch` içine al ([hata yakalama](../rehberler/temeller/hata-yakalama.md)).
- Bitiş koşulu beklenmedik biçimde doğru oldu: oyuncu çıktı, state başka bir script tarafından silindi.
- Sunucu yeniden başladı. Zamanlanmış çağrılar kaydedilmez; döngüyü `server_load` ya da `player_login` tetikleyicisinde yeniden başlat.

## Efekt iki kat hızlı çalışıyor, mesajlar çift geliyor

Aynı döngü iki kez başlatılmıştır: oyuncu tuşa iki kez basmış ya da script hem tetikleyiciden hem elle çalışmıştır. Her başlatma kendi zincirini kurar ve hiçbiri ötekini bilmez. Çözüm başlatmadan önce "zaten çalışıyor mu" diye bakmak ya da jeton kullanmaktır ([hata avı H5](../calismalar/hata-avi/cift-dongu.md), [iptal jetonu](../teknikler/iptal-jetonu.md)).

## Zamanlanan fonksiyon değeri göremiyor

`c.setValue` çağrısı `c.scheduleScript` çağrısından sonra yapılmıştır. Zamanlama anında değerlerin kopyası alınır; sonradan yazılan kopyaya girmez ([hata avı H4](../calismalar/hata-avi/deger-sirasi.md)).
