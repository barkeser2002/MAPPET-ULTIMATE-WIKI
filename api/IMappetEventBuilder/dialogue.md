# IMappetEventBuilder.dialogue

[← IMappetEventBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetEventBuilder dialogue(String dialogue)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Oyuncuya diyalog açan adım ekler.

Diyaloğun var olup olmadığı kurarken denetlenmez; yoksa event çalışınca hiçbir şey açılmaz. Önce `getDialogues().has(ad)` ile sor.

## Örnek

```javascript
function main(c)
{
    var server = c.getServer();

    if (!server.getDialogues().has("koylu")) return c.send("koylu adlı diyalog yok.");

    server.getEvents().set("koylu_konus", mappet.createEventBuilder()
        .command("/tell @s Köylü sana sesleniyor")
        .timer(20)
        .dialogue("koylu"));
}
```
