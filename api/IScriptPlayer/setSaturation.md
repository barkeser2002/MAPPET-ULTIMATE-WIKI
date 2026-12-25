# IScriptPlayer.setSaturation

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setSaturation(float value)
```

Doygunluğu ayarlar. Açlık değerini geçmeyen bir sayı ver.

**Not:** Mappet 1.3.22'den eski sürümlerde adanmış (dedicated) sunucuda hata verir.

## Örnek

```javascript
function main(c)
{
    c.getSubject().setSaturation(10);
}
```
