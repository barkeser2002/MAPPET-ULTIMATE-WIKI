# Doğrulanmış client ve güvenli bağlantı (sunucu sahibi)

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 6/7 · [önceki](dogrulanmis-client-5.md) · [sonraki](dogrulanmis-client-7.md)

## Dış eklentiye dinleyici (ClientVerification.setListener)

- Sınıf: `mchorse.mappet.api.security.ClientVerification` (`public final class`).
- İmza: `public static void setListener(BiConsumer<String, String> listener)`
- Parametreler: `(oyuncu adı, mesaj)`. Mesaj Türkçe, düz metindir.
- Son kayıt geçerlidir; `null` kaydı siler.
- Dinleyici hata fırlatırsa sessizce yutulur; oyun etkilenmez.
- Bildirilen olaylar: yeni cihaz, jar uyuşmazlığı, yanıt yok (el sıkışma ya da yoklama), geçersiz el sıkışma, aynı adın harf farklı oyuncusu, yabancı adres.
- Bu sınıfın adı ve `setListener(BiConsumer<String, String>)` imzası bir sözleşmedir (`AthenaGuardContractTest` bunu kontrol eder); değiştirilmemelidir.
- Ek sorgular: `isVerified(String)`, `jarDigest(String)`, `deviceFingerprint(String)` bilgi amaçlıdır ve yalnızca o anki oturum için geçerlidir.

```java
// Dış eklenti (Java) — dinleyici kaydı
ClientVerification.setListener((name, message) ->
{
    // Örnek: mesajı kendi kanalınıza iletin; yaptırım burada uygulanmaz
    System.out.println("[Denetim] " + name + ": " + message);
});
```

## Arayüz nasıl çalışır

Ayrı bir ekranı yoktur. Güvenlik panelinin **Kullanıcılar** sekmesinde bir kullanıcı seçince ayrıntılarda **Client (güvenli bağlantı)** satırı görünür. Satır, kullanıcının çevrimiçi olup olmadığını, bu oturumda doğrulanıp doğrulanmadığını, Mappet jar'ının sunucununkiyle aynı olup olmadığını (aynı, farklı ya da bilinmiyor) ve cihaz parmak izinin ilk 12 karakterini yazar. Güvenli bağlantı kapalıysa satır hiç gösterilmez. Panelden hiçbir ayar değiştirilemez.
