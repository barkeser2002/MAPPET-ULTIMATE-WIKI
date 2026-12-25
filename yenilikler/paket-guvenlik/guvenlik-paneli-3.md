# Güvenlik paneli, izinler ve oturum onayı

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 3/9 · [önceki](guvenlik-paneli-2.md) · [sonraki](guvenlik-paneli-4.md)

- Üst sağdaki düğmeler (yalnız `canManageUsers` ise çalışır):
  - Yer imi simgesi: `admin` hazır ayarı (bu üç simgenin her biri yalnızca aynı adda bir preset varsa görünür)
  - Dosya simgesi: `content` hazır ayarı
  - Kilit simgesi: `audit` hazır ayarı
  - Çarpı: "Tüm özel yetkileri temizle" (`clear`)
  - Üç nokta (`MORE`): `mappet_security.json` içindeki TÜM hazır ayarların açılır menüsü
- Kara liste anahtarı: "Panele erişimi engelle (kara liste)". Hazır ayar uygulanınca kara liste kaldırılır.
- Kullanıcı notu: "Kullanıcı notlarını düzenle" istemi.

## Hazır ayar seçimi

- Hazır ayarın yaptığı şey: kullanıcının tüm yetkileri silinir, yalnız o ayarın yetkileri verilir (`SecurityPresets` içinde `resolve`).
- Varsayılan üç preset (`mappet_security.json` > `Presets` bölümü yoksa, `SecurityPresets.defaults()`):

| Ad | Yetkiler |
|---|---|
| `admin` | `all_access`, `admin` |
| `content` | `dashboard`, `settings`, `crafting`, `quests`, `events`, `dialogues`, `regions`, `condition_models`, `npcs`, `factions`, `chains`, `uis`, `scripts`, `huds`, `functions`, `sounds`, `textures`, `models`, `videos` (1.3.38), `dimensions`, `blocks`, `item_scripts` |
| `audit` | `dashboard`, `logs`, `security_access`, `security_view_audit` |

- Ad kuralı (`SecurityPresets.normalizeName`): küçük harf, yalnız `a-z 0-9 _ -`, en çok 32 karakter. `clear` ayrılmıştır, preset adı olamaz.
- En çok 32 preset. Fazlası ve geçersiz adlar atlanır, konsola bir satır yazılır.
- Preset dosyadan okunur, panelden değiştirilemez. Dosyayı sunucu kapalıyken düzenlersiniz.
- Owner'a preset uygulanmaz (owner'ın yetkileri değişmez).
