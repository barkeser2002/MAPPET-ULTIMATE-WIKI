# IScriptServer.addServerSetting

[← IScriptServer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void addServerSetting(String trigger, Object options)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Sunucu tetiğine tek adım ekler. `getSettings().getTrigger(tetik).add(alanlar)` için kısa yoldur.

`type` ve `key` zorunludur; türler ve alanlar [IMappetTrigger](../IMappetTrigger/index.md) sayfalarındadır. Aynı `key` yeniden eklenince eskisinin yerine geçer. Tetik adı yanlışsa hata verir.

## Örnek

```javascript
function main(c)
{
    c.getServer().addServerSetting("player_login", {
        type: "command",
        key: "selam",
        command: "/tell @s Hoş geldin"
    });
}
```

Ayrıca bak: [Kopya kâğıdı: tetik adımları](../../kopya-kagidi/tetik-adimlari.md)
