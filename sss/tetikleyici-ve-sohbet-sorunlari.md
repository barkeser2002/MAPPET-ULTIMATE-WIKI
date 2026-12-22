# SSS: Tetikleyici ve sohbet sorunları

[← Sık sorulanlar](index.md) · [← Master](../wiki.md)

Parça 1/5 · [sonraki](tetikleyici-ve-sohbet-sorunlari-2.md)

## Hangi iş için hangi tetikleyici?

| İstediğin | Tetikleyici |
| --- | --- |
| Oyuncu girince, çıkınca | `player_login`, `player_logout` |
| Sohbete yazılana tepki, sohbet komutu | `player_chat` |
| Oyuncu ölünce, yeniden doğunca | `player_death`, `player_respawn` |
| Yaratık ya da NPC ölünce | `entity_death` (oyuncu ölümünde çalışmaz) |
| Birinin aldığı hasarı görmek, azaltmak, silmek | `entity_damaged` |
| Blok kırma, koyma | `block_break`, `block_place` |
| Düğmeye, sandığa, kapıya sağ tık | `block_interact` |
| Bir varlığa sağ tık | `player_entity_interact` |
| Eşyayla sağ tık (her eşya) | `player_item_interact` |
| Tek bir özel eşyayla sağ tık | Sunucu tetikleyicisi değil, [scriptli eşya](../rehberler/esya-tetikleyici/scriptli-esya.md) |
| Boş elle havaya sağ tık, havaya sol tık | `player_rmb`, `player_lmb` |
| Sunucu açılınca (döngüyü yeniden kurmak) | `server_load` |
| Sürekli bir iş | Önce zamanlanmış döngü düşün; `server_tick` saniyede 20 kez çalışır ([performans](performans.md)) |

Her birinin getirdiği değerler: [tetikleyiciler rehberi](../rehberler/temeller/tetikleyiciler.md), [kopya kâğıdı](../kopya-kagidi/tetikleyiciler.md).
