# IScriptInventory.size

[← IScriptInventory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
int size()
```

Yuva sayısını döndürür. Döngüde üst sınır olarak kullanılır.

## Örnek

```javascript
function main(c)
{
    var env = c.getSubject().getInventory();
    var bos = 0;

    for (var i = 0; i < 36; i++)
    {
        if (env.getStack(i).isEmpty()) bos++;
    }

    c.getSubject().send("Boş yuva: " + bos + " / toplam yuva: " + env.size());
}
```
