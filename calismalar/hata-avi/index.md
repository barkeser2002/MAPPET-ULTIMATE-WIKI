# Çalışmalar: Hata avı

[← Çalışmalar](../index.md) · [← Master](../../wiki.md)

Parça 1/2 · [sonraki](index-2.md)

Her sayfada kısa, hatalı bir script ve oyunda görülen belirtisi var. Hatayı önce kendin bulmaya çalış: kodu oku, belirtiyi düşün, gerekirse ipucuna bak. Sonra nedeni ve düzeltilmiş hali gelir.

Hatalar uydurma değil: yüklenen scriptlerde ve efsane setlerinin eşyalarında gerçekten görülen türlerden seçildi. Çoğu tek oyuncuyla, tek yerde ve kaydı olan hesapla denendiğinde hiç görünmez; bu yüzden her sayfanın sonunda hatayı ortaya çıkaran deneme yolu da yazıyor.

## Hatalar

- [H1. Hiç çalışmayan script](es6-sozdizimi.md) (2 parça): Nashorn'un tanımadığı yeni JavaScript yazımı: let, const, ok fonksiyonu, şablon dizgisi
- [H2. Komut bloğundan çalışınca çöken script](ozne-yok.md) (2 parça): Özne yokken ya da oyuncu değilken çağrılan oyuncu yöntemleri
- [H3. Sunucuyu donduran bekleme](bekleyen-while.md) (2 parça): while ile süre beklemek neden bütün sunucuyu durdurur
- [H4. Kaybolan değer](deger-sirasi.md) (2 parça): setValue ile scheduleScript sırası; zamanlanan çağrı değerlerin kopyasını alır

- [H5. Hızlanan efekt](cift-dongu.md) (2 parça): Aç/kapa bayrağıyla yönetilen döngünün hızlı kapat-aç yapılınca ikiye katlanması
- [H6. Başkasının hedefine giden yetenek](ortak-degisken.md) (2 parça): Dosyanın en üstündeki değişken bütün oyuncular için ortaktır
- [H7. Diziye benzeyen liste](java-listesi.md) (2 parça): Java listesini JavaScript dizisi sanmak: filter, map, slice yoktur
- [H8. Yazarken gönderilen mesaj](her-tusta-handler.md) (2 parça): Handler her değişiklikte çağrılır; işi hangi bileşenin tetiklediğine bakmamak
