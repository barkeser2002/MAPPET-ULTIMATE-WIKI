# Güvenlik paneli, izinler ve oturum onayı

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 1/9 · [sonraki](guvenlik-paneli-2.md)

Güvenlik paneli, Mappet kontrol panelinin (dashboard) içindeki "Güvenlik" bölümüdür. Sunucu sahibi (owner) ve yetkili kullanıcılar, kimin neye erişebileceğini buradan yönetir. Hedef kitle: sunucu sahibi ve yöneticiler. Ayarlar `config/mappet_security.json` dosyasında tutulur.

## Nasıl kullanılır

- Önce **Güvenlik modu** açılmalıdır (Genel bakış sekmesi). Bu anahtar varsayılan olarak **kapalıdır**. Kapalıyken ya da sahip atanmamışken izinler uygulanmaz ve her op panele girebilir.
- Güvenlik modu açıkken panele girmek için kullanıcının `dashboard` izni olmalı (owner her zaman girer). Kara listedeki kullanıcı panele giremez.
- Güvenlik panelini panele giren herkes açabilir, ama `security_access` izni (ya da `admin`) olmayan kullanıcıya yalnızca Genel bakış, Sağlık ve Kılavuz sekmeleri açılır. Kullanıcı eklemek ve yetki değiştirmek için `admin` izni gerekir (ya da owner olmak).
- Sekmeler (`mappet.gui.security.*`):

| Sekme | Anahtar | İçerik |
|---|---|---|
| Genel bakış | `overview` | Durum, erişim, etkinlik özeti, **Güvenlik modu** anahtarı, sahip ve sahip UUID'si, yetkilendirme modeli, yapılandırma dosyası, denetim dosyaları |
| Kullanıcılar | `users` | Sol: kullanıcı listesi. Sağ: ayrıntılar (oturum, client, son işlem, notlar, verilen yetkiler) |
| Yetkiler | `permissions` | Sol: kullanıcı listesi. Sağ: yetki kutuları ve hazır ayarlar |
| Denetim | `audit` | Filtre, arama, dışa aktarma, sayfalama |
| Sağlık | `health` | Durum ve bütünlük raporu |
| Kılavuz | `guide` | Kurulum adımları |

- `incidents`, `matrix` ve `recent` sekmeleri kodda vardır ama gizlidir (`setVisible(false)`); panelde görünmez.
