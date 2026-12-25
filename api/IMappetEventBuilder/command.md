# IMappetEventBuilder.command

[← IMappetEventBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetEventBuilder command(String command)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Komut çalıştıran adım ekler. `@s`, eventi başlatan varlıktır.

- Komut boş olamaz
- Komut başarısız olursa event orada durur, sonraki adımlar çalışmaz
- Scriptten yasak olan komutlar eventte de yasaktır

## Örnek

```javascript
function main(c)
{
    var event = mappet.createEventBuilder()
        .command("/title @s title \"Hoş geldin\"")
        .command("/tell @s İyi oyunlar");

    c.getServer().getEvents().set("hosgeldin", event);
}
```
