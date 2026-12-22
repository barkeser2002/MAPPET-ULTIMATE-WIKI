# IScriptFactory.dump

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
String dump(Object object)
String dump(Object object, boolean simple)
```

Java nesnesinin alanlarını ve yöntemlerini metin olarak döker. Belgesi olmayan oyun nesnelerini incelemek için kullanılır. `simple` değeri `false` ise tam tür adları da yazılır. Yalnızca nesnenin kendi sınıfında tanımlı olanlar görünür; üst sınıflardan gelenler listelenmez.

## Örnek

```javascript
function main(c)
{
    print(mappet.dump(c.getSubject().getMinecraftEntity()));
}
```
