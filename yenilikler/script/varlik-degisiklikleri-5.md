# Varlık, oyuncu ve NPC script API'si: Aralık 2026 değişiklikleri

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 5/5 · [önceki](varlik-degisiklikleri-4.md)

| Ayar | Tür | Varsayılan | Taraf | Açıklama |
|---|---|---|---|---|
| `config/mappet_security.json` > Hardening > `CommandGuard` | `off` / `log` / `enforce` | eski anahtardan türer | sunucu | Kip. Konsoldan `/mp security set` ile hemen değiştirilir (kod yorumu). |
| `security.script_command_guard` (eski anahtar) | boolean | `true` | sunucu | Kapalıysa `off`. |
| `security.script_command_guard_log_only` (eski anahtar) | boolean | `false` | sunucu | `true` ise `log` (engelleme yok, yalnızca konsola yazılır). |
| `optimizations.npc_state_coalesce` | boolean | `true` | sunucu | NPC durum paketlerini birleştirir (kod: `Mappet.optNpcStateCoalesce`). |

Konsol komutları (kod yorumlarında geçer): `/mp security set`, `/mp security rawusage`.

## Sınırlar ve dikkat edilecekler

- `executeCommand` engellenen komutta hata fırlatmaz. Script "başarılı" sanır. Engel konsola `[Mappet-CommandGuard]` olarak yazılır, bu yüzden log'a bakılmalıdır.
- Filtre yalnızca kök komut adına bakar. Kendi mod komutları (ör. başka bir modun `op` benzeri komutu) kapsam dışıdır.
- `getMinecraft*` metotları hâlâ ham Minecraft nesnesi döndürür. Filtre bunları kısıtlamaz, yalnızca ölçer.
- `setMorph` dahil NPC setter'ları aynı tick içinde birden çok kez çağrılsa da coalesce açıkken istemciye tek paket gider. Anlık görsel değişiklik bir tick gecikebilir.
- Yeni ses metotları `volume` ve `pitch` için `float` kullanır. Değerin 0–1 ve 0.5–2 aralığına sıkıştırılıp sıkıştırılmadığı kodda doğrulanmadı.
