# IScriptInventory.getStack

[← IScriptInventory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptItemStack getStack(int index)
```

Yuvadaki eşya yığınını ([IScriptItemStack](../IScriptItemStack/index.md)) döndürür; yuva boşsa boş yığın gelir (`null` değil).

## Örnek

```javascript
function main(c)
{
    var ilk = c.getSubject().getInventory().getStack(0);

    if (!ilk.isEmpty()) c.getSubject().send("1. yuva: " + ilk.getDisplayName() + " x" + ilk.getCount());
}
```
