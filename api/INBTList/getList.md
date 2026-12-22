# INBTList.getList

[← INBTList](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
INBTList getList(int index)
```

Verilen sıradaki iç listeyi döndürür.

## Örnek

```javascript
function main(c)
{
    var tablo = mappet.createList("[[1,2],[3,4]]");

    print(tablo.getList(1).getInt(0)); // 3
}
```
