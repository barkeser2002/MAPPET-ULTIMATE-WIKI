# Güvenlik paneli, izinler ve oturum onayı

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 9/9 · [önceki](guvenlik-paneli-8.md)

## Nasıl kullanılır: kurulum adımları

1. Sunucuyu açın. `config/mappet_security.json` oluşur.
2. Owner'ı konsoldan belirleyin: `/mp security owner <oyuncu>`. Owner'ın UUID'si, UUID'ler güvenilirse (`TrustUuids`) ilk girişinde sabitlenir (`MappetSecurity.pinOnLogin`).
3. Owner panele girer, Kullanıcılar sekmesinden kişi ekler (`+`).
4. Yetkiler sekmesinde hazır ayar ya da kutularla yetki verir. Kaydet (`SAVE`) ile kaydeder.
5. Gerekirse `Hardening > SessionTrust` değerini `enforce` yapın. Bu, AthenaGuard gibi bir giriş eklentisi kuruluysa anlamlıdır.

## Sınırlar ve dikkat edilecekler

- Owner'ı panelden değiştiremezsiniz. Kilitlenirseniz tek çıkış sunucu konsolu komutudur.
- Kara liste, hazır ayar uygulanınca kaldırılır.
- Presetler dosyadan okunur. Panelden yeni preset oluşturulamaz.
- `SessionTrust` kayıtlıyken eklenti kapanırsa yetkili işlemler kapanır; bu kasıtlıdır.
- `ClientLink` kapalıysa client el sıkışması hiç başlamaz; panelde client satırı da görünmez.
- Denetim dosyaları günlük 8 MB ile sınırlıdır; sınır dolunca o gün yazılmaz.
