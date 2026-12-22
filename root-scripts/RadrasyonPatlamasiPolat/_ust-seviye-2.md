# RadrasyonPatlamasiPolat.js — üst seviye kod

[← RadrasyonPatlamasiPolat.js](index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](_ust-seviye.md) · [sonraki](_ust-seviye-3.md)

```javascript
var YETKILILER = [];             // Boş = HERKES kullanabilir. Sınırlamak için isim ekle: ["oyuncuadi"] (küçük harf)
var MUAF = ["OyuncuAdi"];             // Bu isimdekilere HİÇBİR ETKİ OLMAZ: hasar, zehir, yazı, olay komutu, ses (büyük/küçük harf fark etmez)
var MAX_YARICAP = 50;
var VARSAYILAN_YARICAP = 30;
var SURE_SN = 15;                // Etki süresi (saniye)
var HASAR_30 = 500;              // 30 blok (ve altı) yarıçapta alınan hasar
var HASAR_50 = 800;              // 50 blok yarıçapta alınan hasar (arası orantılı artar)
var HASAR_ARALIK_SN = 0;         // 0 = hasar SADECE patlama anında BİR KEZ | 1 = her saniye tekrar (eski davranış) | 2 = 2 sn'de bir ...
var SAHIBE_HASAR = true;         // true: patlatan kişi de alandaysa hasar/zehir alır
var DERINLIK = 5;                // Çukur derinliği: merkezde ~5, kenarlarda rastgele daha sığ
var YUKSEK_UST = 8;              // Zeminin kaç blok YUKARISI da patlasın (ağaç, bina, tepe...)
var SES_HACIM = 10;              // TNT sesi şiddeti (1 = normal, 10 = çok uzaktan duyulur)
var PARCACIK_YUKSEK = 4;         // Yeşil parçacıkların yerden yüksekliği (blok)
var OLAY_KOMUTU = "mp event trigger @s Bayiltma3"; // Bölgedeki herkes için çalışır (op gerekmez, script çalıştırır)
var EKRAN_YAZI = "RADYASYON BASLATILDI";
var ZEHIR_SEVIYE = 0;            // 0 = Zehir I
var ADIM_TICK = 2;               // Döngü sıklığı (tick)
var TARAMA_BUTCESI = 1500;       // Her döngüde taranacak/geri konacak blok sayısı (lag için)
var PARCACIK_ALAN = 28;          // Her döngüde alana saçılan yeşil parçacık sayısı
```
