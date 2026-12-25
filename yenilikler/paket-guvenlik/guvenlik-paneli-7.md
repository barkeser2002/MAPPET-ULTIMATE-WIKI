# Güvenlik paneli, izinler ve oturum onayı

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 7/9 · [önceki](guvenlik-paneli-6.md) · [sonraki](guvenlik-paneli-8.md)

| Sabit | id | Türkçe etiket | Not |
|---|---|---|---|
| `TEXTURES` | `textures` | Dokular | **YENİ** (Aralık): `ADDED_LATER` kümesinde |
| `MODELS` | `models` | Modeller | **YENİ** (Aralık): kutusu 1.3.38 ile geldi; eskisinde "Tüm yetkiler" ya da `content` ile gelir |
| `VIDEOS` | `videos` | Videolar | **YENİ** (1.3.38): [Videolar sekmesi](../../rehberler/video/index.md) |

- Üçü de sonradan eklendi (`ADDED_LATER`). Daha önce "tüm yetkiler" ile kaydedilmiş kullanıcılar, dosya okunduğunda hepsini alır.
- Varsayılan `content` presetinde üçü de vardır. Eski sürümün yazdığı `mappet_security.json` güncellenmez: oradaki `content` satırına `videos` iznini elle ekle.
- Yönetici (`admin`) izni, `SECURITY_ACCESS`, `SECURITY_MANAGE_USERS` ve `SECURITY_VIEW_AUDIT` izinlerini de kapsar (`MappetSecurity.isAdminPermission`).

## Oturum onayı köprüsü (SessionTrust, AthenaGuard ile)

- Giriş eklentisi (AthenaGuard) sunucuda kendini `SessionTrust.register(...)` ile kaydeder.
- Sağlayıcıya (oyuncu adı, IP) bayrakların toplamı döner:

| Bayrak | Değer | Anlamı |
|---|---|---|
| `AUTHENTICATED` | 1 | Parola girildi |
| `IP_OK` | 2 | Adres beklenen adres |
| `SECOND_FACTOR` | 4 | İkinci adım onaylandı |
| `TRUSTED` | 8 | **Mappet'in baktığı tek bayrak**: oturum yetkileri kullanabilir |

- Sağlayıcı yoksa, hata verirse ya da `null` dönerse `flags` 0 döner: onaysız sayılır.
- Eklenti kapanırsa köprü kayıtlı kalır ama bayrak vermez: yetkili işlemler kapanır.
- Kip (`Hardening > SessionTrust`, varsayılan `log`):
  - `off`: kontrol yapılmaz
  - `log`: onaysız oturum işlenir, "reddedilirdi" diye kaydedilir
  - `enforce`: onaysız oturumun yetkili işlemi reddedilir
- Hiç kayıt yoksa davranış eskisi gibidir.
