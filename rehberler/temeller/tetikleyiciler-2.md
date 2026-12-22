# Rehber: Tetikleyiciler ve gönderdikleri değerler

[← Temeller](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/3 · [önceki](tetikleyiciler.md) · [sonraki](tetikleyiciler-3.md)

## Varlık

- `entity_attacked`: `damage`, `damageType`. Zırh hesaba katılmadan önceki hasar. Subject vurulan, object vuran.
- `entity_damaged`: `damage`, `damageType`, `attacker`. Zırh ve direnç düşüldükten sonra, candan gidecek hasar.
- `entity_death`: `damageType`, varsa `killer`. Oyuncu dışındaki canlılar içindir; oyuncu ölünce `player_death` çalışır.
- `living_knockback`: `strength`, `ratioX`, `ratioZ`, `attacker`.
- `living_equipment_change`: `item` (yeni), `previous` (eski), `slot`. İptal edilemez.
- `projectile_impact`: `pos`, `projectile`, varsa `entity` (vurulan) ve `thrower` (atan; ok için gelmez). Subject merminin kendisi, object vurulan varlık.

## Sunucu ve state

- `server_load`, `server_tick`: ek değer yok, subject oyuncu değildir. `server_tick` saniyede 20 kez çalışır; scripti kısa tut.
- `state_changed`: `key`, `current`, `previous`. Oyuncu ya da NPC state'i değiştiyse subject odur ve `entity` değeri de gelir; sunucu state'inde gelmez.

Eşyaya (scripted item) bağlı tetikleyicilerin kendi değerleri vardır: [tetikleyici değerleri](../esya-tetikleyici/tetikleyici-degerleri.md).

## Çalışmadığı durumlar

- `block_click`, `player_open_container` ve `player_close_container` kaynakta yalnızca istemci tarafında tanımlı. Tek oyunculu dünyada çalışır, özel (dedicated) sunucuda çalışmaz. Sandık açılışını yakalamak için `block_interact` kullan.
- Bir tetikleyici aynı anda başka tetikleyicileri başlatıyorsa (vuruşta hasar veren script gibi) zincir dördüncü adımda kesilir ve sunucu günlüğüne `Ic ice tetik siniri` uyarısı düşer (Mappet 1.3.11 ve üstü).
