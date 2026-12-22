# INBTList.addByte

[← INBTList](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void addByte(byte value)
```

Listenin sonuna 8 bit tam sayı (-128..127) ekler.

## Örnek

```javascript
function main(c)
{
    var liste = mappet.createList();

    liste.addByte(1);
    c.getSubject().send(liste.stringify());
}
```
