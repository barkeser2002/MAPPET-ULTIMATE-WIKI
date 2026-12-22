# INBTList.getLong

[← INBTList](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
long getLong(int index)
```

Verilen sıradaki değeri 64 bit tam sayı olarak döndürür. Öğe yoksa ya da türü farklıysa 0 gelir; tür çevrilmez.

## Örnek

```javascript
function main(c)
{
    var liste = mappet.createList();

    liste.addLong(1700000);
    print(liste.getLong(0));
}
```
