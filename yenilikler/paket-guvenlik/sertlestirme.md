# Güvenlik sertleştirme ayarları (Hardening) ve hazır ayarlar (Presets)

[← İçerik paketi ve güvenlik](index.md) · [← Master](../../wiki.md)

Parça 1/7 · [sonraki](sertlestirme-2.md)

Sunucunun güvenlik kipleri (script hapsi, komut filtresi, oturum onayı, istemci bağlantısı vb.) `config/mappet_security.json` dosyasındaki `Hardening` bölümünde durur. Sunucu sahibi bu ayarları sunucu konsolundan `/mp security set` ile değiştirir. Panel için hazır izin paketleri (`Presets`) aynı dosyanın `Presets` bölümünden gelir. Oyun içi op'lar bu ayarları değiştiremez.

## Dosya ve kipler

- Dosya: `config/mappet_security.json` (`Mappet.java`: `new MappetSecurity(new File(configFolder, "mappet_security.json"))`). Yedekler kayıt öncesi `mappet_security_backups/` klasörüne kopyalanır.
- Her anahtar üç kipten birini alır (`HardeningModes.allowed`): **`off`** (kapalı), **`log`** (yalnız kaydeder, engellemez), **`enforce`** (engeller). Bazı anahtarların farklı değer kümesi vardır (aşağıdaki tabloya bak).
- Okuma kuralları (dosyadan):
  - `SessionTrust`, `PacketRateLimit`, `JailPermissions`, `ScriptNetwork`, `ScriptTemp`, `ScriptIntegrity`: tanınmayan ya da yazım hatalı değer **`log`** sayılır (`SessionTrustRule.normalizeMode`). Yazım hatası kimseyi kilitlemez.
  - `ScriptSandbox`, `CommandGuard`: tanınmayan değer **`enforce`** sayılır (`strictMode`). Güvenli taraf.
  - `ClientLink`: `off` dışındaki her değer `on` sayılır (`LinkSettings.normalizeSwitch`).
  - `TrustUuids`: `true` ve `false` dışındaki her değer `auto` sayılır.
- Konsoldan yazılan değer ise yazım hatasıyla değişmez: geçersizse `security.bad_value` hatası verilir ve hiçbir şey değişmez (`HardeningModes.normalize` null döner).
