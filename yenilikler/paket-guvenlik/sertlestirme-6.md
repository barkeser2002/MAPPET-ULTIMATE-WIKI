# Güvenlik sertleştirme ayarları (Hardening) ve hazır ayarlar (Presets)

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 6/7 · [önceki](sertlestirme-5.md) · [sonraki](sertlestirme-7.md)

| Preset | İzinler |
|---|---|
| `admin` | `all_access`, `admin` |
| `content` | `dashboard`, `settings`, `crafting`, `quests`, `events`, `dialogues`, `regions`, `condition_models`, `npcs`, `factions`, `chains`, `uis`, `scripts`, `huds`, `functions`, `sounds`, `textures`, `models`, `videos` (1.3.38), `dimensions`, `blocks`, `item_scripts` |
| `audit` | `dashboard`, `logs`, `security_access`, `security_view_audit` |

Örnek `Presets` bölümü:

```json
"Presets": [
  { "Name": "builder", "Permissions": ["dashboard", "quests", "dialogues", "npcs"] }
]
```

> Not: Bu JSON yalnız biçim örneğidir. Dosya NBT-benzeri JSON olarak yazılır ve izin kimlikleri `SecurityPermission` içindeki kimliklerle eşleşmelidir.

## Arayüz nasıl çalışır

Hardening anahtarları panelde görünmez ve değiştirilemez. Presetler panelden seçilir, ama tanımlarını yalnız dosya değiştirir. Panel yalnız kullanıcı izinlerini değiştirir.

## Sınırlar ve dikkat edilecekler

- Sunucu açıkken dosyayı elle düzenlemek güvenli değildir: güvenlik her kayıt yaptığında (`save`) dosyanın tamamı bellekteki değerlerle yeniden yazılır. Elle yapılan değişiklik kaybolabilir. Değişikliği ya sunucu kapalıyken yapın ya da `/mp security set` kullanın.
- Dosya açılışta bozuk JSON ise güvenlik ayarları varsayılanla çalışır ve dosya **değiştirilmez** (`unreadable`). Konsolda hata yazılır. Dosyayı düzeltip yeniden başlatın.
- Yeni sürümle eklenen anahtar dosyada yoksa, dosya açılışta bir kez tamamlanır (`hardeningIncomplete`).
- `ScriptSandbox` ve `CommandGuard` `off` ya da `log` iken açılışta uyarı yazılır (`warnIfWeakened`) ve denetim kaydına girer.
