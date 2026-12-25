# IMappetServerSettings.hasTrigger

[← IMappetServerSettings](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean hasTrigger(String name)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Bu adda bir sunucu tetiği var mı, söyler.

Eski adlar da sayılır: `chat`, `break_block`, `place_block`, `interact_block`, `damage_entity`, `attack_entity`.

## Örnek

```javascript
function main(c)
{
    var ayar = c.getServer().getSettings();

    if (ayar.hasTrigger("player_dimension_change"))
    {
        ayar.getTrigger("player_dimension_change").addCommand({
            key: "boyut",
            command: "/tell @s Boyut değiştirdin"
        });
    }
}
```
