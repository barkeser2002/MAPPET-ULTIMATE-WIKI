# IScriptEntity.getMainItem

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptItemStack getMainItem()
```

Ana eldeki eşya yığınını döndürür. El boşsa `null` değil, boş yığın gelir; `isEmpty()` ile denetle.

## Örnek

```javascript
function main(c)
{
    var esya = c.getSubject().getMainItem();

    if (!esya.isEmpty()) c.getSubject().send("Elinde: " + esya.getDisplayName());
}
```

Ayrıca bak: [IScriptItemStack](../IScriptItemStack/index.md)
