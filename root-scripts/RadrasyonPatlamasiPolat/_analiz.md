# RadrasyonPatlamasiPolat.js — analiz

[← RadrasyonPatlamasiPolat.js](index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](_analiz-2.md)

## Ne yapar
Yarıçap en fazla 50 blok olabilir. Çukur daire biçimindedir ve kenarlara doğru sığlaşır. Hasar "Patlat" butonuna basıldığı anda bir kez verilir ve yarıçap büyüdükçe artar: 30 blok ve altında 500, 50 blokta 800. Alandakiler 15 saniye boyunca zehirlenir.

## Giriş noktaları
- [main()](main.md): yarıçap penceresini açar.
- [guiHandler()](guiHandler.md): "Patlat" butonunu işler.
- [dongu()](dongu.md): yıkımı ve parçacıkları adım adım yürütür.

## Ayarlar
Dosyada açıklamalı 18 ayar var; ilk 14 tanesi:
- `YETKILILER` (`[]`): Boş = HERKES kullanabilir. Sınırlamak için isim ekle: ["oyuncuadi"] (küçük harf)
- `MUAF` (`["OyuncuAdi"]`): Bu isimdekilere HİÇBİR ETKİ OLMAZ: hasar, zehir, yazı, olay komutu, ses (büyük/küçük harf fark etmez)
- `SURE_SN` (`15`): Etki süresi (saniye)
- `HASAR_30` (`500`): 30 blok (ve altı) yarıçapta alınan hasar
- `HASAR_50` (`800`): 50 blok yarıçapta alınan hasar (arası orantılı artar)
- `HASAR_ARALIK_SN` (`0`): 0 = hasar SADECE patlama anında BİR KEZ | 1 = her saniye tekrar (eski davranış) | 2 = 2 sn'de bir ...
- `SAHIBE_HASAR` (`true`): true: patlatan kişi de alandaysa hasar/zehir alır
- `DERINLIK` (`5`): Çukur derinliği: merkezde ~5, kenarlarda rastgele daha sığ
- `YUKSEK_UST` (`8`): Zeminin kaç blok YUKARISI da patlasın (ağaç, bina, tepe...)
- `SES_HACIM` (`10`): TNT sesi şiddeti (1 = normal, 10 = çok uzaktan duyulur)
- `PARCACIK_YUKSEK` (`4`): Yeşil parçacıkların yerden yüksekliği (blok)
- `OLAY_KOMUTU` (`"mp event trigger @s Bayiltma3"`): Bölgedeki herkes için çalışır (op gerekmez, script çalıştırır)
- `ZEHIR_SEVIYE` (`0`): 0 = Zehir I
