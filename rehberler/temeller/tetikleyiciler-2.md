# Rehber: Tetikleyiciler ve gönderdikleri değerler

[← Temeller](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 2/4 · [önceki](tetikleyiciler.md) · [sonraki](tetikleyiciler-3.md)

## Blok

- `block_break`, `block_place`: `block`, `meta`, `x`, `y`, `z`.
- `block_interact` (sağ tık): `block`, `meta`, `x`, `y`, `z`, `hand`.
- `block_click` (sol tık): `x`, `y`, `z`, `hand`. Paneldeki açıklama yalnızca hayatta kalma kipinde çalıştığını söyler; koda göre yaratıcı kipte de gelir (oyunda denenmedi).

`hand` değeri `"main"` ya da `"off"` olur.

## Varlık

- `entity_attacked`: `damage`, `damageType`. Zırh hesaba katılmadan önceki hasar. Subject vurulan, object vuran.
- `entity_damaged`: `damage`, `damageType`, `attacker`. Zırh ve direnç düşüldükten sonra, candan gidecek hasar.
- `entity_death`: `damageType`, varsa `killer`. Oyuncu dışındaki canlılar içindir; oyuncu ölünce `player_death` çalışır.
- `living_knockback`: `strength`, `ratioX`, `ratioZ`, `attacker`.
- `living_equipment_change`: `item` (yeni), `previous` (eski), `slot`. İptal edilemez. Oyuncuda `slot`, değişen ekipmanın yeri değil, o an seçili çubuk gözünün sırasıdır (0 ile 8 arası).
- `projectile_impact`: `pos`, `projectile`, varsa `entity` (vurulan) ve `thrower` (atan; ok için gelmez). Subject merminin kendisi, object vurulan varlık.

## Sunucu ve state

- `server_load`, `server_tick`: ek değer yok, subject oyuncu değildir. `server_tick` saniyede 20 kez çalışır; scripti kısa tut.
- `state_changed`: `key`, `current`, `previous`. Oyuncu ya da NPC state'i değiştiyse subject odur ve `entity` değeri de gelir; sunucu state'inde gelmez.

Eşyaya (scripted item) bağlı tetikleyicilerin kendi değerleri vardır: [tetikleyici değerleri](../esya-tetikleyici/tetikleyici-degerleri.md).
