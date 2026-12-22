# Script motoru: Nashorn'a giriş

[← Nashorn script motoru](index.md) · [← Master](../wiki.md)

Parça 3/5 · [önceki](motor-2.md) · [sonraki](motor-4.md)

- Mod geliştiricileri `RegisterScriptVariablesEvent.register(anahtar, değer)` ile kendi globallerini ekleyebilir. Bu olay her script başlatılmadan önce yayınlanır (`Script.registerScriptVariables`).
- Motor, `engine` ve `context` globallerini `ScriptSanitizer` içinde kilitler; script bunları okuyamaz ve değiştiremez.

## Yaşam süresi: global değişkenler korunur mu?

Bu konu iki tür script arasında farklıdır. Ayar `Unique` bayrağıyla yapılır.

- **Unique script (tekil):** Motor bir kez kurulur ve `ScriptManager.uniqueScripts` içinde tutulur. Top-level `var` değişkenleri ve fonksiyonlar çağrılar arasında kalır. Bir sonraki çağrıda motor yeniden kurulmaz.
- **Unique olmayan script:** Her çağrıda dosyadan yeniden yüklenir ve yeni bir motor kurulur. Önceki çağrıdaki değişkenler kalmaz.
- Tekil bir script şu durumlarda sıfırlanır: `/mp script reload`, scriptin kaydedilmesi, sunucunun yeniden başlaması ve (`scripts.reload_on_change` açıksa) dosyanın dışarıdan değiştirilmesi.
- **Global kütüphane** (`GlobalLibrary`) bayrağı olan script, diğer tüm scriptlerin başına eklenir. Scriptin kendi `Libraries` listesi ise yalnız o scripte ek kütüphane ekler. Kütüphaneyi kaydetmek, onu kullanan benzersiz scriptleri yeniden başlatmaz; değişikliği almaları için `/mp script reload *` yaz.
- `require('ad')` yalnız metin sabiti ile çağrılabilir ve `scripts.allow_require` ayarıyla açılır/kapanır (ayar okunamıyorsa açık kabul edilir). Modül, script başlamadan önce dosyadan okunur ve scriptin başına eklenir.
- REPL motoru oyuncuya özeldir: oyuncu çıkana kadar değişkenler kalır (`clearRepl`). Sunucu konsolu (`server`) için ayrı bir motor vardır.
