# IScriptPlayer.resetCooldown

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void resetCooldown(int inventorySlot)
void resetCooldown(IScriptItemStack item)
```

Eşyanın beklemesini kaldırır.

**Dikkat:** kod incelemesine göre yalnızca tek oyunculu ve LAN dünyada çalışır; adanmış (dedicated) sunucuda hata verir (oyunda denenmedi). Orada `setCooldown(eşya, 0)` aynı işi görür.

## Örnek

```javascript
function main(c)
{
    var p = c.getSubject();

    p.resetCooldown(p.getMainItem());
}
```

Ayrıca bak: [IScriptItemStack](../IScriptItemStack/index.md)
