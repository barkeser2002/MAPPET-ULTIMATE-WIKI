# IScriptFactory.createList

[← IScriptFactory](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
INBTList createList()
INBTList createList(String nbt)
```

Boş ya da verilen metinden bir NBT listesi oluşturur. Metin geçersizse boş liste döner.

## Örnek

```javascript
function main(c)
{
    var liste = mappet.createList("[1,2,3]");

    liste.addInt(4);
    c.getSubject().send("Öğe sayısı: " + liste.size());
}
```

Ayrıca bak: [INBTList](../INBTList/index.md)
