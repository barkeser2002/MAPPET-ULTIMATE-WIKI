# TypeScript tanım dosyası (mappet.d.ts)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](dts-4.md)

## Sınırlar ve dikkat edilecekler

- **Tanımlar build anındaki `docs.json` ile sınırlıdır.** Yeni bir API metodu eklendiğinde `docs.json` yeniden üretilmeli ve mod yeniden derlenmelidir. Belgede olmayan metot tamamlanmaz. 1.3.38'den eski sürümlerde `c.getStorage`, `c.httpGet`, `c.httpPost`, durumların `setExpiry` ve `getExpiry` metotları ile Athena arayüz metotları tanım dosyasında yoktur: editör bunları önermez ya da altını çizer, ama oyunda çalışırlar.
- **Elle düzenleme kaybolur.** Dosya her çalıştırmada üzerine yazılır. Başlık yorumu da bunu söyler.
- **Tip güvenliği sınırlıdır.** Minecraft sınıfları ve `Object`, `any` olur; `java.util.List` gibi koleksiyonlar `any[]` döner. Editör sadece belgelenmiş tipleri denetler.
- **Çalışma zamanı denetimi yoktur.** `.d.ts` yalnızca editör yardımıdır; script'i çalıştırmaz ve hata yakalamaz.
- **Dosya script klasöründe değildir.** Bkz. "Dosya yeri ve adı".
- **Komut sunucuda çalışır.** `config` klasörü, komutu çalıştıran tarafın (sunucu ya da istemci) klasörüne yazılır. Sunucu sahibinin dosyayı kendi bilgisayarına taşıması gerekir.
