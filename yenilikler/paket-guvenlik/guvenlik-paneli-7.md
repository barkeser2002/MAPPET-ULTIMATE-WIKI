# Güvenlik paneli, izinler ve oturum onayı

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 7/9 · [önceki](guvenlik-paneli-6.md) · [sonraki](guvenlik-paneli-8.md)

| Sabit | id | Türkçe etiket | Not |
|---|---|---|---|
| `TEXTURES` | `textures` | Dokular | **YENİ** (Aralık): `ADDED_LATER` kümesinde |
| `MODELS` | `models` | Modeller | **YENİ** (Aralık): panelde kutusu yok, "Tüm yetkiler" ya da `content` ile gelir |

- `TEXTURES` ve `MODELS` sona eklendi ve `ADDED_LATER` kümesine girdi. Daha önce "tüm yetkiler" ile kaydedilmiş kullanıcılar, dosya okunduğunda ikisini de alır (`lacksOnlyAddedLater`).
- `content` presetinde `textures` ve `models` vardır.
- Yönetici (`admin`) izni, `SECURITY_ACCESS`, `SECURITY_MANAGE_USERS` ve `SECURITY_VIEW_AUDIT` izinlerini de kapsar (`MappetSecurity.isAdminPermission`).

## Oturum onayı köprüsü (SessionTrust, AthenaGuard ile)

- Giriş eklentisi (AthenaGuard) sunucuda kendini `SessionTrust.register(BiFunction<String, String, Integer>)` ile kaydeder. Bağlantı JDK tipleriyle reflection üzerinden kurulur. Metot adı ve bayrak değerleri sözleşmedir.
- Sağlayıcıya (oyuncu adı, IP) bayrakların toplamı döner:

| Bayrak | Değer | Anlamı |
|---|---|---|
| `AUTHENTICATED` | 1 | Parola girildi |
| `IP_OK` | 2 | Adres beklenen adres |
| `SECOND_FACTOR` | 4 | İkinci adım onaylandı |
| `TRUSTED` | 8 | **Mappet'in baktığı tek bayrak**: oturum yetkileri kullanabilir |

- Sağlayıcı yoksa, hata verirse ya da `null` dönerse `flags` 0 döner: onaysız sayılır.
- Kayıt geri alınmaz. Eklenti kapanırsa köprü kayıtlı kalır, hiçbir bayrak vermez: yetkili işlemler kapanır.
- Kip (`Hardening > SessionTrust`, varsayılan `log`):
  - `off`: kontrol yapılmaz
  - `log`: onaysız oturum işlenir, "reddedilirdi" diye kaydedilir
  - `enforce`: onaysız oturumun yetkili işlemi reddedilir
- Hiç kayıt olmamışsa (`registered` false) davranış eski haliyle aynıdır.
