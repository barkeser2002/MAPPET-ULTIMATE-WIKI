# IScriptFactory.vector

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
ScriptVector vector(double x, double y, double z)
```

`ScriptVector` (x, y, z) oluşturur; konum ve yön hesapları için [toplama, çarpma, uzunluk](../ScriptVector/index.md) yöntemleri vardır.

## Örnek

```javascript
function main(c)
{
    var s = c.getSubject();
    var hedef = mappet.vector(100, 64, 200);
    var uzaklik = hedef.subtract(s.getPosition()).length();

    s.send("Hedefe " + Math.round(uzaklik) + " blok kaldı.");
}
```
