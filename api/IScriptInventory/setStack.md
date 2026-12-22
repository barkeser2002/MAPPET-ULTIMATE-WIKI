# IScriptInventory.setStack

[← IScriptInventory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setStack(int index, IScriptItemStack stack)
```

Yuvadaki yığını değiştirir; `null` ya da boş yığın yuvayı boşaltır. Geçersiz yuva numarası yok sayılır.

## Örnek

```javascript
function main(c)
{
    c.getSubject().getInventory().setStack(8, mappet.createItem("minecraft:compass"));
}
```

Ayrıca bak: [IScriptItemStack](../IScriptItemStack/index.md)
