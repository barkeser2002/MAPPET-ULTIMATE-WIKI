# IMappetTrigger.getName

[← IMappetTrigger](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String getName()
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Tetiğin adını döndürür; Forge tetiğinde olayın sınıf adıdır. Eski adla aldıysan yeni adı gelir: `chat` yerine `player_chat`.

## Örnek

```javascript
function main(c)
{
    var tetik = c.getServer().getSettings().getTrigger("chat");

    c.send("Tetik: " + tetik.getName()); // player_chat
}
```
