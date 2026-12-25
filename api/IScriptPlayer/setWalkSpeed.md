# IScriptPlayer.setWalkSpeed

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setWalkSpeed(float speed)
```

Yürüme hızını değiştirir; olağan değer 0.1'dir. Çok yüksek değerde sunucu oyuncuyu geri çeker.

**Not:** Mappet 1.3.22'den eski sürümlerde adanmış (dedicated) sunucuda hata verir. Orada `setModifier("generic.movementSpeed", ...)` kullan.

## Örnek

```javascript
function main(c)
{
    c.getSubject().setWalkSpeed(0.2); // iki kat
}
```

Ayrıca bak: [Hız ve uçuş](../../rehberler/hareket/hiz-ve-ucus.md)
