# TypeScript tanım dosyası (mappet.d.ts)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 4/4 · [önceki](dts-3.md)

- Yöntem 1 (önerilen): script dosyasının başına `/// <reference path="mappet.d.ts" />` ekle. Lang dosyası bu satırın kullanılmasını ve `.d.ts` dosyasının script'in yanında olmasını söyler.
- Yöntem 2 (öneri): script klasörüne bir `jsconfig.json` koy. Böylece her `.js` dosyasında tanımlar ayrıca eklenmeden yüklenir:

```json
{
  "compilerOptions": { "checkJs": true, "target": "es5" },
  "include": ["*.js", "mappet.d.ts"]
}
```

Örnekler ES5 (Nashorn) ile yazılır: `var` ve `function`. `let` ve `const` yeni sürümde çalışır; ok fonksiyonu ve şablon dizesi kullanılmaz.

## Ayarlar ve komutlar

| Komut | Sözdizimi | Argüman | Açıklama |
|---|---|---|---|
| `/mp script dts` | `{l}{6}/{r}mp {8}script dts` | yok (0) | `config/mappet/mappet.d.ts` dosyasını yazar |

Komut `CommandScript` içinde kayıtlıdır. Üst komut `CommandMappet` yetki seviyesini `2` döndürür. Ayar anahtarı yoktur.

## Sınırlar ve dikkat edilecekler

- **Tanımlar build anındaki `docs.json` ile sınırlıdır.** Yeni bir API metodu eklendiğinde `docs.json` yeniden üretilmeli ve mod yeniden derlenmelidir. Belgede olmayan metot tamamlanmaz.
- **Elle düzenleme kaybolur.** Dosya her çalıştırmada üzerine yazılır. Başlık yorumu da bunu söyler.
- **Tip güvenliği sınırlıdır.** Minecraft sınıfları ve `Object`, `any` olur; `java.util.List` gibi koleksiyonlar `any[]` döner. Editör sadece belgelenmiş tipleri denetler.
- **Çalışma zamanı denetimi yoktur.** `.d.ts` yalnızca editör yardımıdır; script'i çalıştırmaz ve hata yakalamaz.
- **Dosya script klasöründe değildir.** Bkz. "Dosya yeri ve adı".
- **Komut sunucuda çalışır.** `config` klasörü, komutu çalıştıran tarafın (sunucu ya da istemci) klasörüne yazılır. Sunucu sahibinin dosyayı kendi bilgisayarına taşıması gerekir.
