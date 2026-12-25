# IMappetTrigger.addSound

[← IMappetTrigger](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetTrigger addSound(Object options)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Minecraft ses olayı çalan adım ekler.

- `sound` (zorunlu): ses olayının adı
- `target`: `"global"` (varsayılan) herkese, `"player"` yalnız olayın oyuncusuna çalar

## Örnek

```javascript
function main(c)
{
    c.getServer().getSettings().getTrigger("player_login").addSound({
        key: "giris_sesi",
        sound: "minecraft:entity.player.levelup",
        target: "player"
    });
}
```
