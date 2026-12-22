# IScriptTextureInfo.getFrameTime

[← IScriptTextureInfo](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
int getFrameTime()
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Bir karenin ekranda kalma süresini milisaniye olarak döndürür; durağan resimde 0.

## Örnek

```javascript
function main(c)
{
    var bilgi = mappet.getTextureInfo("menu/ates.png");

    if (bilgi) c.getSubject().send("Bir tur: " + bilgi.getFrames() * bilgi.getFrameTime() + " ms");
}
```
