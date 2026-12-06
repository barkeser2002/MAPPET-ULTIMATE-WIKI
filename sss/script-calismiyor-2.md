# SSS: Script çalışmıyor

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 2/3 · [önceki](script-calismiyor.md) · [sonraki](script-calismiyor-3.md)

## Bende çalışıyor, başka oyuncuda çalışmıyor

- Yetki: `p.executeCommand` komutu oyuncunun kendi yetkisiyle çalıştırır; yetkili olmayan oyuncuda sessizce başarısız olur. `c.executeCommand` kullan ([komut çalıştırma](../rehberler/sohbet-ve-komut/komut-calistirma.md)).
- Kayıt: sende önceki denemelerden kalan state var, yeni oyuncuda yok. Boş kayıtla dene: `/mp state clear @s anahtar` ([hata avı H10](../calismalar/hata-avi/bos-json.md)).
- Ortak değişken: dosyanın en üstündeki `var` bütün oyuncular için tektir; son kullanan öncekinin değerini ezer ([hata avı H6](../calismalar/hata-avi/ortak-degisken.md)).

## Dün çalışıyordu, bugün çalışmıyor

- Scripti değiştirdiysen eski sürümün yazdığı kayıt yeni kodla uyuşmuyor olabilir ([çalışma İ6](../calismalar/ileri/veri-gocu.md)).
- Sunucu yeniden başladıysa üst seviye değişkenler ve `mappet.set` ile tutulanlar silinmiştir; döngüler de durmuştur ve yeniden başlatılmaları gerekir ([geçici bellek](../rehberler/veri-saklama/gecici-bellek.md)).
- Bir kütüphane scriptine bağlıysa onun adı ya da içindeki fonksiyon değişmiş olabilir ([ayar dosyası](../rehberler/temeller/ayar-dosyasi.md)).
