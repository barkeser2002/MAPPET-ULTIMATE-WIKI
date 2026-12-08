# Lisans sistemi (sunucu sahibi)

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](lisans-3.md) · [sonraki](lisans-5.md)

| Neden kodu | Anlamı |
|------------|--------|
| `no_license_key` | `config/mappet_license.json` içinde `license_key` yok |
| `no_response` | Lisans sunucusu yanıt vermedi |
| `bad_signature` / `bad_encoding` | Yanıt lisans anahtarıyla imzalı değil |
| `nonce_mismatch` | Yanıt başka bir isteğe ait |
| `server_mismatch` / `offline_server_mismatch` | Lisans başka bir `server_address` için |
| `key_mismatch`, `hwid_mismatch`, `key_missing`, `hwid_missing` | Yanıt başka anahtar/makine için ya da eksik |
| `expired` | Lisans süresi dolmuş |
| `invalid_license` | Lisans sunucusu bu anahtarı tanımıyor |
| `license_revoked` / `license_suspended` / `license_expired` | Lisans iptal / askıda / süresi dolmuş |
| `ip_not_allowed` | Lisans bu `server_address` için izinli değil |
| `server_ip_required` | Lisans sunucusu `server_address` istiyor |
| `hwid_required` | Makine kimliği gerekli |
| `activation_limit` | Lisans çok fazla makinede etkin |
| `bad_request` | İstek biçimi reddedildi |
| `offline_no_cache` | Lisans sunucusu ulaşılamıyor ve önbellek yok |
| `offline_bad_cache` | Önbellek bozuk |
| `offline_grace_expired` | `grace_days` aşıldı |
| `offline_clock_rollback` | Sistem saati son başlangıçtan geri |
| `offline_clock_behind_issue` | Sistem saati önbellekteki yanıttan geri |
| `offline_no_issued_at` | Önbellekte `issued_at` yok |

`offline_` önekli nedenler konsolda "(offline, from the cached answer)" ekiyle açıklanır.
