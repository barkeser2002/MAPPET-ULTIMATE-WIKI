# IMappetSchematic.loadFromFile

[← IMappetSchematic](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetSchematic loadFromFile(String name)
```

Daha önce kaydedilmiş kopyayı adıyla yükler. Dosya yoksa bu çağrı hata vermez, ama ardından gelen `place` hata verir; emin değilsen `try/catch` ile sar.

## Örnek

```javascript
function main(c)
{
    var pos = c.getSubject().getPosition();

    c.getWorld().createSchematic().loadFromFile("ev").place(Math.floor(pos.x), Math.floor(pos.y), Math.floor(pos.z));
}
```
