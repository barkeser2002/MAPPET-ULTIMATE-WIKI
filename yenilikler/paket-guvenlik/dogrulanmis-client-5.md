# Doğrulanmış client ve güvenli bağlantı (sunucu sahibi)

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 5/7 · [önceki](dogrulanmis-client-4.md) · [sonraki](dogrulanmis-client-6.md)

## Sunucuda bilinen cihazlar (KnownDevices)

- Dosya: `config/mappet/known_devices.json` (sunucu). İçerik: `oyuncu adı -> cihaz parmak izleri` (en yeni başta).
- İsim başına en fazla **3** cihaz tutulur (`KnownDevices.MAX_PER_NAME`).
- Sonuç üç türdür:
  - `FIRST`: bu isim için ilk kayıt (sessiz).
  - `KNOWN`: bu cihaz daha önce görüldü (sessiz).
  - `NEW`: isim için kayıtlı başka cihazlar var, bu yeni (`[Mappet-Link]` bildirimi ve "yeni cihaz" olayı).
- Yalnızca bildirim içindir; hiçbir girişi engellemez. Yazılamazsa log yazar, oturum yine açılır.

## Anahtar dosyalarının yerleri

| Dosya | Taraf | Konum | Ne için |
|---|---|---|---|
| `server_identity.key` | sunucu | `config/mappet/` | Sunucu kimliği (RSA-2048). Parmak izi açılışta konsola yazılır. Bozuk dosya sessizce yenilenmez; hata verir ve bu açılışta güvenli bağlantı kapalı kalır. |
| `known_devices.json` | sunucu | `config/mappet/` | Görülen cihaz parmak izleri. |
| `identity.key` | client | `~/.mappet/` (kullanıcının ev klasörü) | Cihaz anahtarı (EC P-256; ECDH yoksa RSA-2048). Yalnızca "yeni cihaz" bildirimi için. Okunamazsa cihazsız devam eder. |
| `known_servers.json` | client | `config/mappet/` | İstemcinin tanıdığı sunucular. |

Anahtar dosyaları metin biçimindedir (`algorithm:`, `private:`, `public:`, Base64). Sunucu kimliği ve cihaz anahtarı yedeklenebilir. `server_identity.key` silinirse sunucu yeni bir kimlik üretir ve daha önce bağlanmış bütün istemciler "sunucu değişti" uyarısı görür. Oyuncunun `identity.key` dosyası silinirse yalnızca sunucuda "yeni cihaz" bildirimi çıkar.
