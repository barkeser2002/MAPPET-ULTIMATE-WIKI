# IScriptWorld.setTime

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setTime(long time)
```

Günün saatini ayarlar: 1000 sabah, 6000 öğle, 13000 gece, 18000 gece yarısı.

Nether, End gibi diğer boyutların dünyasında etkisizdir; `c.getServer().getWorld(0)` üzerinden çağır.

## Örnek

```javascript
function main(c)
{
    c.getWorld().setTime(1000);
}
```
