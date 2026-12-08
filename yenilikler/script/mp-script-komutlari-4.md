# /mp script komutları

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](mp-script-komutlari-3.md)

- Açıkken, dashboard dışında (metin düzenleyicide) değiştirilen bir unique script, bir sonraki çalıştırılışta diskten yeniden yüklenir ve konsola yazılır.
- Dosya zamanı en çok saniyede bir kontrol edilir.
- Hata sayısı bu yeniden yüklemede sıfırlanır.
- Global kütüphaneler (`globalLibrary`) bu yolla yeniden yüklenmez; onlar için `/mp script reload` gerekir. Bu durumda değişiklik algılanmaz.
- Silinmiş dosya yeniden yüklemeyi tetiklemez; çalışan kopya kalır.
- Dashboard'dan kaydetme (`save`) scripti zaten yeniden yükler ve hata kaydını sıfırlar (durdurulmuş script durdurulmuş kalır).

## Arayüz nasıl çalışır

Bu konu arayüz (GUI) değildir. Dashboard tarafında kaydetme ve durdurma davranışı yukarıdaki bölümlerde anlatılmıştır.

## Sınırlar ve dikkat edilecekler

- Durdurma bellekte tutulur. Sunucu yeniden başlayınca bütün scriptler yeniden çalışır ve hata sayıları sıfırlanır.
- `eval` (REPL dahil) durdurulmuş kontrolünü atlar. `exec` ise durdurulmuş scripti reddeder.
- `disable` yalnızca var olan scriptleri kabul eder; geçici (inline trigger, zamanlanmış fonksiyon) kimlikler otomatik durdurulamaz.
- Durdurulan script çağırdığı diğer scriptler de o çağrıda hata verir; zamanlanmış fonksiyonları durur.
- `reload *` tüm scriptlerin hata sayılarını ve durdurmalarını siler. Durdurulmuş script `reload` ile de yeniden çalışmaz; `enable` gerekir.
- `dts` dosyayı `config/mappet/` altına yazar, scriptler klasörüne değil (scripts klasöründeki her uzantısız olmayan dosya script sayılır).
- Oyuncuya gösterilen listeler 50 satırla sınırlıdır; tam liste için sunucu konsolu kullanılmalıdır.
