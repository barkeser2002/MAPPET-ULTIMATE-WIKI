# IScriptEntity.getYaw

[← IScriptEntity](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
float getYaw()
```

Yatay dönüş açısını derece olarak döndürür: 0 güney, 90 batı, 180 kuzey, 270 (-90) doğu. Değer 360'ı aşabilir; gerekirse mod al.

## Örnek

```javascript
function main(c)
{
    var yaw = ((c.getSubject().getYaw() % 360) + 360) % 360;

    c.getSubject().send("Yön: " + ["güney", "batı", "kuzey", "doğu"][Math.round(yaw / 90) % 4]);
}
```
