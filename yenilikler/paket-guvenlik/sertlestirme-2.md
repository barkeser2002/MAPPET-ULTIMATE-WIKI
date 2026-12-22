# Güvenlik sertleştirme ayarları (Hardening) ve hazır ayarlar (Presets)

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 2/7 · [önceki](sertlestirme.md) · [sonraki](sertlestirme-3.md)

- `CommandGuard` ve `ScriptSandbox` kipi okunurken Mappet güvenliği yüklenmediyse eski mclib anahtarları (`security.script_sandbox`, `security.script_command_guard` ve `_log_only`) kullanılır (`SecurityHardening.legacySandbox/legacyCommandGuard`). Bu eski anahtarlar ilk açılışta dosyaya bir kez kopyalanır, sonra yok sayılır (`adoptLegacy`).

## Hardening anahtarları

| Anahtar (dosyada) | Varsayılan | Kip / değerler | Ne yapar | Konsoldan | Yeniden başlatma |
|---|---|---|---|---|---|
| `SessionTrust` | `log` | off / log / enforce | Oturum onayı. Girişi eklentiyle onaylanmamış istek `enforce`'ta reddedilir, `log`'da yalnız "reddedilirdi" diye kaydedilir. | evet | hayır |
| `PacketRateLimit` | `log` | off / log / enforce | Paket hız sınırı. `log`'da sınırı aşan paket yine işlenir ve saatte bir `[Mappet-Rate]` raporu yazılır. `enforce`'ta sınırı aşan paket işlenmez ve denetim kaydına yazılır. | evet | hayır |
| `ScriptSandbox` | `enforce` | off / log / enforce | Script dosya hapsi (script'in erişebileceği dosya kökleri). | evet | **evet** |
| `CommandGuard` | `enforce` | off / log / enforce | Script komut filtresi (tehlikeli komutları süzer). | evet | hayır |
| `JailPermissions` | `log` | off / log / enforce | Hapsi bozan izinler: güvenlik yöneticisi, standart akışlar, sunucu soketi dinleme ve `scripts` klasörüne yazma. | evet | hayır |
| `ScriptNetwork` | `log` | off / log / enforce | Script thread'inden ağ bağlantısı ve ad çözümü. | evet | hayır |
| `ScriptTemp` | `log` | off / log / enforce | Script'in sistem geçici klasörüne yazması ve oradan silmesi. | evet | hayır |
