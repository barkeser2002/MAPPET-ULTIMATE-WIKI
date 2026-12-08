# Doğrulanmış client ve güvenli bağlantı (sunucu sahibi)

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 3/7 · [önceki](dogrulanmis-client-2.md) · [sonraki](dogrulanmis-client-4.md)

## Ayarlar ve komutlar

Ayarlar `config/mappet_security.json` > `Hardening` altındadır. Bu üç anahtar McLib ayar ekranında **değildir**.

| Yol | Tür | Varsayılan | Aralık / değerler | Nerede | Not |
|---|---|---|---|---|---|
| `Hardening > ClientLink` | metin | `on` | `on`, `off` (yalnız `off` kapatır; başka her değer `on` sayılır) | sunucu | Değişiklik yeniden başlatmada geçerli. Client'a gönderilmez, panelden değiştirilemez. |
| `Hardening > ClientRecheck` | tam sayı | `300` | `0` (kapatır) veya `60`–`3600` saniye; aralık dışı değerler kıstırılır | sunucu | Yeniden başlatmada geçerli. |
| `Hardening > ServerAddresses` | metin listesi | boş | `host:port` biçimi; tekrarlar ve geçersizler atılır | sunucu | Yalnız dosyadan; konsol anahtarı değildir. Boşsa adres karşılaştırması yapılmaz. |

Konsoldan (`/mp security set`, yalnız sunucu konsolu) değiştirilebilen anahtar: `ClientLink` ve `ClientRecheck` (`HardeningModes.KEYS` içinde). Değer kontrolü:

- `ClientLink`: `on | off`
- `ClientRecheck`: `0 | 60..3600`
- Her ikisi de yeniden başlatma gerektirir (`HardeningModes.needsRestart`).
- `ServerAddresses` `KEYS` listesinde yoktur; konsoldan değişmez.

Sabitler:

| Sabit | Değer | Yer |
|---|---|---|
| El sıkışma/yoklama yanıt süresi | 30 sn | `SecureLinkServer.TIMEOUT_SECONDS` |
| Client'ın "sessiz sunucu" uyarı süresi | 45 sn | `LinkClient.SILENT_AFTER` (45000 ms) |
| Yoklama aralığı varsayılanı | 300 sn | `LinkSettings.DEFAULT_RECHECK` |
