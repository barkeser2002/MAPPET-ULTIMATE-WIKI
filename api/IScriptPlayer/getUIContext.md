# IScriptPlayer.getUIContext

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetUIContext getUIContext()
```

Açık script arayüzünün bağlamını ([IMappetUIContext](../IMappetUIContext/index.md)) döndürür; açık arayüz yoksa `null`. Handler içinde girdileri okumanın yoludur.

## Örnek

```javascript
function handler(c)
{
    var ctx = c.getSubject().getUIContext();

    if (ctx.isClosed()) return;
    if (ctx.getLast() === "ses") c.getSubject().send("Seçilen: " + ctx.getData().getString("ses"));
}
```
