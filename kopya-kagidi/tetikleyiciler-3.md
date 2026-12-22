# Kopya kâğıdı: Sunucu tetikleyicileri

[← Kopya kâğıtları](index.md) · [← Master](../wiki.md)

Parça 3/4 · [önceki](tetikleyiciler-2.md) · [sonraki](tetikleyiciler-4.md)

## Varlık

| Tetikleyici | Subject ve object | Değerler | İptal |
| --- | --- | --- | --- |
| `entity_attacked` | vurulan, vuran | `damage`, `damageType` | evet |
| `entity_damaged` | hasar alan, saldıran | `damage`, `damageType`, `attacker` | evet |
| `entity_death` | ölen, öldüren | yok | evet |
| `living_knockback` | itilen, iten | `strength`, `ratioX`, `ratioZ` | evet |
| `projectile_impact` | mermi, çarptığı varlık | `pos`, `entity`, `projectile`, `thrower` | evet |
| `living_equipment_change` | kuşanan varlık | `item`, `slot` | hayır |

- `entity_attacked` saldırı anında, `entity_damaged` zırh hesaplandıktan sonra, can azalmadan hemen önce çalışır. Gerçekten alınacak hasar ikincisindedir.
- Oyuncunun ölümü `entity_death` değil `player_death` tetikler. İkisini de istiyorsan scripti ikisine de bağla.
- Düşme, ateş, açlık gibi hasarlarda saldıran yoktur: `c.getObject()` `null` gelir.

## Sunucu ve state

| Tetikleyici | Subject | Değerler | Ne zaman |
| --- | --- | --- | --- |
| `server_load` | yok | yok | Sunucu açılırken bir kez |
| `server_tick` | yok | yok | Saniyede 20 kez |
| `state_changed` | state'in sahibi; sunucu state'inde yok | `entity`, `key`, `current`, `previous` | Bir state değişince |

- Subject olmayan olayda `c.getWorld()` da `null` gelir. Dünyayı `c.getServer().getWorld(0)` ile al, oyuncuları `c.getServer().getAllPlayers()` ile gez.
- `server_tick` için tetikleyici bloğundaki sıklık (frequency) ayarını kullan; saniyede bir yetecek işi her tick yapma.
- `state_changed` içinde state yazmak aynı tetikleyiciyi yeniden doğurur. Yalnızca belirli bir `key` için iş yap ve onu yazma.
