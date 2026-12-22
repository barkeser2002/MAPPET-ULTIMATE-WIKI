# INBTList.addInt

[← INBTList](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void addInt(int value)
```

Listenin sonuna tam sayı ekler.

## Örnek

```javascript
function main(c)
{
    var liste = mappet.createList();

    liste.addInt(42);
    c.getSubject().send(liste.stringify());
}
```
