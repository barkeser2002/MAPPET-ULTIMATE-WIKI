# IScriptPlayer.setFlySpeed

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setFlySpeed(float speed)
```

Uçuş hızını değiştirir; olağan değer 0.05'tir.

**Not:** Mappet 1.3.22'den eski sürümlerde adanmış (dedicated) sunucuda hata verir.

## Örnek

```javascript
function main(c)
{
    c.getSubject().setFlySpeed(0.1);
}
```
