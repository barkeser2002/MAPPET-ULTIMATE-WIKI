# IScriptPlayer.getEnderChest

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptInventory getEnderChest()
```

Oyuncunun ender sandığı envanterini döndürür (27 yuva).

## Örnek

```javascript
function main(c)
{
    var sandik = c.getSubject().getEnderChest();

    if (sandik.isEmpty()) c.getSubject().send("Ender sandığın boş.");
}
```

Ayrıca bak: [IScriptInventory](../IScriptInventory/index.md)
