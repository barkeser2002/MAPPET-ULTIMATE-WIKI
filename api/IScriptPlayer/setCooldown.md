# IScriptPlayer.setCooldown

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setCooldown(int inventorySlot, int ticks)
void setCooldown(IScriptItemStack item, int ticks)
```

Eşyaya bekleme koyar; yuvada beyaz perde görünür. Bekleme eşya **türüne** uygulanır: aynı türden bütün eşyalar birlikte bekler.

`ticks`: süre (20 = 1 saniye).

## Örnek

```javascript
function main(c)
{
    var p = c.getSubject();

    p.setCooldown(p.getHotbarIndex(), 60);
}
```

Ayrıca bak: [IScriptItemStack](../IScriptItemStack/index.md)
