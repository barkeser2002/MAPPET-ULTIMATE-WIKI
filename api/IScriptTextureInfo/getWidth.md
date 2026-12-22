# IScriptTextureInfo.getWidth

[← IScriptTextureInfo](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
int getWidth()
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Dokunun genişliğini piksel olarak döndürür.

## Örnek

```javascript
function main(c)
{
    var bilgi = mappet.getTextureInfo("menu/logo.png");

    if (bilgi) c.getSubject().send(bilgi.getWidth() + "x" + bilgi.getHeight());
}
```
