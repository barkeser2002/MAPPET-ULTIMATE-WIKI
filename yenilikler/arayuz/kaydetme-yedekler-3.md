# Panelde kaydetme, yedekler ve bozuk dosya kurtarma

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 3/8 · [önceki](kaydetme-yedekler-2.md) · [sonraki](kaydetme-yedekler-4.md)

6. Kayıt, sunucu yanıtını beklemeden yerelde "Kaydedildi" kabul edilir; yanıt hata getirirse durum tekrar "Kaydedilmedi" olur.

Sunucu yetki kontrolü (kod özeti): içerik türüne yetki yoksa `DENIED`; başka bir oturum içeriği düzenliyorsa ve dosya varsa `LOCKED` (yetki varken). Denetim kaydı (`SecurityUtils.audit`) yetki denetiminden geçen her kayıt ve silme isteğinde yazılır, dosyaya yazma başarısız olsa bile; reddedilen istek `auditDenied` ile ayrıca işaretlenir.

## Script için ek kural

- `SCRIPTS` türünde kayıt, yeniden adlandırma ve silme sonucu `ScriptIntegrityGate.afterPanelChange(...)` çağrılır. Panelden kaydetmek script'i onaylı sayar (bkz. Script bütünlüğü bölümü).
- Script panelinde `Kaydedilmedi` durumu, kod satırlarının kayıtlı hale göre farklı olup olmadığına da bakar (`GuiScriptPanel.hasUnsavedChanges`). 1.3.38'den eski sürümlerde editör sondaki boş satırları kaldırır, karşılaştırma da buna göre yapılır; yenisinde bu satırlar kalır.

## Yedekler (günlük zip ve `.bak`)

İki ayrı mekanizma var:
