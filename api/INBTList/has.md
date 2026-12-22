# INBTList.has

[← INBTList](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
boolean has(int index)
```

Bu sırada öğe var mı, söyler.

## Örnek

```javascript
function main(c)
{
    var liste = mappet.createList("[4,8]");

    print(liste.has(1) + " " + liste.has(2)); // true false
}
```
