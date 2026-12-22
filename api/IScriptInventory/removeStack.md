# IScriptInventory.removeStack

[← IScriptInventory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptItemStack removeStack(int index)
```

Yuvadaki yığını çıkarır ve döndürür.

## Örnek

```javascript
function main(c)
{
    var cikan = c.getSubject().getInventory().removeStack(0);

    if (!cikan.isEmpty()) c.getSubject().send("Alındı: " + cikan.getDisplayName());
}
```

Ayrıca bak: [IScriptItemStack](../IScriptItemStack/index.md)
