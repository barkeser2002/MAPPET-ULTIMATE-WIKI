# INBTList.addCompound

[← INBTList](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void addCompound(INBTCompound value)
```

Listenin sonuna bileşik ekler.

## Örnek

```javascript
function main(c)
{
    var liste = mappet.createList();

    liste.addCompound(mappet.createCompound('{ad:"Ali",puan:3}'));
    print(liste.stringify());
}
```

Ayrıca bak: [INBTCompound](../INBTCompound/index.md)
