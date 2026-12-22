# IScriptPlayer.setFlySpeed

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setFlySpeed(float speed)
```

Uçuş hızını değiştirir; olağan değer 0.05'tir.

**Dikkat:** kod incelemesine göre yalnızca tek oyunculu ve LAN dünyada çalışır; adanmış (dedicated) sunucuda hata verir (oyunda denenmedi).

## Örnek

```javascript
function main(c)
{
    c.getSubject().setFlySpeed(0.1);
}
```
