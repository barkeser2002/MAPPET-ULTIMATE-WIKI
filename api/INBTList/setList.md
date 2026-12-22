# INBTList.setList

[← INBTList](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void setList(int index, INBTList value)
```

Verilen sıradaki öğeyi listeyle değiştirir.

## Örnek

```javascript
function main(c)
{
    var tablo = mappet.createList("[[1,2]]");

    tablo.setList(0, mappet.createList("[9,9]"));
}
```
