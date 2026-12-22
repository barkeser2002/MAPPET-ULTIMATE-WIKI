# INBTList.addFloat

[← INBTList](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void addFloat(float value)
```

Listenin sonuna ondalık sayı (32 bit) ekler.

## Örnek

```javascript
function main(c)
{
    var liste = mappet.createList();

    liste.addFloat(0.5);
    c.getSubject().send(liste.stringify());
}
```
