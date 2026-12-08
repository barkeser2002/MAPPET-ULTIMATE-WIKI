# Güvenlik paneli, izinler ve oturum onayı

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 5/9 · [önceki](guvenlik-paneli-4.md) · [sonraki](guvenlik-paneli-6.md)

| Ad | Yer | Tür | Varsayılan | Aralık / değerler | Kim |
|---|---|---|---|---|---|
| `Presets` | `mappet_security.json` | nesne | üç varsayılan preset | en çok 32 preset | sunucu (dosya) |

Bu ayarlar McLib ayar ekranında değildir. Panelden de değiştirilemez; `SessionTrust`, `ClientLink`, `ClientRecheck` ve `TrustUuids` istemciye gönderilmez.

| Komut | Kim çalıştırır | Açıklama |
|---|---|---|
| `/mp security owner` | yalnız sunucu konsolu | Mevcut owner adını, sabitli UUID'yi ve `TrustUuids` değerini gösterir |
| `/mp security owner <oyuncu>` | yalnız sunucu konsolu | Oyuncuyu owner yapar. Çevrimiçiyse ve UUID'ler güvenilirse UUID'sine sabitler. Önceki owner'a yalnız panel erişimi kalır |
| `/mp security set <anahtar> [değer]` | yalnız sunucu konsolu | Hardening ayarını gösterir ya da değiştirir |

`CommandSecurityOwner` konsol dışındaki göndericileri (oyuncu, komut bloğu, RCON) reddeder: `security.console_only`. Mappet kurulu değilse `security.unavailable`.

## Panel parolasının kaldırılması

- Panel parolası kaldırıldı. `security_manage_password` ("Parolayı yönet") izni artık hiçbir şey açmaz.
- İzin enum'da kalır çünkü kayıtlı `mappet_security.json` dosyaları onu adıyla okur ve AthenaGuard `values()` / `byId` kullanır.
- `grantAll` izni vermez, panelde gösterilmez, presetle verilmez.
- `PacketRequestSecurityData.password` alanı yalnız paket biçimi değişmesin diye durur; sunucu yok sayar.
- `SecurityUtils.canOpenDashboard(player, password)` parolayı kullanmaz. Panel açma kararı oturum onayı, kara liste ve `dashboard` iznine bağlıdır.
