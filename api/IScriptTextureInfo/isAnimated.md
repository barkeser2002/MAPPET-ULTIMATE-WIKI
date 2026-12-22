# IScriptTextureInfo.isAnimated

[← IScriptTextureInfo](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean isAnimated()
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Dokunun birden çok karesi var mı, söyler.

## Örnek

```javascript
function main(c)
{
    var bilgi = mappet.getTextureInfo("menu/ates.png");

    if (bilgi && bilgi.isAnimated()) c.getSubject().send("Kare sayısı: " + bilgi.getFrames());
}
```
