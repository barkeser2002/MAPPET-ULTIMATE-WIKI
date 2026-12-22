# ScriptBox.offset

[← ScriptBox](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void offset(double x, double y, double z)
```

Kutuyu verilen kadar kaydırır. Yeni kutu döndürmez, **bu kutuyu** değiştirir.

## Örnek

```javascript
function main(c)
{
    var pos = c.getSubject().getPosition();
    var alan = mappet.box(-2, 0, -2, 2, 3, 2);

    alan.offset(pos.x, pos.y, pos.z); // oyuncunun çevresine taşı
    print(alan.minX + " .. " + alan.maxX);
}
```
