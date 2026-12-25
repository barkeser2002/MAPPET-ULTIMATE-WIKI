# Rehber: Sunucu ayarını scriptle kur

[← İçeriği scriptle kurma](index.md) · [← Rehberler](../index.md) · [← Master](../../wiki.md)

Parça 3/5 · [önceki](sunucu-ayari-2.md) · [sonraki](sunucu-ayari-4.md)

- [`update`](../../api/IMappetTrigger/update.md) yalnız yazdığın alanları değiştirir. Adım yoksa hata verir. `key` ve adımın türü böyle değiştirilemez.
- [`remove`](../../api/IMappetTrigger/remove.md) tek adımı, [`clear`](../../api/IMappetTrigger/clear.md) o tetikte scriptlerin eklediği bütün adımları siler.
- `server.getSettings().clear()` bütün tetiklerdeki script adımlarını siler. Başka scriptlerin kurduğu adımlar da gider.
- Panelden eklenen adımların `key` adı yoktur. Script onları `list()` ile görür, değiştiremez ve silemez.

## frequency ve temporary

| Alan | Ne yapar | Yazılmazsa |
| --- | --- | --- |
| `frequency: 3` | Adım, tetiğin her üçüncü gelişinde çalışır | 1, her seferinde |
| `temporary: true` | Adım kaydedilmez, sunucu kapanınca unutulur | `false`, kalıcıdır |

`server_tick` saniyede 20 kez gelir. Saniyede bir yeten iş için `frequency: 20` yaz:

```javascript
c.getServer().getSettings().getTrigger("server_tick").addScript({
    key: "saat",
    script: "saat",
    frequency: 20
});
```

`temporary` bir akşamlık etkinlik için uygundur: sunucu yeniden açılınca adım kendiliğinden gitmiş olur.

## Öteki adım türleri

```javascript
var ayar = c.getServer().getSettings();

ayar.getTrigger("player_login").addEvent({key: "hosgeldin", event: "hosgeldin"});
ayar.getTrigger("player_respawn").addCommand({key: "dogus", command: "/effect @s minecraft:regeneration 5 1"});
ayar.getTrigger("player_death").addState({key: "olum", state: "olum", mode: "add", value: 1, target: "subject"});
```
