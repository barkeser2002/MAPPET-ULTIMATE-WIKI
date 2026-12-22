# IScriptPlayer.resetFlySpeed

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void resetFlySpeed()
```

Uçuş hızını olağan değerine (0.05) döndürür.

**Dikkat:** kod incelemesine göre yalnızca tek oyunculu ve LAN dünyada çalışır; adanmış (dedicated) sunucuda hata verir (oyunda denenmedi).

## Örnek

```javascript
function main(c)
{
    c.getSubject().resetFlySpeed();
}
```
