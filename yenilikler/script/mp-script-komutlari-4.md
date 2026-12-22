# /mp script komutları

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](mp-script-komutlari-3.md) · [sonraki](mp-script-komutlari-5.md)

- Açıkken, dashboard dışında (metin düzenleyicide) değiştirilen bir unique script, bir sonraki çalıştırılışta diskten yeniden yüklenir ve konsola yazılır.
- Dosya zamanı en çok saniyede bir kontrol edilir.
- Hata sayısı bu yeniden yüklemede sıfırlanır.
- Global kütüphaneler (`globalLibrary`) bu yolla yeniden yüklenmez; onlar için `/mp script reload` gerekir. Bu durumda değişiklik algılanmaz.
- Silinmiş dosya yeniden yüklemeyi tetiklemez; çalışan kopya kalır.
- Dashboard'dan kaydetme (`save`) scripti zaten yeniden yükler ve hata kaydını sıfırlar (durdurulmuş script durdurulmuş kalır).

## Arayüz nasıl çalışır

Bu konu arayüz (GUI) değildir. Dashboard tarafında kaydetme ve durdurma davranışı yukarıdaki bölümlerde anlatılmıştır.
