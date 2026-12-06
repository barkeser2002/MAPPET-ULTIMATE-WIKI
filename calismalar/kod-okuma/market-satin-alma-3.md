# Kod okuma K3: Marketten satın alma (codemanmarket.js)

[← Kod okuma](index.md) · [← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 3/4 · [önceki](market-satin-alma-2.md) · [sonraki](market-satin-alma-4.md)

5. 0-35 (ana envanter ve hızlı çubuk) ile 40 (öbür el). 36-39 zırh yuvalarıdır ve atlanır; başlıktaki nota göre eski sürümde eşya zırh yuvasına yerleşebiliyordu. `yerVar` yalnızca 0-35'e bakar: öbür el para için sayılır ama yeni eşya oraya konmaz.
6. Çünkü üçü de oyuncu adıyla anahtarlanmış tablolar: `SECIM[oyuncu]`. Tehlikeli olan, tek değeri bütün oyuncuların paylaşmasıydı. Kalıcı olmaları da gerekmiyor: hangi slotun seçili olduğu sunucu yeniden başlayınca unutulabilir. Başlıktaki not nedenini de söylüyor: state'e yazsaydı her tıklama bir state değişikliği olurdu.
7. Hayır. Scriptler sırayla çalışır: birinci oyuncunun `marketHandler` çağrısı bitmeden ikincininki başlamaz. Birincisi stoku 0 yapıp kaydeder; ikincisi `veriOku` ile 0'ı okur ve "stok tükendi" alır. Okuma ile yazma arasına `scheduleScript` girseydi ikisi de alabilirdi.

## Bu scriptten alınacaklar

- Değer aktaran her işlemde sıra: bütün denetimler, sonra geri alınamayan adım, sonra karşılığı, sonra kayıt.
- Oyuncunun gördüğü ile sunucunun bildiği ayrışabilir. İşlem anında ikisini karşılaştır.
- Kendi yazmadığın (ya da başka bir scriptle paylaştığın) veriyi her okuyuşta doğrula.

## Değiştir

1. Oyuncu başına günlük alım sınırı ekle: aynı üründen günde en çok 2 ([O3](../orta/gunluk-odul.md)'teki gün numarası).
2. Satın almaları sunucu state'inde son 50 kayıtlık bir deftere yaz: kim, ne, kaça, ne zaman.
3. Para birimini eşyadan [seviye sistemi](../projeler/seviye-sistemi.md) profilindeki bir sayıya çevir. Hangi üç fonksiyon değişir?
