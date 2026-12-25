# IMappetTrigger.addDialogue

[← IMappetTrigger](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetTrigger addDialogue(Object options)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Oyuncuya diyalog açan adım ekler.

- `dialogue` (zorunlu): diyaloğun adı; kayıtlı olmalı
- `data`: diyaloğa giden değerler

## Örnek

```javascript
function main(c)
{
    var server = c.getServer();

    if (!server.getDialogues().has("karsilama")) return c.send("karsilama adlı diyalog yok.");

    server.getSettings().getTrigger("player_login").addDialogue({
        key: "karsilama",
        dialogue: "karsilama"
    });
}
```
