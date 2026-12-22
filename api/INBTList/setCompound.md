# INBTList.setCompound

[← INBTList](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setCompound(int index, INBTCompound value)
```

Verilen sıradaki öğeyi bileşikle değiştirir.

## Örnek

```javascript
function main(c)
{
    var liste = mappet.createList("[{puan:1}]");

    liste.setCompound(0, mappet.createCompound("{puan:5}"));
}
```

Ayrıca bak: [INBTCompound](../INBTCompound/index.md)
