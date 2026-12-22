# Varlık, oyuncu ve NPC script API'si: Aralık 2026 değişiklikleri

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](varlik-degisiklikleri-4.md)

| Ayar | Tür | Varsayılan | Taraf | Açıklama |
|---|---|---|---|---|
| `config/mappet_security.json` > Hardening > `CommandGuard` | `off` / `log` / `enforce` | eski anahtardan türer | sunucu | Kip. Sunucu konsolundan `/mp security set CommandGuard <kip>` ile değiştirilir ve hemen geçerli olur. |
| `security.script_command_guard` (eski anahtar) | boolean | `true` | sunucu | Kapalıysa kip `off` olur. Yalnız ilk açılışta yukarıdaki dosyaya aktarılmak için okunur, sonra yok sayılır. |
| `security.script_command_guard_log_only` (eski anahtar) | boolean | `false` | sunucu | `true` ise kip `log` olur (engelleme yok, yalnızca konsola yazılır). Bu da yalnız ilk açılışta okunur. |
| `optimizations.npc_state_coalesce` | boolean | `true` | sunucu | NPC durum paketlerini birleştirir (kod: `Mappet.optNpcStateCoalesce`). |

Yalnız sunucu konsolundan çalışan komutlar: `/mp security set <anahtar> [değer]` ve `/mp security rawusage [reset]`.

## Sınırlar ve dikkat edilecekler

- `executeCommand` engellenen komutta hata fırlatmaz. Script "başarılı" sanır. Engel konsola `[Mappet-CommandGuard]` olarak yazılır, bu yüzden log'a bakılmalıdır.
- Filtre komutun adına bakar; yukarıdaki listede olmayan komutlar serbesttir.
- `getMinecraft*` metotları eskisi gibi ham Minecraft nesnesi döndürür, yalnız kullanımları sayılır. Script'in ham nesneler ya da başka bir mod üzerinden çalıştırdığı komutlar da aynı filtreden geçer.
- `setMorph` dahil NPC setter'ları aynı tick içinde birden çok kez çağrılsa da coalesce açıkken istemciye tek paket gider. Anlık görsel değişiklik bir tick gecikebilir.
- Yeni ses metotlarında `volume` 0–1, `pitch` 0.5–2 aralığına sıkıştırılır. Ayrıntı: [Çalan sesi script ile kontrol](ses-kontrol.md).
