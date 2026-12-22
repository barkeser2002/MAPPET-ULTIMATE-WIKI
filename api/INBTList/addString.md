# INBTList.addString

[← INBTList](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
void addString(String value)
```

Listenin sonuna metin ekler.

## Örnek

```javascript
function main(c)
{
    var liste = mappet.createList();

    liste.addString("kule");
    c.getSubject().send(liste.stringify());
}
```
