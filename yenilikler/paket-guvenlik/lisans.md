# Lisans sistemi (sunucu sahibi)

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 1/5 · [sonraki](lisans-2.md)

Mappet'i adanmış (dedicated) sunucuda çalıştıran sunucu sahibi, lisans anahtarını `config/mappet_license.json` dosyasına girer. Sunucu açılışta anahtarı lisans sunucusuna doğrular. Harita yapımcısı ve oyuncu için lisans ayrıca bir işlem gerektirmez.

## Nasıl kullanılır

1. Sunucuyu bir kez başlatın. Dosya yoksa `config/mappet_license.json` varsayılan değerlerle oluşturulur (`license_key` boş).
2. `config/mappet_license.json` içinde `license_key` alanına lisans anahtarını yazın.
3. İsteğe bağlı: sunucunuzun genel adresini `server_address` alanına yazın. Lisans IP'ye bağlıysa gereklidir (aşağıdaki tabloya bakın).
4. Sunucuyu yeniden başlatın.
5. Açılışta konsolda hata yoksa lisans kabul edilmiştir. Konsolda `[Mappet-License] license ok (...)` satırı görünür.
6. Doğrulama başarılı olursa `config/.mappet-license/` klasöründe `install.id` ve `cache.dat` yazılır. Bu klasörü silmeyin, silmek makine kimliğini ve çevrimdışı önbelleği sıfırlar.

Anahtar boşsa sunucu açılmaz.

## Script API

Yoktur. Lisans sistemi script tarafına açık değildir.

## Ayarlar ve komutlar

Ayar ekranında (McLib) değil, `config/mappet_license.json` dosyasında. Tüm alanlar sunucuda okunur; istemcide yalnızca `license_key` ve `server_address` dolaylı kullanılır.
