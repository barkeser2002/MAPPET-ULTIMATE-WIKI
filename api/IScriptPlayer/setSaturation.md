# IScriptPlayer.setSaturation

[← IScriptPlayer](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setSaturation(float value)
```

Doygunluğu ayarlar. Açlık değerini geçmeyen bir sayı ver.

**Dikkat:** kod incelemesine göre yalnızca tek oyunculu ve LAN dünyada çalışır; adanmış (dedicated) sunucuda hata verir (oyunda denenmedi).

## Örnek

```javascript
function main(c)
{
    c.getSubject().setSaturation(10);
}
```
