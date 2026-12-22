# INBTList.addLong

[← INBTList](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void addLong(long value)
```

Listenin sonuna 64 bit tam sayı ekler.

## Örnek

```javascript
function main(c)
{
    var liste = mappet.createList();

    liste.addLong(1700000);
    c.getSubject().send(liste.stringify());
}
```
