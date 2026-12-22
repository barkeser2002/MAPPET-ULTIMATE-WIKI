# INBTList.addBoolean

[← INBTList](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void addBoolean(boolean value)
```

Listenin sonuna doğru/yanlış değer ekler.

## Örnek

```javascript
function main(c)
{
    var liste = mappet.createList();

    liste.addBoolean(true);
    c.getSubject().send(liste.stringify());
}
```
