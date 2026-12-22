# IScriptPlayer.resetWalkSpeed

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void resetWalkSpeed()
```

Yürüme hızını olağan değerine (0.1) döndürür.

**Dikkat:** kod incelemesine göre yalnızca tek oyunculu ve LAN dünyada çalışır; adanmış (dedicated) sunucuda hata verir (oyunda denenmedi). Orada `setModifier("generic.movementSpeed", ...)` kullan.

## Örnek

```javascript
function main(c)
{
    c.getSubject().resetWalkSpeed();
}
```
