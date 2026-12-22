# IScriptWorld.createSchematic

[← IScriptWorld](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
MappetSchematic createSchematic()
```

Boş bir blok kopyası nesnesi ([IMappetSchematic](../IMappetSchematic/index.md)) döndürür. Alanı kopyalayıp dosyaya kaydetmek ya da başka yere yapıştırmak için kullanılır.

## Örnek

```javascript
function main(c)
{
    c.getWorld().createSchematic().loadFromWorld(0, 60, 0, 10, 70, 10).saveToFile("ev");
}
```
