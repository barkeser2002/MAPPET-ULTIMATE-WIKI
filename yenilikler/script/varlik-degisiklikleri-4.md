# Varlık, oyuncu ve NPC script API'si: Aralık 2026 değişiklikleri

[← Script yenilikleri](index.md) · [← Master](../../wiki.md)

Parça 4/5 · [önceki](varlik-degisiklikleri-3.md) · [sonraki](varlik-degisiklikleri-5.md)

### NPC durum setter'ları (`ScriptNpc`) — davranış değişti (performans)

- `ScriptNpc` içindeki durum setter'larının (morph, steering, hız, zıplama, ölümsüzlük, yüzme, hareketsizlik, gölge boyutu, XP, görüş, öldürülebilirlik, yanma, düşme hasarı, hasar, hasar gecikmesi, dolaşma, etrafa bakma, oyuncuya bakma) hepsi eskiden `sendNpcStateChangePacket()` çağırıyordu. Artık `markNpcStateDirty()` çağırır.
- `markNpcStateDirty()` config `optimizations.npc_state_coalesce` açıksa (varsayılan `true`) paketi hemen göndermez. NPC'nin bir sonraki güncellemesinde, o zamana kadarki tüm değişiklikleri tek pakette gönderir. Kapalıysa eskisi gibi her değişiklikte paket gönderir.
- Script açısından fark: birden çok NPC ayarı yazılınca istemciye giden paket sayısı azalır. Dönüş değerleri ve metot imzaları değişmedi.

### `playStaticAudio`/`playAudio` dışındaki hata raporlama (`ScriptEntity`)

- Script hataları artık `e.printStackTrace()` yerine `Mappet.scripts.reportError(scriptName, function, e)` ile raporlanır. Hata fırlatma davranışı aynıdır (`RuntimeException` hâlâ atılır).

## AI devriye ve tekrarlayan komut

### `EntitiesAIPatrol` (devriye noktasına varınca komut) — düzeltme

- Varış komutu (`executeCommandOnArrival`) artık `MappetCommandGuard.permits(...)` kontrolünden geçer. Engellenen komut çalıştırılmaz.

### `EntityAIRepeatingCommand` (tekrarlayan komut) — düzeltme

- Her aralıkta çalışan komut da aynı filtreden geçer. Engellenen komut atlanır, diğer ticklar etkilenmez.

## Ayarlar ve komutlar

Komut filtresi ayarı. Kod `Mappet.java` ve `SecurityHardening.java` içinde okunur.
