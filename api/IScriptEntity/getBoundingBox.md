# IScriptEntity.getBoundingBox

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
ScriptBox getBoundingBox()
```

Çarpışma kutusunu [ScriptBox](../ScriptBox/index.md) olarak döndürür.

## Örnek

```javascript
function main(c)
{
    var kutu = c.getSubject().getBoundingBox();
    var bolge = mappet.box(0, 60, 0, 5, 65, 5);

    if (kutu.isColliding(bolge)) c.getSubject().send("Bölgeye değiyorsun.");
}
```
