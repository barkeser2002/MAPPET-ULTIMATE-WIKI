# Kopya kâğıdı: Sunucu tetikleyicileri

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 4/5 · [önceki](tetikleyiciler-3.md) · [sonraki](tetikleyiciler-5.md)

- `entity_attacked` saldırı anında, `entity_damaged` zırh hesaplandıktan sonra, can azalmadan hemen önce çalışır. Gerçekten alınacak hasar ikincisindedir.
- Oyuncunun ölümü `entity_death` değil `player_death` tetikler. İkisini de istiyorsan scripti ikisine de bağla.
- `living_equipment_change` oyuncuda çalışınca `slot`, değişen ekipmanın yeri değil, o an seçili çubuk gözünün sırasıdır.
- Düşme, ateş, açlık gibi hasarlarda saldıran yoktur: `c.getObject()` `null` gelir.

## Sunucu ve state

| Tetikleyici | Subject | Değerler | Ne zaman |
| --- | --- | --- | --- |
| `server_load` | yok | yok | Sunucu açılırken bir kez |
| `server_tick` | yok | yok | Saniyede 20 kez |
| `state_changed` | state'in sahibi; sunucu state'inde yok | `key`, `current`, `previous`, varsa `entity` | Bir state değişince |

- Subject olmayan olayda `c.getWorld()` da `null` gelir. Dünyayı `c.getServer().getWorld(0)` ile al, oyuncuları `c.getServer().getAllPlayers()` ile gez.
- `server_tick` için tetikleyici bloğundaki sıklık (frequency) ayarını kullan; saniyede bir yetecek işi her tick yapma.
- `state_changed` içinde state yazmak aynı tetikleyiciyi yeniden doğurur. Yalnızca belirli bir `key` için iş yap ve onu yazma.

Sunucunun yeni sürümünde iki tane daha vardır:

| Tetikleyici | Değerler | İptal | Ne zaman |
| --- | --- | --- | --- |
| [`player_command`](../yenilikler/script/player-command.md) | `command`, `arguments` | evet | Oyuncu komut yazınca |
| [`player_dimension_change`](../yenilikler/script/player-dimension-change.md) | `from`, `to` | hayır | Boyut değişince |

Bazı tetiklerin eski adları da çalışır: `break_block`, `place_block`, `interact_block`, `damage_entity`, `attack_entity`, `chat`.
