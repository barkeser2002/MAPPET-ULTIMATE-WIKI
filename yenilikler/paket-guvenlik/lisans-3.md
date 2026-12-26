# Lisans sistemi (sunucu sahibi)

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](lisans-2.md) · [sonraki](lisans-4.md)

## Lisans geçersizse ne olur (kipler)

| Durum | Sunucu (adanmış) | İstemci |
|-------|------------------|---------|
| Anahtar yok | Açılmaz (`no_license_key`) | Kontrol yok, bağlanır |
| Kesin red (`invalid_license`, `license_revoked`, vb.) | Açılmaz | Bağlantı kesilir |
| Ağ hatası, sunucu yanıt vermiyor | Önbellek varsa ve `grace_days` içindeyse açılır (aşağıya bakın); yoksa açılmaz | Önbellekle aynı kural |
| Kimlik/anahtar/süre uyuşmazlığı (imzalı yanıt) | Açılmaz | Yalnızca konsola yazılır |
| Önbellek sahte veya bozuk | Açılmaz (`offline_bad_cache`) | Bağlanmaz |

Lisans sunucusuna ulaşılamazsa sunucu, son başarılı çevrimiçi doğrulamadan sonra en çok `grace_days` gün (üst sınır 30) önbellekle açılır. Her başarılı çevrimiçi doğrulama önbelleği yeniler. Sistem saati geri alınırsa çevrimdışı açılış yapılmaz. Bu kural 1.3.41 ve üstünde geçerlidir.

## Önbellek süresi (özet)

| Ayar | Değer |
|------|-------|
| `grace_days` varsayılanı | 7 gün |
| Üst sınır (kodda) | 30 gün |
| Saat sapması toleransı | 1 saat |
| Önbellek dosyası | `config/.mappet-license/cache.dat` |

## Hata mesajları

Sunucu açılmazsa konsolda şu satır görünür:
`[Mappet] License check failed (<neden>: <açıklama>) - refusing to start. Configure config/mappet_license.json.`

Her karar `[Mappet-License]` önekiyle yazılır. `reject: <neden>` karar veren red, `would reject: <neden>` yalnızca rapor eden (istemci) redtir. Değerler (anahtar, kimlik) satırlara yazılmaz.
