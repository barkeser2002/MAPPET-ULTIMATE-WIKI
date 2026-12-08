# Güvenlik paneli, izinler ve oturum onayı

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 4/9 · [önceki](guvenlik-paneli-3.md) · [sonraki](guvenlik-paneli-5.md)

## Kaydetme

- Panelde yapılan değişiklikler yerelde bekler. Kaydet simgesi (`SAVE`) `PacketSecuritySave` gönderir; sunucu yeni anlık görüntüyle cevap verir.
- Sunucu kaydı şu durumlarda kabul eder (`ServerHandlerSecuritySave`):
  - güvenlik kapalı ve oyuncu op ise
  - sahip atanmamış ve oyuncu op ise
  - oyuncu owner ise
  - oyuncunun `admin` izni varsa
- Oturum onaylanmamışsa (`SessionTrustGate`) kayıt reddedilir ve denetime yazılır.
- Panelde "owner değişikliği" yapılmaz. Owner'ı yalnızca `/mp security owner` değiştirir (aşağıya bakın).

## Script API

Yok. Bu konu panel ve izinlerdir; script metodu yoktur.

## Ayarlar ve komutlar

| Ad | Yer | Tür | Varsayılan | Aralık / değerler | Kim |
|---|---|---|---|---|---|
| `Hardening > SessionTrust` | `mappet_security.json` | off/log/enforce | `log` | `off`, `log`, `enforce` | sunucu (dosya ya da `/mp security set SessionTrust`) |
| `Hardening > PacketRateLimit` | `mappet_security.json` | off/log/enforce | `log` | aynı | sunucu |
| `Hardening > ClientLink` | `mappet_security.json` | on/off | `on` | `on`, `off` | sunucu |
| `Hardening > ClientRecheck` | `mappet_security.json` | saniye | `MappetSecurity.clientRecheck` (`LinkSettings.DEFAULT_RECHECK`) | 0 kapatır, 60–3600 | sunucu |
| `Hardening > TrustUuids` | `mappet_security.json` | auto/true/false | `auto` | `auto`, `true`, `false` | sunucu |
| `Hardening > ScriptSandbox` | `mappet_security.json` | off/log/enforce | `enforce` | aynı | sunucu |
| `Hardening > CommandGuard` | `mappet_security.json` | off/log/enforce | `enforce` | aynı | sunucu |
| `Hardening > JailPermissions`, `ScriptNetwork`, `ScriptTemp`, `ScriptIntegrity` | `mappet_security.json` | off/log/enforce | `log` | aynı | sunucu |
