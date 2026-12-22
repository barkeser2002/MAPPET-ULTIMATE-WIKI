# IScriptWorld.getTime

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
long getTime()
```

Günün saatini tick olarak döndürür (`/time set` değeri). Bir gün 24000 tick'tir; günün kaçıncı anı olduğunu bulmak için mod al.

## Örnek

```javascript
function main(c)
{
    var saat = c.getWorld().getTime() % 24000;

    c.getSubject().send(saat > 13000 && saat < 23000 ? "Gece" : "Gündüz");
}
```
