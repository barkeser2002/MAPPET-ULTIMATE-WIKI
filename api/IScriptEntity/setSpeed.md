# IScriptEntity.setSpeed

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setSpeed(float speed)
```

Canlının temel yürüme hızını değiştirir. Oyuncunun olağan değeri 0.1, zombinin 0.23'tür. 

Oyuncuda etkisizdir: değer her tick yürüme hızına geri döner. Oyuncuda `setModifier("generic.movementSpeed", ...)` kullan.

## Örnek

```javascript
function main(c)
{
    var e = c.getSubject().rayTrace(16).getEntity();

    if (e && e.isLivingBase()) e.setSpeed(0.05);
}
```
