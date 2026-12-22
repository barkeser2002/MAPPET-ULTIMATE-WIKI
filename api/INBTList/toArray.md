# INBTList.toArray

[← INBTList](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
Object[] toArray()
```

Listeyi Java dizisine çevirir. Öğeler ham NBT nesneleridir; değer okumak için `getInt(i)` gibi yöntemler daha rahattır.

## Örnek

```javascript
function main(c)
{
    var dizi = mappet.createList("[1,2,3]").toArray();

    print(dizi.length); // 3
}
```
