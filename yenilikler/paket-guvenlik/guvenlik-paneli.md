# Güvenlik paneli, izinler ve oturum onayı

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 1/9 · [sonraki](guvenlik-paneli-2.md)

Güvenlik paneli, Mappet kontrol panelinin (dashboard) içindeki "Güvenlik" bölümüdür. Sunucu sahibi (owner) ve yetkili kullanıcılar, kimin neye erişebileceğini buradan yönetir. Hedef kitle: sunucu sahibi ve yöneticiler. Ayarlar `config/mappet_security.json` dosyasında tutulur.

## Nasıl kullanılır

- Panele erişim: kullanıcının `dashboard` izni olmalı (owner her zaman girer). Kara listedeki kullanıcı panele giremez.
- Güvenlik sekmesine ancak `security_access` izni olan (ya da `admin`) kullanıcı erişir. Kullanıcı listesi ve yetki değiştirme için `security_manage_users` (ya da `admin`) gerekir.
- Sekmeler (`mappet.gui.security.*`):

| Sekme | Anahtar | İçerik |
|---|---|---|
| Genel bakış | `overview` | Durum, erişim, sahip ve sahip UUID'si, anahtar, yapılandırma dosyası, denetim dosyaları |
| Kullanıcılar | `users` | Sol: kullanıcı listesi. Sağ: ayrıntılar (oturum, client, son işlem, notlar, verilen yetkiler) |
| Yetkiler | `permissions` | Sol: kullanıcı listesi. Sağ: yetki kutuları ve hazır ayarlar |
| Denetim | `audit` | Filtre, arama, dışa aktarma, sayfalama |
| Sağlık | `health` | Durum ve bütünlük raporu |
| Kılavuz | `guide` | Kurulum adımları |

- `incidents`, `matrix` ve `recent` sekmeleri kodda vardır ama gizlidir (`setVisible(false)`); panelde görünmez.
