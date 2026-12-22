# INBTList.addList

[← INBTList](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void addList(INBTList value)
```

Listenin sonuna iç liste ekler.

## Örnek

```javascript
function main(c)
{
    var tablo = mappet.createList();

    tablo.addList(mappet.createList("[1,2]"));
}
```
