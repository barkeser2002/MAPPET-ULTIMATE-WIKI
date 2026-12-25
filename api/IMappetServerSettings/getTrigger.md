# IMappetServerSettings.getTrigger

[← IMappetServerSettings](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetTrigger getTrigger(String name)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Bir sunucu tetiğini döndürür. Adım eklemek, değiştirmek ve silmek bu nesneyle yapılır.

Eski adlar da çalışır: `chat`, `player_chat` ile aynıdır. Böyle bir tetik yoksa hata verir; hata bütün adları sayar.

## Örnek

```javascript
function main(c)
{
    var giris = c.getServer().getSettings().getTrigger("player_login");

    giris.addCommand({key: "selam", command: "/tell @s Hoş geldin"});
    c.send("Script adımları: " + giris.keys().size());
}
```

Ayrıca bak: [IMappetTrigger](../IMappetTrigger/index.md)
