# IScriptServer.getSettings

[← IScriptServer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetServerSettings getSettings()
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Sunucu ve Forge tetiklerini yöneten nesneyi ([IMappetServerSettings](../IMappetServerSettings/index.md)) döndürür. Tetiğe adım eklemek, değiştirmek ve silmek için paneli açman gerekmez.

## Örnek

```javascript
function main(c)
{
    c.getServer().getSettings().getTrigger("player_respawn").addCommand({
        key: "canlanma",
        command: "/effect @s minecraft:regeneration 5 1"
    });
}
```

Ayrıca bak: [Yeni sürüm: içerik API'si](../../yenilikler/script/icerik-api.md)
