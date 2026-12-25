# IScriptPlayer.resetFlySpeed

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void resetFlySpeed()
```

Uçuş hızını olağan değerine (0.05) döndürür.

**Not:** Mappet 1.3.22'den eski sürümlerde adanmış (dedicated) sunucuda hata verir.

## Örnek

```javascript
function main(c)
{
    c.getSubject().resetFlySpeed();
}
```
