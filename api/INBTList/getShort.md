# INBTList.getShort

[← INBTList](index.md) · [← Mappet API](../index.md) · [← Master](../../wiki.md)

```java
short getShort(int index)
```

Verilen sıradaki değeri 16 bit tam sayı olarak döndürür. Öğe yoksa ya da türü farklıysa 0 gelir; tür çevrilmez.

## Örnek

```javascript
function main(c)
{
    var liste = mappet.createList();

    liste.addShort(300);
    print(liste.getShort(0));
}
```
