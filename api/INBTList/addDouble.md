# INBTList.addDouble

[← INBTList](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void addDouble(double value)
```

Listenin sonuna ondalık sayı (64 bit) ekler.

## Örnek

```javascript
function main(c)
{
    var liste = mappet.createList();

    liste.addDouble(3.75);
    c.getSubject().send(liste.stringify());
}
```
