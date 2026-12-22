# INBTCompound.setList

[← INBTCompound](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setList(String key, INBTList value)
```

Anahtara liste koyar.

## Örnek

```javascript
function main(c)
{
    var veri = mappet.createCompound();
    var liste = mappet.createList();

    liste.addString("elma");
    liste.addString("armut");
    veri.setList("meyveler", liste);
}
```

Ayrıca bak: [INBTList](../INBTList/index.md)
