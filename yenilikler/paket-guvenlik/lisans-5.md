# Lisans sistemi (sunucu sahibi)

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](lisans-4.md)

## Sınırlar ve dikkat edilecekler

- Sunucu sahibi, anahtarı girmeden sunucuyu açamaz. Yeni kurulumda ilk açılış her zaman başarısız olur. Bu beklenen davranıştır.
- `config/.mappet-license/` klasörünü silmek makine kimliğini değiştirir (yeni `install.id` oluşmaz; kimlik yeniden hesaplanır). Silme, etkinleştirme sınırını aşabilir.
- Donanım veya ağ değişikliği, `install.id` henüz yazılmadıysa kimliği değiştirir. `install.id` yazıldıktan sonra değişmez.
- `enabled: false` sunucuda işe yaramaz. Konsola bir not yazılır.
- Dosya okunamazsa (`mappet_license.json` bozuk) varsayılanlar kullanılır: `enabled` true, `license_key` boş. Yani sunucu anahtarsız kalır ve açılmaz.
- Lisans sunucusuna ulaşmak için sunucudan dış HTTPS erişimi gerekir.
