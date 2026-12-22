# IMappetSchematic.saveToFile

[← IMappetSchematic](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
IMappetSchematic saveToFile(String name)
```

Kopyayı verilen adla dosyaya kaydeder. Aynı ad varsa üstüne yazar.

## Örnek

```javascript
function main(c)
{
    c.getWorld().createSchematic().loadFromWorld(0, 60, 0, 10, 70, 10).saveToFile("ev");
}
```
