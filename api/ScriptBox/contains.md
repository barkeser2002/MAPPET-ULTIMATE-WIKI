# ScriptBox.contains

[← ScriptBox](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean contains(double x, double y, double z)
boolean contains(ScriptVector vector)
boolean contains(Vector3d vector)
```

Nokta kutunun içinde mi (kenarlar dahil), söyler. Üç sayı, `ScriptVector` ya da `Vector3d` verilebilir.

## Örnek

```javascript
function main(c)
{
    var arena = mappet.box(-20, 60, -20, 20, 90, 20);

    if (!arena.contains(c.getSubject().getPosition())) c.getSubject().send("Arenadan çıktın!");
}
```

Ayrıca bak: [ScriptVector](../ScriptVector/index.md)
