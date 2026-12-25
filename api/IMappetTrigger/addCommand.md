# IMappetTrigger.addCommand

[← IMappetTrigger](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetTrigger addCommand(Object options)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Komut çalıştıran adım ekler.

- `command` (zorunlu): çalışacak komut
- Scriptten yasak olan komutlar burada da yasaktır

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
