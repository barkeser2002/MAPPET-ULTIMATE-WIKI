# codemandeath.js — analiz

[← codemandeath.js](index.md) · [← Master](../../wiki.md)

Parça 1/3 · [sonraki](_analiz-2.md)

## Ne yapar
Ölen oyuncuyu öldüğü yerin 1000 blok üstünde, kör halde bekletir; süre dolunca öldüğü yere geri bırakır. İlk ölüm 1 dakika, sonraki her ölüm 1 dakika daha, en çok 10 dakika. Süre yalnızca oyuncu çevrimiçiyken akar; çıkış ya da yeniden başlatma hapsi bitirmez.

## Giriş noktaları
- [main()](main.md): `player_death`. Ölüm sayacını artırır, dönüş noktasını kaydeder, hapsi başlatır.
- [giris()](giris.md): `player_login`. Kalan süresi olan oyuncunun hapsini sürdürür; eski sürümün bitiş zamanı kaydını da okur.
- [cikis()](cikis.md): `player_logout`. Kalan süreyi kaydeder.
- [iptal()](iptal.md): oyuncuyu hapisten çıkarır, ölüm sayacına dokunmaz.
- [reset()](reset.md): oyuncunun sayacını ve hapsini sıfırlar.
- [resetall()](resetall.md): çevrimiçi herkes için aynısını yapar (`getAllPlayers()`).

## Ayarlar: `HAPIS_CFG`
- `yukseklikFarki` (1000): öldüğü yerin kaç blok üstünde tutulacağı.
- `baslangicDakika`, `eklenenDakika`, `maksimumDakika` (1, 1, 10): ceza süresi.
- `kilitKontrolTick` (2): konum kilidinin kaç tick'te bir denetleneceği.
- `kayitTick` (200): kalan sürenin kaç tick'te bir kaydedileceği.
- `guvensizOlum`: lav, boşluk, boğulma gibi hasar türleri. Bunlarda ölüm yerine değil doğma noktasına dönülür.
- `titleGoster`, `gtaGecisEfekti`: ekran yazısı ve dönüşteki geçiş efekti.

## Veri
Kayıtlar sunucu state'inde `<anahtar>_<uuid>` adıyla durur ([sSet()](sSet.md), [sGet()](sGet.md)); eski sürümden kalan oyuncu state'i yalnızca okunur. Anahtarlar: `olum_hapis_sayisi`, `olum_hapis_kalan` (ms), `olum_hapis_don` ("x,y,z,boyut"), `olum_hapis_dakika`. Süren hapisler bellekteki `AKTIF` tablosundadır (oyuncu adı → durum).
