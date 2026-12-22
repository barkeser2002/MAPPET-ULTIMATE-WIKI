# IScriptFactory.getTextureInfo

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IScriptTextureInfo getTextureInfo(String id)
```

**Yalnızca yeni sürümde.** Eski Mappet sürümlerinde bu yöntem yoktur.

Hazır dokunun boyut ve animasyon bilgisini ([IScriptTextureInfo](../IScriptTextureInfo/index.md)) döndürür; hazır değilse `null`.

## Örnek

```javascript
function main(c)
{
    var bilgi = mappet.getTextureInfo("doom/portal.png");

    if (bilgi) print(bilgi.getWidth() + " x " + bilgi.getHeight());
}
```

Ayrıca bak: [Yeni sürüm: dokular](../../yenilikler/script/dokular-3.md)
