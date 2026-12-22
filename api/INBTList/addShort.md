# INBTList.addShort

[← INBTList](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void addShort(short value)
```

Listenin sonuna 16 bit tam sayı ekler.

## Örnek

```javascript
function main(c)
{
    var liste = mappet.createList();

    liste.addShort(300);
    c.getSubject().send(liste.stringify());
}
```
