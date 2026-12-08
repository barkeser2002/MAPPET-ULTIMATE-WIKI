# Doğrulanmış client ve güvenli bağlantı (sunucu sahibi)

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 1/7 · [sonraki](dogrulanmis-client-2.md)

Dedicated sunucuda, oyuncunun Mappet client'ının sunucunun jar'ıyla aynı olup olmadığını ve sunucuya gerçekten bağlı olduğunu doğrulayan güvenli bağlantıdır. Sunucu sahibi için bir bilgi kaynağıdır: kimi bildirir, kimseyi atmaz. Kullanıcı tarafında ise istemci, bağlandığı sunucunun kimliğini kayıtla karşılaştırır. Harita yapımcısı bu özelliği doğrudan kullanmaz; sunucu sahibi ayarlar ve konsolu/günlüğü izler.

## Ne yapar

| Adım | Ne olur |
|---|---|
| Giriş | Oyuncu sunucuya girince sunucu bir el sıkışma mesajı (challenge) gönderir. |
| El sıkışma | İki taraf sunucu kimliği (RSA-2048 `server_identity.key`), geçici anahtar ve nonce'larla ortak bir oturum anahtarı kurar. Kip: ECDH (P-256, her iki taraf destekliyorsa) yoksa RSA. |
| Sunucu kimliği | Client, sunucu anahtarının parmak izini `known_servers.json` içindeki adres kaydıyla karşılaştırır (client tarafı). |
| Jar özeti | Client kendi Mappet jar'ının SHA-256 özetini gönderir; sunucu kendi jar'ıyla karşılaştırır. |
| Cihaz kimliği | Client cihaz anahtarını (`~/.mappet/identity.key`) ile imzalar; sunucu parmak izini `known_devices.json`'a yazar. |
| Adres | Client'in bağlandığı adres el sıkışmanın içindedir; sunucunun kendi adreslerinden biri değilse uyarı üretilir. |
| Oturum anahtarı | Başarılı el sıkışmadan sonra oyuncuya özel bir oturum (`SessionSeal`) açılır. |
| Ses/doku mühürleme | Sunucu ses ve doku dosya listesi sayfalarını oturum anahtarıyla mühürler (`SecureSession.seal`). Client mühürü doğrular; uymazsa yalnızca günlüğe yazar ve sayfayı yine kullanır. |
