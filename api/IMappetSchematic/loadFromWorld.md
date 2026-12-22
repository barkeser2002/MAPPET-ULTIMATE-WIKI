# IMappetSchematic.loadFromWorld

[← IMappetSchematic](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetSchematic loadFromWorld(int x1, int y1, int z1, int x2, int y2, int z2)
```

İki köşe arasındaki blokları dünyadan kopyalar. Aynı nesneyi döndürdüğü için ardından `place` ya da `saveToFile` zincirlenebilir.

## Örnek

```javascript
function main(c)
{
    var kopya = c.getWorld().createSchematic().loadFromWorld(0, 60, 0, 10, 70, 10);

    kopya.place(50, 60, 0);
}
```
