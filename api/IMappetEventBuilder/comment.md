# IMappetEventBuilder.comment

[← IMappetEventBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetEventBuilder comment(String text)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Panelde görünen bir not ekler. Çalışırken hiçbir şey yapmaz.

## Örnek

```javascript
function main(c)
{
    c.getServer().getEvents().set("hosgeldin", mappet.createEventBuilder()
        .comment("Bu eventi kurulum scripti yazar, elle değiştirme")
        .command("/tell @s Hoş geldin"));
}
```
