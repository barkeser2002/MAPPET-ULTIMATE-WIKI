# IScriptEntity.getPosition

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
ScriptVector getPosition()
```

Varlığın konumunu [ScriptVector](../ScriptVector/index.md) olarak döndürür (`x`, `y`, `z`). `y` ayak hizasıdır; göz hizası için `getEyeHeight()` ekle. Blok koordinatı için `Math.floor` kullan.

## Örnek

```javascript
function main(c)
{
    var pos = c.getSubject().getPosition();

    c.getSubject().send("Konum: " + Math.floor(pos.x) + " " + Math.floor(pos.y) + " " + Math.floor(pos.z));
}
```
