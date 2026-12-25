# IScriptPlayer.resetCooldown

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void resetCooldown(int inventorySlot)
void resetCooldown(IScriptItemStack item)
```

Eşyanın beklemesini kaldırır.

**Not:** Mappet 1.3.22'den eski sürümlerde adanmış (dedicated) sunucuda hata verir. Orada `setCooldown(eşya, 0)` aynı işi görür.

## Örnek

```javascript
function main(c)
{
    var p = c.getSubject();

    p.resetCooldown(p.getMainItem());
}
```

Ayrıca bak: [IScriptItemStack](../IScriptItemStack/index.md)
