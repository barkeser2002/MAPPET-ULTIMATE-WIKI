# Panelde kaydetme, yedekler ve bozuk dosya kurtarma

[← Arayüz ve paneller](index.md) · [← Master](../../wiki.md)

Parça 4/8 · [önceki](kaydetme-yedekler-3.md) · [sonraki](kaydetme-yedekler-5.md)

**1. `.bak` dosyaları (her kayıtta, otomatik).**
- `AtomicFiles.writeKeepingBackup` bir içerik dosyasını yazmadan önce mevcut halini `<ad>.bak` olarak kopyalar. Boş dosya (çökmeden kalmış) mevcut bir yedeğin üstüne yazmaz.
- Yazma `AtomicFiles.write`: önce aynı klasörde rastgele adlı `.tmp` dosyasına yazılır, sonra `ATOMIC_MOVE` ile hedefe taşınır (olmazsa normal taşıma). Windows'ta dosya kilitliyse 10, 50 ve 200 ms beklenerek üç kez daha denenir.
- Yedek tutan kayıt yolları: içerik yöneticileri (`BaseManager.save` → `NBTToJsonLike.writeKeepingBackup`), `ScriptManager` (script kodu), `ScriptStorage`, `States`, `ServerSettings`.
- Yeniden adlandırmada `.bak` dosyası da taşınır (`FolderManager.moveBackup`); silmede `.bak` de silinir (`FolderManager.delete`), böylece aynı adlı yeni dosya eski yedekten "kurtarılmaz".
- Dosyalar `.bak` ile birlikte `.corrupt-<zaman>` ve `.tmp` uzantılarıyla yan yana durur; hiçbiri içerik olarak listelenmez. `.bak` yalnızca kurtarmada okunur.
