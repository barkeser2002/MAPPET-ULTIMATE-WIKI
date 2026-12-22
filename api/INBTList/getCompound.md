# INBTList.getCompound

[← INBTList](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
INBTCompound getCompound(int index)
```

Verilen sıradaki bileşiği döndürür; öğe bileşik değilse boş bileşik gelir.

## Örnek

```javascript
function main(c)
{
    var liste = mappet.createList('[{ad:"Ali"},{ad:"Veli"}]');

    for (var i = 0; i < liste.size(); i++) print(liste.getCompound(i).getString("ad"));
}
```

Ayrıca bak: [INBTCompound](../INBTCompound/index.md)
