# IScriptPlayer.resetWalkSpeed

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void resetWalkSpeed()
```

Yürüme hızını olağan değerine (0.1) döndürür.

**Not:** Mappet 1.3.22'den eski sürümlerde adanmış (dedicated) sunucuda hata verir. Orada `setModifier("generic.movementSpeed", ...)` kullan.

## Örnek

```javascript
function main(c)
{
    c.getSubject().resetWalkSpeed();
}
```
