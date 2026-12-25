# Özel alan: Olaylar, tuşlar ve zamanlayıcı

[← Özel alan](index.md) · [← Master](../wiki.md)

Parça 2/5 · [önceki](olaylar-ve-tuslar.md) · [sonraki](olaylar-ve-tuslar-3.md)

## Olaylar

Olaylar, sunucu ayarlarındaki oyuncuyla ilgili tetikleyicilerdir. Adları, `c.getValue()` ile okunan değerleri ve `c.cancel()` aynıdır. Farkı, yalnız seninle ilgili olanda çalışmasıdır.

| Grup | Olaylar |
| --- | --- |
| Oyuncu | `player_login`, `player_logout`, `player_respawn`, `player_death`, `player_dimension_change`, `player_chat`, `player_command`, `player_journal` |
| Tıklama ve eşya | `player_lmb`, `player_rmb`, `player_item_interact`, `player_item_pickup`, `player_item_toss`, `player_open_container`, `player_close_container` |
| Varlık | `player_entity_interact`, `player_entity_leash`, `entity_damaged`, `entity_attacked`, `entity_death`, `living_knockback`, `living_equipment_change`, `projectile_impact` |
| Blok | `block_break`, `block_place`, `block_interact`, `block_click` |
| State | `state_changed` |

Pencerede bu adların Türkçesi yazar, örneğin `entity_damaged` için **Varlık: hasar aldı**. Fareyi satırın üstünde tutunca okunacak değerler görünür. Değerlerin tam listesi: [sunucu tetikleyicileri](../kopya-kagidi/tetikleyiciler.md).

`server_load` ve `server_tick` bir oyuncuyla ilgili olmadığı için listede yoktur.
