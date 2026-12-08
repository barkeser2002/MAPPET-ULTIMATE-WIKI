# Script sandbox (hangi sınıflara erişilir, dosya hapishanesi, komut koruması)

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 8/9 · [önceki](sandbox-7.md) · [sonraki](sandbox-9.md)

## Ayarlar ve komutlar

Ayar dosyası: `config/mappet_security.json > Hardening`. Konsoldan değiştirme: `/mp security set <anahtar> [değer]` (değer verilmezse geçerli değer ve kabul edilen değerler gösterilir). Yalnızca sunucu konsolu.

| Anahtar (Hardening) | Değerler | Varsayılan | Ne kontrol eder | Not |
|---|---|---|---|---|
| `ScriptSandbox` | off, log, enforce | enforce | Dosya hapishanesi (okuma/yazma/süreç/çıkış) | `off` hapisi tamamen kapatır. Değişiklik yeniden başlatmada geçerli |
| `CommandGuard` | off, log, enforce | enforce | Komut koruması | Hemen geçerli |
| `JailPermissions` | off, log, enforce | log | Güvenlik yöneticisi izinleri, soket dinleme, `scripts` klasörüne yazma | |
| `ScriptNetwork` | off, log, enforce | log | Script'ten ağ bağlantısı ve ad çözümü | |
| `ScriptTemp` | off, log, enforce | log | Sistem geçici klasörüne yazma ve silme | |
| `ScriptIntegrity` | off, log, enforce | log | Panel dışından değişen script'ler | Bu bölümün konusu değil |

Eski anahtarlar (mclib ayarı, yalnızca ilk geçişte okunur): `security.script_sandbox`, `security.script_sandbox_log_only`, `security.script_command_guard`, `security.script_command_guard_log_only`. Sonrasında yok sayılır.

Komutlar:

| Komut | Açıklama |
|---|---|
| `/mp security set ScriptSandbox <off\|log\|enforce>` | Hapis kipi (yeniden başlatma gerekir) |
| `/mp security set CommandGuard <off\|log\|enforce>` | Komut koruması kipi |
| `/mp security set JailPermissions <...>` | Ek izinler ve `scripts` klasörü kuralı |
| `/mp security set ScriptNetwork <...>` | Script ağı |
| `/mp security set ScriptTemp <...>` | Geçici klasör |
| `/mp security rawusage [reset]` | Ham nesne kullanım tablosu (yalnız konsol) |
