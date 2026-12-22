# INBT.size

[← INBT](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
int size()
```

Öğe sayısını döndürür: bileşikte anahtar, listede öğe sayısı.

## Örnek

```javascript
function main(c)
{
    var liste = mappet.createList("[5,6,7]");

    for (var i = 0; i < liste.size(); i++) print(liste.getInt(i));
}
```
