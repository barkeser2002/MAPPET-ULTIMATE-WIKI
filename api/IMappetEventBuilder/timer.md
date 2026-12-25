# IMappetEventBuilder.timer

[← IMappetEventBuilder](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetEventBuilder timer(int ticks)
```

**Yalnızca yeni sürümde.** Mappet 1.3.38 ve üstü gerekir; eski sürümlerde bu yöntem yoktur.

Sonraki adımlardan önce bekler. 20 tick bir saniyedir; değer en az 1 olmalı.

Beklemeden sonra başlangıçtaki olay çoktan bitmiştir; bu yüzden `cancel` bir `timer` adımından sonra işe yaramaz.

## Örnek

```javascript
function main(c)
{
    c.getServer().getEvents().set("geri_sayim", mappet.createEventBuilder()
        .command("/title @s title 2")
        .timer(20)
        .command("/title @s title 1")
        .timer(20)
        .command("/title @s title \"Başla\""));
}
```
