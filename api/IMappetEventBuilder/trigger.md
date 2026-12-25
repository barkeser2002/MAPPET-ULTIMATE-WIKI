# IMappetEventBuilder.trigger

[← IMappetEventBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetEventBuilder trigger(Object options)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Tetik adımlarından herhangi birini çalıştırır: `state`, `sound`, `item`, `morph` ve diğerleri.

- `type` zorunludur; öteki alanlar [IMappetTrigger](../IMappetTrigger/index.md) içindeki `add...` yöntemleriyle aynıdır
- `key` ve `temporary` burada yazılmaz, hata verir

## Örnek

```javascript
function main(c)
{
    c.getServer().getEvents().set("ziyaret", mappet.createEventBuilder()
        .trigger({type: "state", state: "ziyaret", mode: "add", value: 1})
        .trigger({type: "sound", sound: "minecraft:entity.player.levelup", target: "player"}));
}
```
