# Güvenlik sertleştirme ayarları (Hardening) ve hazır ayarlar (Presets)

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 3/7 · [önceki](sertlestirme-2.md) · [sonraki](sertlestirme-4.md)

| Anahtar (dosyada) | Varsayılan | Kip / değerler | Ne yapar | Konsoldan | Yeniden başlatma |
|---|---|---|---|---|---|
| `ScriptIntegrity` | `log` | off / log / enforce | Script bütünlük listesi: panel dışından değişen ya da eklenen script. `log` çalıştırır ve bildirir; `enforce` onaylanana kadar çalıştırmaz. | evet | hayır |
| `ClientLink` | `on` | on / off | Dedike sunucuda istemciyle güvenli bağlantı (el sıkışma). `off` iken el sıkışma hiç başlamaz. Yaptırım yoktur. | evet | **evet** |
| `ClientRecheck` | `300` | 0 veya 60..3600 (saniye) | Güvenli bağlantıda el sıkışmanın tekrar yoklama aralığı. `0` kapatır. | evet | **evet** |
| `ServerAddresses` | boş liste | host:port listesi | Oyuncuların bağlandığı adresler. Boş değilse başka adres üzerinden gelen bağlantı bildirilir. | **hayır** (yalnız dosya) | — |
| `TrustUuids` | `auto` | auto / true / false | UUID'lerin kimliği kanıtlayıp kanıtlamadığı. `auto` sunucunun online-mode değerine bakar. BungeeCord arkasında elle `true`. Güvenilirken owner ve kullanıcı kayıtları ilk girişte UUID'ye sabitlenir. | evet | hayır |

Notlar:
- "Yeniden başlatma" sütunu `HardeningModes.RESTART` kümesinden gelir: `ScriptSandbox`, `ClientLink`, `ClientRecheck`. Bu üçü sunucu açılırken bir kez okunur; konsoldan değiştirilince yeni değer yeniden başlatmadan sonra geçerli olur ve komut bunu ayrıca bildirir (`security.hardening_restart`).
- Diğerleri her denetimde okunur (`SecurityHardening.jailMode` dahil), konsoldan değiştirince hemen geçerli olur.
- `ServerAddresses` `HardeningModes.KEYS` listesinde yoktur; `/mp security set` ile değiştirilemez.

## Komut: `/mp security set`

Sözdizimi (`CommandSecuritySet.getSyntax`):
