# Güvenlik sertleştirme ayarları (Hardening) ve hazır ayarlar (Presets)

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 5/7 · [önceki](sertlestirme-4.md) · [sonraki](sertlestirme-6.md)

- Dosyadaki yer: `mappet_security.json > Presets`. Biçim: `[{"Name": "...", "Permissions": ["...", "..."]}, ...]`.
- Bölüm yoksa üç varsayılan preset kullanılır (`SecurityPresets.defaults`): `admin`, `content`, `audit`. Bölüm yoksa dosyaya bir kez yazılır.
- Ayar kuralları (`SecurityPresets.load` / `normalizeName`):
  - Ad: küçük harf, yalnız `a-z 0-9 _ -`, en çok 32 karakter. `clear` adı ayrılmıştır. Geçersiz ad atlanır ve konsola uyarı yazılır.
  - En çok 32 preset. Fazlası atlanır.
  - Aynı ad ikinci kez gelirse ilk tanım kalır.
  - Bilinmeyen izin kimliği ya da presetle verilemeyen izin atlanır. Parola yönetimi (`security_manage_password`) ve kullanıcı yönetimi (`security_manage_users`) presetle verilemez.
  - Tekrarlı izinler tek sayılır.
- Presetler panelde düğme olarak görünür, sürükleme ya da kaydetme yoktur. Panel: `admin`, `content`, `audit` düğmeleri ve `clear` (temizle) düğmesi (`GuiSecurityPanel`: `grantAdmin`, `grantContent`, `grantAudit`, `clearPermissions`). Panelde ayrıca tüm kayıtlı presetleri listeleyen bir menü vardır (`applyPreset(name)`).
- Uygulama (`MappetSecurity.applyPreset`): kullanıcının mevcut izinleri temizlenir ve yalnız preset çözümündeki izinler verilir. `all_access` (tüm izinler) `admin`, parola ve kullanıcı yönetimi dışındaki her izni açar; bunların tümü varsa `all_access` de işaretlenir. Denetim kaydına `Applied preset '<ad>' to <kullanıcı>.` yazılır.

Varsayılan presetler (`SecurityPresets.defaults`):
